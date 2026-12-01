"use client";

import { isImageFile } from "@/lib/image-input";
import { useObjectUrls } from "@/lib/use-object-urls";
import { downloadBlob, downloadImage, canvasBlob } from "@/lib/image-export";
import { useState, useRef, useCallback } from "react";
import { motion } from "motion/react";
import { trackToolEvent } from "@/lib/analytics";
import JSZip from "jszip";
import { formatBytes, truncateMiddle, loadImage } from "@/lib/compressor-utils";
import { runConcurrent } from "@/lib/async-utils";
import {
  upscaleImage,
  calculate4KScale,
  type SharpenLevel,
} from "@/lib/upscaler-utils";

const MAX_SIZE_MB = 30;
const MAX_CONCURRENCY = 2; // Keep 2 concurrent renders to conserve GPU memory with large upscales

type ScaleOption = 2 | 3 | 4 | "4k";

interface BatchItem {
  id: string;
  file: File;
  name: string;
  size: number;
  src: string;
  originalWidth: number;
  originalHeight: number;
  targetWidth: number;
  targetHeight: number;
  targetScale: number;
  status: "ready" | "upscaling" | "done" | "error";
  upscaledBlob: Blob | null;
  error?: string;
}

export function BatchUpscalerTool() {
  const { create: createUrl, clear: clearUrls } = useObjectUrls();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const running = useRef(false);

  const [items, setItems] = useState<BatchItem[]>([]);
  const [scaleOption, setScaleOption] = useState<ScaleOption>(2);
  const [sharpenLevel, setSharpenLevel] = useState<SharpenLevel>("crisp");
  const [format, setFormat] = useState<"png" | "jpeg" | "webp">("png");
  const [jpegQuality, setJpegQuality] = useState(90);
  const [isProcessing, setIsProcessing] = useState(false);
  const [notice, setNotice] = useState("");
  const [zipProgress, setZipProgress] = useState<number | null>(null);

  // Calculate target dimensions for a given image
  const computeTarget = useCallback(
    (w: number, h: number, opt: ScaleOption) => {
      if (opt === "4k") {
        const info = calculate4KScale(w, h);
        return { scale: info.scale, width: info.width, height: info.height };
      }
      return { scale: opt, width: Math.round(w * opt), height: Math.round(h * opt) };
    },
    []
  );

  const addFiles = useCallback(
    async (fileList: FileList) => {
      setNotice("");
      const newItems: BatchItem[] = [];

      for (let i = 0; i < fileList.length; i++) {
        const file = fileList[i];
        if (!isImageFile(file)) {
          setNotice("Choose valid image files (PNG, JPG, or WebP).");
          continue;
        }
        if (file.size > MAX_SIZE_MB * 1024 * 1024) {
          setNotice(`Files must be under ${MAX_SIZE_MB} MB each.`);
          continue;
        }

        const id = Math.random().toString(36).substring(2, 11);
        const src = createUrl(file);

        // Preload to get original dimensions
        try {
          const img = await loadImage(src);
          const target = computeTarget(img.naturalWidth, img.naturalHeight, scaleOption);
          newItems.push({
            id,
            file,
            name: file.name,
            size: file.size,
            src,
            originalWidth: img.naturalWidth,
            originalHeight: img.naturalHeight,
            targetWidth: target.width,
            targetHeight: target.height,
            targetScale: target.scale,
            status: "ready",
            upscaledBlob: null,
          });
        } catch {
          // If image decoding fails
          continue;
        }
      }

      if (newItems.length > 0) {
        trackToolEvent("upload_accepted", "batch-upscaler");
        setItems((prev) => [...prev, ...newItems]);
      }
    },
    [createUrl, scaleOption, computeTarget]
  );

  const handleTrySamples = useCallback(async (e: React.MouseEvent) => {
    e.stopPropagation();
    setNotice("");
    try {
      const samples = [
        { url: "/examples/portrait-source.webp", name: "sample-portrait.webp", size: 98014 },
        { url: "/examples/product-sneaker-source.webp", name: "sample-sneaker.webp", size: 78396 },
      ];
      const newItems: BatchItem[] = [];
      for (const s of samples) {
        const img = await loadImage(s.url);
        const target = computeTarget(img.naturalWidth, img.naturalHeight, scaleOption);
        newItems.push({
          id: Math.random().toString(36).substring(2, 11),
          file: new File([], s.name),
          name: s.name,
          size: s.size,
          src: s.url,
          originalWidth: img.naturalWidth,
          originalHeight: img.naturalHeight,
          targetWidth: target.width,
          targetHeight: target.height,
          targetScale: target.scale,
          status: "ready",
          upscaledBlob: null,
        });
      }
      setItems((prev) => [...prev, ...newItems]);
    } catch {
      setNotice("Could not load sample files.");
    }
  }, [computeTarget, scaleOption]);

  const handleScaleChange = useCallback(
    (opt: ScaleOption) => {
      setScaleOption(opt);
      setItems((prev) =>
        prev.map((item) => {
          const target = computeTarget(item.originalWidth, item.originalHeight, opt);
          return {
            ...item,
            targetWidth: target.width,
            targetHeight: target.height,
            targetScale: target.scale,
            status: "ready",
            upscaledBlob: null,
          };
        })
      );
    },
    [computeTarget]
  );

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    clearUrls();
    setItems([]);
    setNotice("");
    setZipProgress(null);
  }, [clearUrls]);

  // Process a single item
  const processItem = useCallback(
    async (item: BatchItem): Promise<{ blob: Blob }> => {
      const img = await loadImage(item.src);
      const res = await upscaleImage(img, item.targetScale, sharpenLevel);

      let canvas = res.canvas;
      if (format === "jpeg") {
        canvas = document.createElement("canvas");
        canvas.width = res.width;
        canvas.height = res.height;
        const ctx = canvas.getContext("2d")!;
        ctx.fillStyle = "#fff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(res.canvas, 0, 0);
      }

      const mime = `image/${format}`;
      const quality = format === "png" ? 1 : jpegQuality / 100;
      const blob = await canvasBlob(canvas, mime, quality);
      return { blob };
    },
    [sharpenLevel, format, jpegQuality]
  );

  // Run batch upscale
  const startBatchUpscale = useCallback(async () => {
    if (running.current || items.length === 0) return;
    running.current = true;
    setIsProcessing(true);
    setNotice("");

    const queue = items.filter((i) => i.status !== "done");

    try {
      await runConcurrent(
        queue,
        async (item) => {
          setItems((prev) =>
            prev.map((i) => (i.id === item.id ? { ...i, status: "upscaling", error: undefined } : i))
          );

          try {
            const { blob } = await processItem(item);
            setItems((prev) =>
              prev.map((i) =>
                i.id === item.id ? { ...i, status: "done", upscaledBlob: blob } : i
              )
            );
          } catch (err) {
            setItems((prev) =>
              prev.map((i) =>
                i.id === item.id
                  ? { ...i, status: "error", error: err instanceof Error ? err.message : "Failed" }
                  : i
              )
            );
          }
        },
        MAX_CONCURRENCY
      );
      trackToolEvent("processing_success", "batch-upscaler");
    } finally {
      running.current = false;
      setIsProcessing(false);
    }
  }, [items, processItem]);

  // Download all finished items as a ZIP
  const downloadAllZip = useCallback(async () => {
    const doneItems = items.filter((i) => i.status === "done" && i.upscaledBlob);
    if (doneItems.length === 0) return;

    setZipProgress(0);
    try {
      const zip = new JSZip();
      const ext = format === "jpeg" ? "jpg" : format;
      const scaleTag = scaleOption === "4k" ? "4k" : `${scaleOption}x`;

      for (let i = 0; i < doneItems.length; i++) {
        const item = doneItems[i];
        const base = item.name.substring(0, item.name.lastIndexOf(".")) || item.name;
        const filename = `${base}_${scaleTag}.${ext}`;
        zip.file(filename, item.upscaledBlob!);
        setZipProgress(Math.round(((i + 1) / doneItems.length) * 50));
      }

      const zipBlob = await zip.generateAsync(
        { type: "blob", compression: "DEFLATE", compressionOptions: { level: 6 } },
        (meta) => {
          setZipProgress(50 + Math.round(meta.percent / 2));
        }
      );

      downloadBlob(zipBlob, `squarepic_upscaled_${scaleTag}.zip`);
      trackToolEvent("download_zip", "batch-upscaler");
    } catch {
      setNotice("Failed to generate ZIP archive. Try downloading individual files.");
    } finally {
      setTimeout(() => setZipProgress(null), 1000);
    }
  }, [items, format, scaleOption]);

  const doneCount = items.filter((i) => i.status === "done").length;
  const anyDone = doneCount > 0;

  return (
    <div className="max-w-[1200px] w-full mx-auto px-3 sm:px-4 md:px-5 py-4 sm:py-6">
      <motion.div
        initial={{ opacity: 0.99 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.015)] p-3 sm:p-4 mb-3 sm:mb-4 shrink-0"
      >
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/20 to-transparent" />
        <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[0.7rem] sm:text-xs font-bold bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/20">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
            Batch Non-AI Upscaler
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[0.7rem] sm:text-xs font-medium bg-white/[0.04] text-[#8d9aaa] border border-white/5">
            4K UHD Presets
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[0.7rem] sm:text-xs font-medium bg-white/[0.04] text-[#8d9aaa] border border-white/5">
            One-Click ZIP Export
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[0.7rem] sm:text-xs font-medium bg-white/[0.04] text-[#8d9aaa] border border-white/5">
            100% In-Browser Privacy
          </span>
        </div>
        <h1 className="text-[1.35rem] sm:text-[1.65rem] font-extrabold text-[#e6edf5] tracking-tight leading-snug mb-1">
          Batch Image Upscaler
        </h1>
        <p className="text-xs sm:text-[0.92rem] text-[#8d9aaa] max-w-[700px] leading-relaxed mb-0 line-clamp-2 sm:line-clamp-none">
          Enlarge multiple photos, product listings, and digital graphics to 2x, 4x, or 4K Ultra HD simultaneously.
          Zero server queues, no per-image credits, and fast ZIP archiving.
        </p>
      </motion.div>

      {/* Global Configuration Bar */}
      <div className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-xl p-2.5 sm:p-3 mb-2 sm:mb-2.5 shrink-0 flex flex-wrap items-center justify-between gap-3">
        {/* Scale Selector */}
        <div className="flex flex-col gap-1">
          <label className="text-[0.65rem] sm:text-xs font-bold text-[#8d9aaa] uppercase tracking-wider">
            Target Scale
          </label>
          <div className="flex gap-1 bg-black/40 p-1 rounded-lg border border-white/5">
            {(
              [
                { key: 2, label: "2x HD" },
                { key: 3, label: "3x" },
                { key: 4, label: "4x Super" },
                { key: "4k", label: "4K UHD" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.key}
                onClick={() => handleScaleChange(opt.key)}
                className={`px-2.5 py-1 rounded text-xs font-bold transition-all ${
                  scaleOption === opt.key
                    ? "bg-[var(--accent)] text-black"
                    : "text-[#8d9aaa] hover:text-[#e6edf5]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sharpening Level */}
        <div className="flex flex-col gap-1">
          <label className="text-[0.65rem] sm:text-xs font-bold text-[#8d9aaa] uppercase tracking-wider">
            Clarity / Sharpen
          </label>
          <div className="flex gap-1 bg-black/40 p-1 rounded-lg border border-white/5">
            {(["off", "subtle", "crisp", "ultra"] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSharpenLevel(lvl)}
                className={`px-2 py-1 rounded text-xs font-semibold capitalize transition-all ${
                  sharpenLevel === lvl
                    ? "bg-[var(--accent)]/15 border border-[var(--accent)] text-[var(--accent)]"
                    : "text-[#8d9aaa] hover:text-[#e6edf5]"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Export Format */}
        <div className="flex flex-col gap-1">
          <label className="text-[0.65rem] sm:text-xs font-bold text-[#8d9aaa] uppercase tracking-wider">
            Output Format
          </label>
          <div className="flex gap-1 bg-black/40 p-1 rounded-lg border border-white/5">
            {(["png", "jpeg", "webp"] as const).map((fmt) => (
              <button
                key={fmt}
                onClick={() => setFormat(fmt)}
                className={`px-2.5 py-1 rounded text-xs font-bold uppercase transition-all ${
                  format === fmt
                    ? "bg-[var(--accent)] text-black"
                    : "text-[#8d9aaa] hover:text-[#e6edf5]"
                }`}
              >
                {fmt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {notice && (
        <div className="mb-2 p-2.5 rounded-lg bg-[#f43f5e]/10 border border-[#f43f5e]/20 text-[#f43f5e] text-xs shrink-0">
          {notice}
        </div>
      )}

      {/* Dropzone / Upload area */}
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 py-4 sm:py-6 max-w-xl mx-auto w-full">
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              if (e.dataTransfer.files.length > 0) addFiles(e.dataTransfer.files);
            }}
            onClick={() => fileInputRef.current?.click()}
            className="w-full max-w-[380px] mx-auto border-2 border-dashed border-[rgba(255,255,255,0.12)] hover:border-[var(--accent)]/60 bg-[rgba(255,255,255,0.015)] hover:bg-[var(--accent)]/[0.03] rounded-xl py-3 px-4 text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center gap-1.5"
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files.length > 0) addFiles(e.target.files);
              }}
            />
            <div className="w-8 h-8 mx-auto rounded-lg bg-[var(--accent)]/10 border border-[var(--accent)]/20 flex items-center justify-center text-[var(--accent)]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
            </div>
            <p className="text-xs sm:text-sm font-bold text-[#e6edf5] mb-0">
              Drop multiple images or <span className="text-[var(--accent)] underline">browse</span>
            </p>
            <p className="text-[0.7rem] text-[#8d9aaa] m-0">
              Up to 50 photos • PNG, JPG, WebP
            </p>
          </div>

          <div className="flex flex-col items-center gap-1.5">
            <button
              type="button"
              onClick={handleTrySamples}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-[var(--accent)] border border-[var(--accent)]/30 transition-all cursor-pointer"
            >
              <span>🖼</span> Try with sample batch (2 photos)
            </button>
            <div className="inline-flex items-center gap-2.5 text-[0.7rem] text-[#8d9aaa]">
              <span>✓ Multi-Image Processing</span>
              <span>•</span>
              <span>✓ Shared Presets</span>
              <span>•</span>
              <span>✓ ZIP Archiving</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full flex flex-col gap-4 pt-2 pb-12">
          {/* Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] px-5 py-4 rounded-xl">
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold text-[#e6edf5]">
                {items.length} {items.length === 1 ? "Image" : "Images"} queued
              </span>
              <span className="text-xs text-[#8d9aaa]">
                ({doneCount} of {items.length} completed)
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) addFiles(e.target.files);
                }}
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isProcessing}
                className="px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-[#e6edf5] border border-white/10 cursor-pointer disabled:opacity-50"
              >
                + Add More
              </button>

              <button
                onClick={clearAll}
                disabled={isProcessing}
                className="px-3 py-2 rounded-lg bg-transparent hover:bg-white/5 text-xs font-semibold text-[#f43f5e] border border-transparent cursor-pointer disabled:opacity-50"
              >
                Clear All
              </button>

              <button
                onClick={startBatchUpscale}
                disabled={isProcessing || doneCount === items.length}
                className="px-5 py-2.5 rounded-lg bg-[var(--accent)] hover:brightness-110 active:brightness-95 text-xs font-extrabold text-black cursor-pointer shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    Upscaling Batch...
                  </>
                ) : (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                    Upscale All Images
                  </>
                )}
              </button>

              {anyDone && (
                <button
                  onClick={downloadAllZip}
                  className="px-4 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-xs font-extrabold text-black cursor-pointer shadow-lg flex items-center gap-1.5 transition-all"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                  </svg>
                  {zipProgress !== null ? `Zipping (${zipProgress}%)...` : `Download ZIP (${doneCount})`}
                </button>
              )}
            </div>
          </div>

          {/* Grid of items */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-xl p-3.5 flex flex-col gap-3 transition-all hover:bg-[rgba(255,255,255,0.03)]"
              >
                {/* Header row */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#e6edf5] truncate flex-1" title={item.name}>
                    {truncateMiddle(item.name, 22)}
                  </span>
                  <button
                    onClick={() => removeItem(item.id)}
                    disabled={item.status === "upscaling"}
                    className="w-5 h-5 rounded-full bg-black/40 text-[#8d9aaa] hover:text-[#f43f5e] flex items-center justify-center border-none cursor-pointer text-xs"
                  >
                    ✕
                  </button>
                </div>

                {/* Thumbnail */}
                <div className="relative aspect-[16/10] bg-black/60 rounded-lg overflow-hidden border border-white/5 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.src} alt={item.name} className="w-full h-full object-contain" />
                  {item.status === "upscaling" && (
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center">
                      <div className="w-6 h-6 border-2 border-[var(--accent)] border-t-transparent rounded-full animate-spin" />
                    </div>
                  )}
                  {item.status === "done" && (
                    <div className="absolute top-2 right-2 bg-emerald-500/90 text-black text-[0.68rem] font-extrabold px-1.5 py-0.5 rounded shadow">
                      ✓ Done
                    </div>
                  )}
                </div>

                {/* Dimensions info */}
                <div className="text-[0.75rem] text-[#8d9aaa] flex flex-col gap-1">
                  <div className="flex justify-between">
                    <span>Original:</span>
                    <span className="text-[#c4cfdb] font-mono">
                      {item.originalWidth} × {item.originalHeight}px ({formatBytes(item.size)})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Target:</span>
                    <span className="text-[var(--accent)] font-mono font-semibold">
                      {item.targetWidth} × {item.targetHeight}px ({Number(item.targetScale.toFixed(2))}x)
                    </span>
                  </div>
                </div>

                {/* Action button */}
                {item.status === "done" && item.upscaledBlob ? (
                  <button
                    onClick={() => {
                      const ext = format === "jpeg" ? "jpg" : format;
                      const base = item.name.substring(0, item.name.lastIndexOf(".")) || item.name;
                      const tag = scaleOption === "4k" ? "4k" : `${scaleOption}x`;
                      downloadImage(item.upscaledBlob!, `${base}_${tag}`);
                    }}
                    className="w-full py-1.5 rounded-md bg-[var(--accent)] text-black text-xs font-bold hover:brightness-110 active:brightness-95 transition-all flex items-center justify-center gap-1.5"
                  >
                    Download ({format.toUpperCase()})
                  </button>
                ) : (
                  <div className="text-center text-[0.72rem] text-[#8d9aaa] py-1">
                    {item.status === "ready" && "Ready to upscale"}
                    {item.status === "upscaling" && "Upscaling in progress..."}
                    {item.status === "error" && <span className="text-[#f43f5e]">{item.error || "Failed"}</span>}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
