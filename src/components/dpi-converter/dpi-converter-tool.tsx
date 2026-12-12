"use client";

import { useState, useRef, useMemo, useCallback } from "react";
import Link from "next/link";
import { isImageFile } from "@/lib/image-input";
import { useImageLoader } from "@/lib/use-image-loader";
import { downloadBlob } from "@/lib/image-export";
import { trackToolEvent } from "@/lib/analytics";
import {
  STANDARD_PRINT_SIZES,
  evaluatePrintQuality,
  calculateMaxPrintSize,
  embedDpiMetadata,
  type PrintSizeSpec,
  type PrintSizeEvaluation,
} from "@/lib/dpi-utils";

type UnitMode = "in" | "cm";
type TargetCategory = "all" | "photo" | "poster" | "iso" | "square";
type OperationMode = "metadata" | "resample";

export function DpiConverterTool() {
  const { loadImage, clearImage } = useImageLoader();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [originalDataUrl, setOriginalDataUrl] = useState<string>("");
  const [originalBlob, setOriginalBlob] = useState<Blob | null>(null);
  const [fileName, setFileName] = useState("");

  // Settings
  const [targetDpi, setTargetDpi] = useState<number>(300);
  const [unit, setUnit] = useState<UnitMode>("in");
  const [categoryFilter, setCategoryFilter] = useState<TargetCategory>("all");
  const [opMode, setOpMode] = useState<OperationMode>("metadata");
  const [selectedPrintSpec, setSelectedPrintSpec] = useState<PrintSizeSpec>(STANDARD_PRINT_SIZES[2]); // 8x10
  const [exportFormat, setExportFormat] = useState<"png" | "jpeg">("png");
  const [exportQuality, setExportQuality] = useState<number>(95);
  const [previewTab, setPreviewTab] = useState<"frame" | "ruler">("frame");

  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");

  const handleFileUpload = useCallback(
    (file: File) => {
      if (!isImageFile(file)) {
        setError("Please choose a valid image file (JPG, PNG, or WebP).");
        return;
      }
      setError("");
      setFileName(file.name);
      setOriginalBlob(file);

      // Auto detect format from original file if possible
      if (file.type === "image/jpeg") setExportFormat("jpeg");
      else setExportFormat("png");

      loadImage(
        file,
        (img) => {
          setImage(img);
          setOriginalDataUrl(img.src);
          trackToolEvent("upload_accepted", "dpi-converter", file.type);
        },
        () => {
          setError("Failed to decode image file.");
        }
      );
    },
    [loadImage]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file) handleFileUpload(file);
    },
    [handleFileUpload]
  );

  const handleClear = useCallback(() => {
    clearImage();
    setImage(null);
    setOriginalDataUrl("");
    setOriginalBlob(null);
    setFileName("");
    setError("");
  }, [clearImage]);

  // Load sample image
  const handleSample = useCallback(async () => {
    setError("");
    const canvas = document.createElement("canvas");
    canvas.width = 3000;
    canvas.height = 2000;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Create a beautiful artistic landscape gradient sample
    const grad = ctx.createLinearGradient(0, 0, 3000, 2000);
    grad.addColorStop(0, "#0f172a");
    grad.addColorStop(0.35, "#1e3a8a");
    grad.addColorStop(0.65, "#d97706");
    grad.addColorStop(1, "#f43f5e");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 3000, 2000);

    // Add mountains silhouette
    ctx.fillStyle = "#090d16";
    ctx.beginPath();
    ctx.moveTo(0, 2000);
    ctx.lineTo(0, 1400);
    ctx.lineTo(600, 950);
    ctx.lineTo(1200, 1300);
    ctx.lineTo(1800, 800);
    ctx.lineTo(2400, 1250);
    ctx.lineTo(3000, 900);
    ctx.lineTo(3000, 2000);
    ctx.closePath();
    ctx.fill();

    // Text watermark
    ctx.font = "bold 72px sans-serif";
    ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
    ctx.textAlign = "center";
    ctx.fillText("SquarePic 300 DPI Print Test", 1500, 600);
    ctx.font = "42px sans-serif";
    ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
    ctx.fillText("3000 × 2000 px • Native Print Canvas", 1500, 680);

    canvas.toBlob((blob) => {
      if (!blob) return;
      const file = new File([blob], "sample-print-photo.png", { type: "image/png" });
      handleFileUpload(file);
    }, "image/png");
  }, [handleFileUpload]);

  // Calculations
  const origW = image?.naturalWidth || image?.width || 0;
  const origH = image?.naturalHeight || image?.height || 0;
  const megapixels = ((origW * origH) / 1000000).toFixed(1);

  // Maximum print size calculation at target DPI
  const maxPrintSize = useMemo(() => {
    if (!origW || !origH) return null;
    return calculateMaxPrintSize(origW, origH, targetDpi);
  }, [origW, origH, targetDpi]);

  // Evaluated print sizes across standard catalog
  const evaluations: PrintSizeEvaluation[] = useMemo(() => {
    if (!origW || !origH) return [];
    return STANDARD_PRINT_SIZES.map((spec) =>
      evaluatePrintQuality(origW, origH, spec)
    );
  }, [origW, origH]);

  const filteredEvaluations = useMemo(() => {
    if (categoryFilter === "all") return evaluations;
    return evaluations.filter((item) => item.spec.category === categoryFilter);
  }, [evaluations, categoryFilter]);

  // Process & Download
  const handleDownload = async () => {
    if (!image) return;
    setDownloading(true);
    setError("");

    try {
      let finalBlob: Blob;

      if (opMode === "metadata") {
        // Mode A: Metadata only - preserve exact original pixel dimensions
        let baseBlob = originalBlob;
        if (!baseBlob || (exportFormat === "jpeg" && baseBlob.type !== "image/jpeg") || (exportFormat === "png" && baseBlob.type !== "image/png")) {
          // Re-export canvas in requested format without changing dimensions
          const c = document.createElement("canvas");
          c.width = origW;
          c.height = origH;
          const ctx = c.getContext("2d");
          if (!ctx) throw new Error("Canvas context creation failed");
          ctx.drawImage(image, 0, 0);

          const mime = exportFormat === "png" ? "image/png" : "image/jpeg";
          const q = exportFormat === "jpeg" ? exportQuality / 100 : undefined;
          baseBlob = await new Promise<Blob>((resolve, reject) => {
            c.toBlob((b) => (b ? resolve(b) : reject(new Error("Export failed"))), mime, q);
          });
        }

        // Embed target DPI into PNG pHYs or JPEG JFIF
        finalBlob = await embedDpiMetadata(baseBlob, targetDpi);
      } else {
        // Mode B: Resample to target print size at targetDpi
        const isLandscape = origW >= origH;
        let targetWInches = selectedPrintSpec.widthInches;
        let targetHInches = selectedPrintSpec.heightInches;
        if (isLandscape !== targetWInches >= targetHInches) {
          targetWInches = selectedPrintSpec.heightInches;
          targetHInches = selectedPrintSpec.widthInches;
        }

        const resampledW = Math.round(targetWInches * targetDpi);
        const resampledH = Math.round(targetHInches * targetDpi);

        const c = document.createElement("canvas");
        c.width = resampledW;
        c.height = resampledH;
        const ctx = c.getContext("2d");
        if (!ctx) throw new Error("Canvas context creation failed");
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";

        // Fit image into target canvas with letterbox or crop
        const scale = Math.max(resampledW / origW, resampledH / origH);
        const drawW = origW * scale;
        const drawH = origH * scale;
        const offsetX = (resampledW - drawW) / 2;
        const offsetY = (resampledH - drawH) / 2;

        ctx.drawImage(image, offsetX, offsetY, drawW, drawH);

        const mime = exportFormat === "png" ? "image/png" : "image/jpeg";
        const q = exportFormat === "jpeg" ? exportQuality / 100 : undefined;
        const baseBlob = await new Promise<Blob>((resolve, reject) => {
          c.toBlob((b) => (b ? resolve(b) : reject(new Error("Export failed"))), mime, q);
        });

        finalBlob = await embedDpiMetadata(baseBlob, targetDpi);
      }

      const baseName = fileName ? fileName.replace(/\.[^/.]+$/, "") : "print-ready";
      const ext = exportFormat === "png" ? "png" : "jpg";
      const outName = `${baseName}-${targetDpi}dpi.${ext}`;

      downloadBlob(finalBlob, outName);
      trackToolEvent("download", "dpi-converter", exportFormat);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Download failed. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="w-full max-w-[1240px] mx-auto px-3 sm:px-4 md:px-5 py-4 sm:py-6">
      {/* Hero Header */}
      <div className="text-center mb-3 sm:mb-4 shrink-0">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[var(--accent)]/10 border border-[var(--accent)]/20 text-[var(--accent)] text-[0.7rem] sm:text-xs font-bold uppercase tracking-wider mb-1.5">
          100% Client-Side • Embedded Metadata • Zero Cloud Uploads
        </div>
        <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-[#e6edf5] tracking-tight leading-snug">
          300 DPI Converter & Print Size Calculator
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-[#8d9aaa] max-w-xl mx-auto line-clamp-2 sm:line-clamp-none">
          Convert 72 DPI web images into 300 DPI print-ready metadata. Calculate exact physical dimensions for photos, posters, and canvas prints.
        </p>
      </div>

      {!image ? (
        <div className="flex flex-col items-center justify-center gap-3 py-4 sm:py-6 max-w-xl mx-auto w-full">
          {/* Upload Area */}
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className="group relative cursor-pointer rounded-xl border-2 border-dashed border-white/15 bg-white/[0.02] hover:bg-white/[0.04] hover:border-[var(--accent)]/50 transition-all duration-200 py-3 px-4 text-center max-w-[380px] mx-auto w-full flex flex-col items-center justify-center gap-1.5"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFileUpload(file);
              }}
            />

            <div className="size-8 mx-auto rounded-lg bg-[var(--accent)]/10 border border-[var(--accent)]/20 flex items-center justify-center text-[var(--accent)] group-hover:scale-105 transition-transform">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 18H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
                <path d="M6 9h12" />
                <rect x="6" y="14" width="12" height="8" rx="1" />
              </svg>
            </div>

            <p className="text-xs sm:text-sm font-bold text-[#e6edf5] mb-0">
              Drop image or <span className="text-[var(--accent)] underline">browse</span>
            </p>
            <p className="text-[0.7rem] text-[#8d9aaa] mb-0 max-w-[300px]">
              Convert to 300 DPI • JPG, PNG, WebP
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3.5 py-1.5 rounded-lg bg-[var(--accent)] text-black font-bold text-xs hover:opacity-90 transition-opacity"
            >
              Choose Image File
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleSample();
              }}
              className="px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-xs font-semibold text-[#c4cfdb] hover:bg-white/10 transition-colors"
            >
              Try with Demo Photo
            </button>
          </div>
        </div>
      ) : (
        /* Workspace Editor */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-2 pb-12">
          {/* Left Column: Visual Mockup & Print Preview - STICKY */}
          <div className="lg:col-span-7 lg:sticky lg:top-[calc(var(--site-header)+12px)] self-start flex flex-col gap-4">
            <div className="flex items-center justify-between border border-white/10 bg-[#0c0d12] rounded-xl px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-400" />
                <span className="text-xs font-semibold text-[#c4cfdb] truncate max-w-[200px] sm:max-w-xs">
                  {fileName}
                </span>
                <span className="text-xs text-[#8d9aaa]">
                  ({origW} × {origH} px • {megapixels} MP)
                </span>
              </div>
              <button
                type="button"
                onClick={handleClear}
                className="text-xs font-semibold text-[#8d9aaa] hover:text-rose-400 transition-colors"
              >
                Change Image
              </button>
            </div>

            {/* Preview Card */}
            <div className="border border-white/10 bg-[#07080b] rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center min-h-[380px] relative overflow-hidden">
              {/* Tab selector for mockup style */}
              <div className="absolute top-4 left-4 z-10 flex items-center rounded-lg border border-white/10 bg-black/60 backdrop-blur-md p-1 gap-1">
                <button
                  type="button"
                  onClick={() => setPreviewTab("frame")}
                  className={`px-3 py-1 rounded text-xs font-semibold transition-colors ${
                    previewTab === "frame"
                      ? "bg-[var(--accent)] text-black"
                      : "text-[#8d9aaa] hover:text-white"
                  }`}
                >
                  Gallery Frame
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewTab("ruler")}
                  className={`px-3 py-1 rounded text-xs font-semibold transition-colors ${
                    previewTab === "ruler"
                      ? "bg-[var(--accent)] text-black"
                      : "text-[#8d9aaa] hover:text-white"
                  }`}
                >
                  Print Dimensions
                </button>
              </div>

              {previewTab === "frame" ? (
                /* Framed Mockup on wall */
                <div className="w-full flex flex-col items-center justify-center pt-8 pb-4">
                  <div className="relative p-4 md:p-6 rounded-lg bg-gradient-to-b from-[#181a20] to-[#121318] shadow-2xl border-4 border-[#242730]">
                    {/* Inner Mat Border */}
                    <div className="p-3 md:p-5 bg-[#fdfdfd] shadow-inner rounded-sm">
                      {/* Local image previews must stay in the browser. */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={originalDataUrl}
                        alt="Print preview"
                        className="max-h-[300px] md:max-h-[340px] max-w-full object-contain rounded-sm"
                      />
                    </div>
                  </div>
                  <div className="mt-4 text-center">
                    <span className="text-xs font-bold text-[#c4cfdb] uppercase tracking-wider">
                      {unit === "in"
                        ? `${maxPrintSize?.inches.width}" × ${maxPrintSize?.inches.height}" at ${targetDpi} DPI`
                        : `${maxPrintSize?.cm.width} × ${maxPrintSize?.cm.height} cm at ${targetDpi} DPI`}
                    </span>
                    <p className="text-[0.75rem] text-[#8d9aaa] mt-0.5">
                      Visual representation of gallery mat and frame
                    </p>
                  </div>
                </div>
              ) : (
                /* Dimension Overlay Preview */
                <div className="w-full flex flex-col items-center justify-center pt-8 pb-4">
                  <div className="relative border border-[var(--accent)]/40 p-2 rounded-lg bg-black/40">
                    {/* Local image previews must stay in the browser. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={originalDataUrl}
                      alt="Dimension preview"
                      className="max-h-[300px] md:max-h-[340px] max-w-full object-contain rounded"
                    />

                    {/* Width dimension badge */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[var(--accent)] text-black text-xs font-black px-2.5 py-0.5 rounded shadow">
                      {unit === "in" ? `${maxPrintSize?.inches.width} in` : `${maxPrintSize?.cm.width} cm`} ({origW}px)
                    </div>

                    {/* Height dimension badge */}
                    <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 rotate-90 bg-[var(--accent)] text-black text-xs font-black px-2.5 py-0.5 rounded shadow whitespace-nowrap">
                      {unit === "in" ? `${maxPrintSize?.inches.height} in` : `${maxPrintSize?.cm.height} cm`} ({origH}px)
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-6 text-xs text-[#8d9aaa]">
                    <span>Resolution: <strong className="text-white">{targetDpi} DPI</strong></span>
                    <span>Total Pixels: <strong className="text-white">{origW} × {origH}</strong></span>
                    <span>Density: <strong className="text-white">{Math.round(targetDpi / 0.0254)} px/m</strong></span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick DPI Conversion Spec Card */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-xl border border-white/5 bg-white/[0.02]">
                <div className="text-[0.7rem] uppercase font-bold text-[#8d9aaa] mb-1">Print Width</div>
                <div className="text-lg font-black text-[#e6edf5]">
                  {unit === "in" ? `${maxPrintSize?.inches.width}"` : `${maxPrintSize?.cm.width} cm`}
                </div>
                <div className="text-[0.7rem] text-[#8d9aaa]">
                  {unit === "in" ? `${maxPrintSize?.cm.width} cm` : `${maxPrintSize?.inches.width} in`}
                </div>
              </div>

              <div className="p-3.5 rounded-xl border border-white/5 bg-white/[0.02]">
                <div className="text-[0.7rem] uppercase font-bold text-[#8d9aaa] mb-1">Print Height</div>
                <div className="text-lg font-black text-[#e6edf5]">
                  {unit === "in" ? `${maxPrintSize?.inches.height}"` : `${maxPrintSize?.cm.height} cm`}
                </div>
                <div className="text-[0.7rem] text-[#8d9aaa]">
                  {unit === "in" ? `${maxPrintSize?.cm.height} cm` : `${maxPrintSize?.inches.height} in`}
                </div>
              </div>

              <div className="p-3.5 rounded-xl border border-white/5 bg-white/[0.02]">
                <div className="text-[0.7rem] uppercase font-bold text-[#8d9aaa] mb-1">Target DPI</div>
                <div className="text-lg font-black text-[var(--accent)]">{targetDpi} DPI</div>
                <div className="text-[0.7rem] text-[#8d9aaa]">
                  {targetDpi >= 300 ? "300+ Fine Art" : "Standard Print"}
                </div>
              </div>

              <div className="p-3.5 rounded-xl border border-white/5 bg-white/[0.02]">
                <div className="text-[0.7rem] uppercase font-bold text-[#8d9aaa] mb-1">Aspect Ratio</div>
                <div className="text-lg font-black text-[#e6edf5]">
                  {(origW / origH).toFixed(2)}:1
                </div>
                <div className="text-[0.7rem] text-[#8d9aaa]">
                  {origW >= origH ? "Landscape" : "Portrait"}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: DPI Controls & Print Size Calculator */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Target DPI Setting */}
            <div className="border border-white/10 bg-[#0c0d12] rounded-2xl p-5">
              <h2 className="text-base font-extrabold text-[#e6edf5] mb-3 flex items-center justify-between">
                <span>1. Select Target DPI</span>
                <span className="text-xs font-normal text-[#8d9aaa]">Units: dots per inch</span>
              </h2>

              <div className="grid grid-cols-4 gap-2 mb-4">
                {[72, 150, 300, 600].map((dpiVal) => (
                  <button
                    key={dpiVal}
                    type="button"
                    onClick={() => setTargetDpi(dpiVal)}
                    className={`py-2 px-2 rounded-lg text-xs font-bold transition-all border ${
                      targetDpi === dpiVal
                        ? "bg-[var(--accent)] text-black border-[var(--accent)]"
                        : "border-white/10 bg-white/5 text-[#c4cfdb] hover:bg-white/10"
                    }`}
                  >
                    {dpiVal} DPI
                    {dpiVal === 300 && (
                      <span className="block text-[0.65rem] font-medium opacity-80">Print std</span>
                    )}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <label className="text-xs text-[#8d9aaa] whitespace-nowrap">Custom DPI:</label>
                <input
                  type="number"
                  min={1}
                  max={2400}
                  value={targetDpi}
                  onChange={(e) => {
                    const val = parseInt(e.target.value, 10);
                    if (!isNaN(val)) setTargetDpi(Math.max(1, Math.min(2400, val)));
                  }}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-[#e6edf5] focus:outline-none focus:border-[var(--accent)]"
                />
              </div>
            </div>

            {/* Operation Mode */}
            <div className="border border-white/10 bg-[#0c0d12] rounded-2xl p-5">
              <h2 className="text-base font-extrabold text-[#e6edf5] mb-3">
                2. Processing Mode
              </h2>
              <div className="space-y-3">
                <label
                  onClick={() => setOpMode("metadata")}
                  className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                    opMode === "metadata"
                      ? "border-[var(--accent)]/50 bg-[var(--accent)]/5"
                      : "border-white/5 bg-white/[0.02] hover:bg-white/[0.04]"
                  }`}
                >
                  <input
                    type="radio"
                    name="opMode"
                    checked={opMode === "metadata"}
                    onChange={() => setOpMode("metadata")}
                    className="mt-1"
                  />
                  <div>
                    <div className="text-sm font-bold text-[#e6edf5]">
                      Metadata Only (Recommended)
                    </div>
                    <div className="text-xs text-[#8d9aaa] mt-0.5 leading-relaxed">
                      Keeps the pixel dimensions and sets the PNG or JPEG density to {targetDpi} DPI. Choose the original format to avoid re-encoding. Check the size in your print preview.
                    </div>
                  </div>
                </label>

                <label
                  onClick={() => setOpMode("resample")}
                  className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                    opMode === "resample"
                      ? "border-[var(--accent)]/50 bg-[var(--accent)]/5"
                      : "border-white/5 bg-white/[0.02] hover:bg-white/[0.04]"
                  }`}
                >
                  <input
                    type="radio"
                    name="opMode"
                    checked={opMode === "resample"}
                    onChange={() => setOpMode("resample")}
                    className="mt-1"
                  />
                  <div>
                    <div className="text-sm font-bold text-[#e6edf5]">
                      Resample for Target Print Size
                    </div>
                    <div className="text-xs text-[#8d9aaa] mt-0.5 leading-relaxed">
                      Upscales/resamples pixels to match the exact dimensions required for a selected frame size (e.g. 8 × 10 inches at {targetDpi} DPI).
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* Export Settings & Download Button */}
            <div className="border border-white/10 bg-[#0c0d12] rounded-2xl p-5">
              <h2 className="text-base font-extrabold text-[#e6edf5] mb-3">
                3. Download Print-Ready Image
              </h2>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div>
                  <label className="text-xs text-[#8d9aaa] mb-1 block">Format</label>
                  <select
                    value={exportFormat}
                    onChange={(e) => setExportFormat(e.target.value as "png" | "jpeg")}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-[#e6edf5] focus:outline-none focus:border-[var(--accent)]"
                  >
                    <option value="png" className="bg-[#121318]">PNG (Lossless, pHYs DPI)</option>
                    <option value="jpeg" className="bg-[#121318]">JPG (Print Photo, JFIF DPI)</option>
                  </select>
                </div>

                {exportFormat === "jpeg" && (
                  <div>
                    <label className="text-xs text-[#8d9aaa] mb-1 block">JPG Quality: {exportQuality}%</label>
                    <input
                      type="range"
                      min={80}
                      max={100}
                      value={exportQuality}
                      onChange={(e) => setExportQuality(Number(e.target.value))}
                      className="w-full mt-2 accent-[var(--accent)]"
                    />
                  </div>
                )}
              </div>

              {error && (
                <div className="p-3 mb-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-xs text-rose-400">
                  {error}
                </div>
              )}

              <button
                type="button"
                onClick={handleDownload}
                disabled={downloading}
                className="w-full py-3.5 px-4 rounded-xl bg-[var(--accent)] text-black font-extrabold text-base hover:opacity-90 disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-lg shadow-[var(--accent)]/10"
              >
                {downloading ? (
                  <>
                    <span className="size-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    Embedding {targetDpi} DPI Metadata...
                  </>
                ) : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    Download {targetDpi} DPI Print Image
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Full-width Print Size Evaluation Catalog */}
          <div className="lg:col-span-12 border border-white/10 bg-[#0c0d12] rounded-2xl p-6 mt-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-xl font-extrabold text-[#e6edf5]">
                  Standard Print Size Evaluation ({unit === "in" ? "Inches" : "Centimeters"})
                </h3>
                <p className="text-xs text-[#8d9aaa] mt-1">
                  How crisp your {origW} × {origH} px image will look when printed at each standard physical frame size.
                </p>
              </div>

              <div className="flex items-center gap-2">
                {/* Unit toggle */}
                <div className="flex items-center rounded-lg border border-white/10 bg-white/5 p-0.5">
                  <button
                    type="button"
                    onClick={() => setUnit("in")}
                    className={`px-3 py-1 rounded text-xs font-bold transition-colors ${
                      unit === "in" ? "bg-[var(--accent)] text-black" : "text-[#8d9aaa] hover:text-white"
                    }`}
                  >
                    Inches
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnit("cm")}
                    className={`px-3 py-1 rounded text-xs font-bold transition-colors ${
                      unit === "cm" ? "bg-[var(--accent)] text-black" : "text-[#8d9aaa] hover:text-white"
                    }`}
                  >
                    CM / Metric
                  </button>
                </div>

                {/* Category filter */}
                <div className="hidden sm:flex items-center rounded-lg border border-white/10 bg-white/5 p-0.5">
                  {(["all", "photo", "poster", "iso", "square"] as TargetCategory[]).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-2.5 py-1 rounded text-xs font-semibold capitalize transition-colors ${
                        categoryFilter === cat
                          ? "bg-white/15 text-white"
                          : "text-[#8d9aaa] hover:text-white"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Grid of print sizes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
              {filteredEvaluations.map((item) => {
                const isSelected = selectedPrintSpec.id === item.spec.id;
                return (
                  <div
                    key={item.spec.id}
                    onClick={() => setSelectedPrintSpec(item.spec)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 flex flex-col justify-between ${
                      isSelected
                        ? "border-[var(--accent)] bg-[var(--accent)]/10 shadow-md"
                        : "border-white/5 bg-white/[0.015] hover:bg-white/[0.035] hover:border-white/15"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-sm font-extrabold text-[#e6edf5]">
                          {item.spec.name}
                        </span>
                        <span
                          className="text-[0.68rem] font-bold px-2 py-0.5 rounded-full"
                          style={{
                            backgroundColor: `${item.ratingColor}20`,
                            color: item.ratingColor,
                          }}
                        >
                          {item.ratingLabel}
                        </span>
                      </div>

                      <div className="text-xs text-[#8d9aaa] mb-3">
                        {unit === "in"
                          ? `${item.spec.widthInches}" × ${item.spec.heightInches}" (${item.spec.widthCm} × ${item.spec.heightCm} cm)`
                          : `${item.spec.widthCm} × ${item.spec.heightCm} cm (${item.spec.widthInches}" × ${item.spec.heightInches}")`}
                      </div>

                      <div className="space-y-1 text-xs">
                        <div className="flex justify-between text-[#8d9aaa]">
                          <span>Effective DPI:</span>
                          <strong className="text-[#e6edf5]">{item.effectiveDpi} DPI</strong>
                        </div>
                        <div className="flex justify-between text-[#8d9aaa]">
                          <span>Ideal for 300 DPI:</span>
                          <span className="text-[#c4cfdb]">
                            {item.pixelsNeededAt300Dpi.width} × {item.pixelsNeededAt300Dpi.height} px
                          </span>
                        </div>
                      </div>
                    </div>

                    {item.rating === "low" && (
                      <div className="mt-3 pt-2.5 border-t border-white/5">
                        <Link
                          href="/upscaler"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-[0.72rem] font-bold text-[var(--accent)] hover:underline"
                        >
                          <span>Upscale with 4K Upscaler</span>
                          <span>→</span>
                        </Link>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
