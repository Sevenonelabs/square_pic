"use client";

import { isImageFile } from "@/lib/image-input";
import { useObjectUrls } from "@/lib/use-object-urls";
import { downloadBlob, downloadImage, canvasBlob, uniqueArchiveName } from "@/lib/image-export";
import { useState, useRef, useCallback } from "react";
import { ImageSquareIcon } from "@phosphor-icons/react";
import { ToolPageHeader } from "@/components/ui/tool-page-header";
import { UploadComposer } from "@/components/ui/upload-composer";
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

      for (const file of Array.from(fileList)) {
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
        { url: "/examples/portrait-source.webp", name: "sample-portrait.webp", size: 94188 },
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

  function invalidateResults() {
    setItems((prev) => prev.map((item) => ({
      ...item, status: "ready", upscaledBlob: null, error: undefined,
    })));
  }

  const handleScaleChange = useCallback(
    (opt: ScaleOption) => {
      if (opt === scaleOption) return;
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
            error: undefined,
            upscaledBlob: null,
          };
        })
      );
    },
    [computeTarget, scaleOption]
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
      const usedNames = new Set<string>();
      const ext = format === "jpeg" ? "jpg" : format;
      const scaleTag = scaleOption === "4k" ? "4k" : `${scaleOption}x`;

      for (let i = 0; i < doneItems.length; i++) {
        const item = doneItems[i];
        const base = item.name.substring(0, item.name.lastIndexOf(".")) || item.name;
        const filename = uniqueArchiveName(usedNames, `${base}_${scaleTag}`, ext);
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
      {/* Dropzone / Upload area */}
      {items.length === 0 ? (
        <>
          <ToolPageHeader
            title="Batch Image Upscaler"
            description="Enlarge multiple photos or graphics to 2×, 3×, 4× or 4K at once. Everything runs in your browser, then downloads as a ZIP."
          />
          {notice && (
            <div role="alert" className="mx-auto mb-4 max-w-[660px] rounded-2xl border border-[var(--danger)]/25 bg-[var(--danger)]/10 px-4 py-3 text-sm text-[var(--danger)]">
              {notice}
            </div>
          )}
          <div className="mx-auto flex w-full max-w-[660px] flex-col items-center gap-4 pb-10">
            <UploadComposer
              inputRef={fileInputRef}
              multiple
              accept="image/png,image/jpeg,image/webp"
              onFiles={(files) => { if (files.length > 0) addFiles(files); }}
              title="Upload images to upscale in bulk"
              hint="Multiple PNG, JPG or WebP files · up to 30 MB each"
              buttonLabel="Choose images"
            />
            <button
              type="button"
              onClick={handleTrySamples}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--text-primary)]"
            >
              <ImageSquareIcon aria-hidden="true" size={16} />
              Try with a sample batch (2 photos)
            </button>
          </div>
        </>
      ) : (
        <div className="w-full flex flex-col gap-4 pb-12">
          {notice && (
            <div role="alert" className="rounded-2xl border border-[var(--danger)]/25 bg-[var(--danger)]/10 px-4 py-3 text-sm text-[var(--danger)]">
              {notice}
            </div>
          )}

          {/* Shared settings */}
          <fieldset disabled={isProcessing || zipProgress !== null} className="flex min-w-0 flex-wrap items-end gap-x-6 gap-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 sm:p-4">
            <div className="flex flex-col gap-1.5">
              <span className="setting-label">Target scale</span>
              <div className="flex gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-sunken)] p-1">
                {(
                  [
                    { key: 2, label: "2x HD" },
                    { key: 3, label: "3x" },
                    { key: 4, label: "4x" },
                    { key: "4k", label: "4K UHD" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    aria-pressed={scaleOption === opt.key}
                    onClick={() => handleScaleChange(opt.key)}
                    className={`h-8 rounded-lg px-3 text-[13px] font-medium transition-colors ${
                      scaleOption === opt.key
                        ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-[var(--shadow-sm)]"
                        : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="setting-label">Clarity</span>
              <div className="flex gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-sunken)] p-1">
                {(["off", "subtle", "crisp", "ultra"] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    aria-pressed={sharpenLevel === lvl}
                    onClick={() => {
                      if (lvl === sharpenLevel) return;
                      setSharpenLevel(lvl);
                      invalidateResults();
                    }}
                    className={`h-8 rounded-lg px-3 text-[13px] font-medium capitalize transition-colors ${
                      sharpenLevel === lvl
                        ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-[var(--shadow-sm)]"
                        : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="setting-label">Format</span>
              <div className="flex gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-sunken)] p-1">
                {(["png", "jpeg", "webp"] as const).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    aria-pressed={format === fmt}
                    onClick={() => {
                      if (fmt === format) return;
                      setFormat(fmt);
                      invalidateResults();
                    }}
                    className={`h-8 rounded-lg px-3 text-[13px] font-medium uppercase transition-colors ${
                      format === fmt
                        ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-[var(--shadow-sm)]"
                        : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>

            {format !== "png" && (
              <div className="flex min-w-[180px] flex-1 flex-col gap-1.5">
                <span className="setting-label">Quality · {jpegQuality}%</span>
                <input type="range" min={50} max={100} value={jpegQuality} aria-label="Output quality" onChange={(event) => {
                  setJpegQuality(Number(event.target.value));
                  invalidateResults();
                }} />
              </div>
            )}
          </fieldset>

          {/* Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-5 py-4 rounded-xl">
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold text-[var(--text-primary)]">
                {items.length} {items.length === 1 ? "Image" : "Images"} queued
              </span>
              <span className="text-xs text-[var(--text-tertiary)]">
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
                  e.target.value = "";
                }}
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isProcessing}
                className="px-3 py-2 rounded-lg bg-[var(--hover)] hover:bg-[var(--hover-strong)] text-xs font-semibold text-[var(--text-primary)] border border-[var(--border)] cursor-pointer disabled:opacity-50"
              >
                + Add More
              </button>

              <button
                onClick={clearAll}
                disabled={isProcessing}
                className="px-3 py-2 rounded-lg bg-transparent hover:bg-[var(--hover)] text-xs font-semibold text-[var(--danger)] border border-transparent cursor-pointer disabled:opacity-50"
              >
                Clear All
              </button>

              <button
                onClick={startBatchUpscale}
                disabled={isProcessing || doneCount === items.length}
                className="px-5 py-2.5 rounded-lg bg-[var(--primary)] hover:brightness-110 active:brightness-95 text-xs font-extrabold text-[var(--primary-fg)] cursor-pointer shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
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
                  disabled={isProcessing || zipProgress !== null}
                  className="px-4 py-2.5 rounded-lg bg-[var(--accent)] hover:brightness-110 text-xs font-extrabold text-[var(--accent-foreground)] cursor-pointer shadow-lg flex items-center gap-1.5 transition-all"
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
                className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-3.5 flex flex-col gap-3 transition-all hover:bg-[var(--hover)]"
              >
                {/* Header row */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[var(--text-primary)] truncate flex-1" title={item.name}>
                    {truncateMiddle(item.name, 22)}
                  </span>
                  <button
                    onClick={() => removeItem(item.id)}
                    disabled={item.status === "upscaling"}
                    className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-full text-[var(--text-tertiary)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--danger)]"
                  >
                    ✕
                  </button>
                </div>

                {/* Thumbnail */}
                <div className="relative aspect-[16/10] bg-black/60 rounded-lg overflow-hidden border border-[var(--border-subtle)] flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.src} alt={item.name} className="w-full h-full object-contain" />
                  {item.status === "upscaling" && (
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center">
                      <div className="w-6 h-6 border-2 border-[var(--accent)] border-t-transparent rounded-full animate-spin" />
                    </div>
                  )}
                  {item.status === "done" && (
                    <div className="absolute top-2 right-2 bg-emerald-500/90 text-[var(--primary-fg)] text-[0.68rem] font-extrabold px-1.5 py-0.5 rounded shadow">
                      ✓ Done
                    </div>
                  )}
                </div>

                {/* Dimensions info */}
                <div className="text-[0.75rem] text-[var(--text-tertiary)] flex flex-col gap-1">
                  <div className="flex justify-between">
                    <span>Original:</span>
                    <span className="text-[var(--text-secondary)] font-mono">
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
                      const base = item.name.substring(0, item.name.lastIndexOf(".")) || item.name;
                      const tag = scaleOption === "4k" ? "4k" : `${scaleOption}x`;
                      downloadImage(item.upscaledBlob!, `${base}_${tag}`);
                    }}
                    className="flex h-9 w-full items-center justify-center gap-1.5 rounded-full bg-[var(--primary)] text-[13px] font-medium text-[var(--primary-fg)] transition-colors hover:bg-[var(--primary-hover)]"
                  >
                    Download ({format.toUpperCase()})
                  </button>
                ) : (
                  <div className="text-center text-[0.72rem] text-[var(--text-tertiary)] py-1">
                    {item.status === "ready" && "Ready to upscale"}
                    {item.status === "upscaling" && "Upscaling in progress..."}
                    {item.status === "error" && <span className="text-[var(--danger)]">{item.error || "Failed"}</span>}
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
