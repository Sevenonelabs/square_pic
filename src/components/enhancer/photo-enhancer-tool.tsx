"use client";

import { isImageFile } from "@/lib/image-input";
import { useImageLoader } from "@/lib/use-image-loader";
import { useRef, useState, useCallback, useEffect } from "react";
import { canvasBlob, downloadImage } from "@/lib/image-export";
import { trackToolEvent } from "@/lib/analytics";
import { motion } from "motion/react";
import {
  enhanceImage,
  ENHANCE_PRESETS,
  type EnhanceOptions,
  type PresetKey,
  type EnhanceResult,
} from "@/lib/enhancer-utils";

type DisplayMode = "original" | "enhanced" | "compare";

export function PhotoEnhancerTool() {
  const { loadImage, clearImage } = useImageLoader();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [originalDataUrl, setOriginalDataUrl] = useState("");
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState(0);

  const [preset, setPreset] = useState<PresetKey>("auto");
  const [options, setOptions] = useState<EnhanceOptions>(ENHANCE_PRESETS.auto);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<EnhanceResult | null>(null);
  const [resultDataUrl, setResultDataUrl] = useState("");
  const [displayMode, setDisplayMode] = useState<DisplayMode>("compare");
  const [sliderPos, setSliderPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [expFormat, setExpFormat] = useState<"png" | "jpeg" | "webp">("png");
  const [expQuality, setExpQuality] = useState(92);
  const [copied, setCopied] = useState(false);

  const handleSliderMove = useCallback((clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  }, []);

  const startDrag = useCallback(() => setDragging(true), []);

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: MouseEvent | TouchEvent) => {
      const cx = "touches" in e ? e.touches[0].clientX : e.clientX;
      handleSliderMove(cx);
    };
    const onUp = () => setDragging(false);
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
    document.addEventListener("touchmove", onMove, { passive: true });
    document.addEventListener("touchend", onUp);
    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
      document.removeEventListener("touchmove", onMove);
      document.removeEventListener("touchend", onUp);
    };
  }, [dragging, handleSliderMove]);

  const runEnhancement = useCallback(
    async (img: HTMLImageElement, opt: EnhanceOptions) => {
      setProcessing(true);
      setError("");
      setCopied(false);
      try {
        const r = await enhanceImage(img, opt);
        const dataUrl = r.canvas.toDataURL();
        if (dataUrl === "data:,") throw new Error("Canvas output failed. Try a smaller image.");
        setResult(r);
        setResultDataUrl(dataUrl);
        setDisplayMode("compare");
        setSliderPos(50);
        trackToolEvent("processing_success", "photo-enhancer");
      } catch (err) {
        trackToolEvent("processing_error", "photo-enhancer");
        setError(err instanceof Error ? err.message : "Enhancement failed. Try a smaller image.");
      }
      setProcessing(false);
    },
    []
  );

  const handleFile = useCallback(
    (file: File) => {
      if (!file) return;
      if (!isImageFile(file)) {
        setError("Choose an image file, such as PNG, JPEG or WebP.");
        trackToolEvent("processing_error", "photo-enhancer");
        return;
      }
      if (file.size > 30 * 1024 * 1024) {
        setError("Choose an image no larger than 30 MB.");
        trackToolEvent("processing_error", "photo-enhancer");
        return;
      }

      setFileName(file.name);
      setFileSize(file.size);
      setResult(null);
      setResultDataUrl("");
      setError("");
      setImage(null);
      setCopied(false);

      loadImage(
        file,
        (img) => {
          trackToolEvent("upload_accepted", "photo-enhancer");
          setImage(img);
          setOriginalDataUrl(img.src);
          // Auto run initial enhancement
          runEnhancement(img, options);
        },
        () => {
          setError("This image could not be decoded. Try PNG, JPEG or WebP.");
          trackToolEvent("processing_error", "photo-enhancer");
        }
      );
    },
    [loadImage, options, runEnhancement]
  );

  const handleTrySample = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setError("");
    loadImage(
      "/examples/portrait-source.webp",
      (img) => {
        setFileName("sample-portrait.webp");
        setFileSize(98014);
        setImage(img);
        setOriginalDataUrl(img.src);
        runEnhancement(img, options);
      },
      () => setError("Failed to load sample image.")
    );
  }, [loadImage, options, runEnhancement]);

  const selectPreset = useCallback(
    (newPreset: PresetKey) => {
      setPreset(newPreset);
      if (newPreset !== "custom") {
        const nextOpts = ENHANCE_PRESETS[newPreset];
        setOptions(nextOpts);
        if (image) runEnhancement(image, nextOpts);
      }
    },
    [image, runEnhancement]
  );

  const updateOption = useCallback(
    <K extends keyof EnhanceOptions>(key: K, value: EnhanceOptions[K]) => {
      setPreset("custom");
      setOptions((prev) => {
        const next = { ...prev, [key]: value };
        if (debounceTimer.current) clearTimeout(debounceTimer.current);
        debounceTimer.current = setTimeout(() => {
          if (image) runEnhancement(image, next);
        }, 60);
        return next;
      });
    },
    [image, runEnhancement]
  );

  const handleExport = useCallback(async () => {
    if (!result) return;
    try {
      let canvas = result.canvas;
      if (expFormat === "jpeg") {
        canvas = document.createElement("canvas");
        canvas.width = result.width;
        canvas.height = result.height;
        const ctx = canvas.getContext("2d")!;
        ctx.fillStyle = "#fff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(result.canvas, 0, 0);
      }
      const blob = await canvasBlob(canvas, `image/${expFormat}`, expQuality / 100);
      const base = fileName.substring(0, fileName.lastIndexOf(".")) || fileName;
      downloadImage(blob, `${base}_enhanced`);
      trackToolEvent("download", "photo-enhancer", expFormat);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Image export failed.");
      trackToolEvent("processing_error", "photo-enhancer", expFormat);
    }
  }, [result, expFormat, expQuality, fileName]);

  const handleCopy = useCallback(async () => {
    if (!result) return;
    try {
      const blob = await canvasBlob(result.canvas, "image/png", 1);
      if (navigator.clipboard && window.ClipboardItem) {
        await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } else {
        throw new Error("Clipboard API not supported in this browser");
      }
    } catch {
      setError("Could not copy directly to clipboard. Use Download instead.");
    }
  }, [result]);

  const reset = useCallback(() => {
    clearImage();
    setImage(null);
    setResult(null);
    setOriginalDataUrl("");
    setResultDataUrl("");
    setFileName("");
    setFileSize(0);
    setError("");
    setCopied(false);
  }, [clearImage]);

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
            100% Non-AI Photo Enhancer
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[0.7rem] sm:text-xs font-medium bg-white/[0.04] text-[#8d9aaa] border border-white/5">
            Auto Levels & Dynamic Range
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[0.7rem] sm:text-xs font-medium bg-white/[0.04] text-[#8d9aaa] border border-white/5">
            Micro-Clarity Unsharp Mask
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[0.7rem] sm:text-xs font-medium bg-white/[0.04] text-[#8d9aaa] border border-white/5">
            Zero Cloud Uploads
          </span>
        </div>
        <h1 className="text-[1.35rem] sm:text-[1.65rem] font-extrabold text-[#e6edf5] tracking-tight leading-snug mb-1">
          Non-AI Photo Enhancer
        </h1>
        <p className="text-xs sm:text-[0.92rem] text-[#8d9aaa] max-w-[700px] leading-relaxed mb-0 line-clamp-2 sm:line-clamp-none">
          Restore crisp edges, stretch dynamic range, and enrich colors with precision mathematical algorithms.
          Zero AI hallucinations, zero plastic skin smoothing, and zero server uploads.
        </p>
      </motion.div>

      {/* Main workspace */}
      {!image ? (
        <div className="flex flex-col items-center justify-center gap-3 py-4 sm:py-6 max-w-xl mx-auto w-full">
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
            }}
            onClick={() => fileInputRef.current?.click()}
            className="w-full max-w-[380px] mx-auto border-2 border-dashed border-[rgba(255,255,255,0.12)] hover:border-[var(--accent)]/60 bg-[rgba(255,255,255,0.015)] hover:bg-[var(--accent)]/[0.03] rounded-xl py-3 px-4 text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center gap-1.5"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.[0]) handleFile(e.target.files[0]);
              }}
            />
            <div className="w-8 h-8 mx-auto rounded-lg bg-[var(--accent)]/10 border border-[var(--accent)]/20 flex items-center justify-center text-[var(--accent)]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
              </svg>
            </div>
            <p className="text-xs sm:text-sm font-bold text-[#e6edf5] mb-0">
              Drop photo or <span className="text-[var(--accent)] underline">browse</span>
            </p>
            <p className="text-[0.7rem] text-[#8d9aaa] m-0">
              PNG, JPG, WebP • No server uploads
            </p>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <button
              type="button"
              onClick={handleTrySample}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-[var(--accent)] border border-[var(--accent)]/30 transition-all cursor-pointer"
            >
              <span>🖼</span> Try with sample photo
            </button>
            <div className="inline-flex items-center gap-2.5 text-[0.7rem] text-[#8d9aaa]">
              <span>✓ Auto-Level Tone</span>
              <span>•</span>
              <span>✓ Micro-Clarity</span>
              <span>•</span>
              <span>✓ Natural Colors</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start pt-2 pb-12">
          {/* Preview Panel (2 columns on lg) */}
          <div className="lg:col-span-2 flex flex-col gap-3 lg:sticky lg:top-[calc(var(--site-header)+12px)] self-start">
            <div className="flex items-center justify-between bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] px-3 py-2 rounded-xl shrink-0">
              <div className="flex items-center gap-2 text-sm text-[#e6edf5] truncate max-w-[280px]">
                <span className="font-semibold truncate">{fileName}</span>
                <span className="text-xs text-[#8d9aaa] shrink-0">
                  ({image.naturalWidth}×{image.naturalHeight}px)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsZoomed(!isZoomed)}
                  className={`px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                    isZoomed
                      ? "bg-[var(--accent)]/15 text-[var(--accent)] border border-[var(--accent)]/40 font-bold"
                      : "bg-black/40 text-[#8d9aaa] hover:text-[#e6edf5] border border-white/5"
                  }`}
                  title="Toggle 100% 1:1 pixel zoom"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  {isZoomed ? "100% Zoom" : "Fit View"}
                </button>

                <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-lg border border-white/5">
                  {(["compare", "enhanced", "original"] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setDisplayMode(mode)}
                      className={`px-3 py-1 rounded text-xs font-semibold capitalize transition-all cursor-pointer ${
                        displayMode === mode
                          ? "bg-[var(--accent)] text-black font-bold"
                          : "text-[#8d9aaa] hover:text-[#e6edf5]"
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Canvas / Split Slider View */}
            <div className={`relative w-full aspect-[4/3] max-h-[560px] bg-black/60 rounded-xl overflow-hidden border border-[rgba(255,255,255,0.08)] flex items-center justify-center select-none ${isZoomed ? "overflow-auto cursor-grab" : ""}`}>
              {processing && (
                <div className="absolute inset-0 bg-black/50 backdrop-blur-xs z-30 flex items-center justify-center">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-7 h-7 border-2 border-[var(--accent)] border-t-transparent rounded-full animate-spin" />
                    <span className="text-xs font-bold text-[#e6edf5]">Enhancing pixels...</span>
                  </div>
                </div>
              )}

              {displayMode === "compare" && resultDataUrl ? (
                <div
                  ref={sliderRef}
                  onMouseDown={startDrag}
                  onTouchStart={startDrag}
                  className={`relative w-full h-full cursor-ew-resize flex items-center justify-center overflow-hidden touch-none ${
                    isZoomed ? "min-w-[1200px] min-h-[900px]" : ""
                  }`}
                >
                  {/* Full Enhanced Image underneath */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={resultDataUrl}
                    alt="Enhanced"
                    className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                  />

                  {/* Original image clipped on left side */}
                  <div
                    className="absolute inset-y-0 left-0 overflow-hidden"
                    style={{ width: `${sliderPos}%` }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={originalDataUrl}
                      alt="Original"
                      className="absolute inset-0 w-full h-full object-contain pointer-events-none max-w-none"
                      style={{
                        width: sliderRef.current?.clientWidth || "100%",
                        height: sliderRef.current?.clientHeight || "100%",
                      }}
                    />
                  </div>

                  {/* Split divider line */}
                  <div
                    className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_10px_rgba(0,0,0,0.8)] z-20 pointer-events-none"
                    style={{ left: `${sliderPos}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-black flex items-center justify-center shadow-lg border border-black/20 text-xs font-extrabold">
                      ↔
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-xs border border-white/10 px-2 py-0.5 rounded text-[0.7rem] font-bold text-white z-10 pointer-events-none">
                    Before (Original)
                  </div>
                  <div className="absolute top-3 right-3 bg-[var(--accent)]/90 backdrop-blur-xs border border-black/20 px-2 py-0.5 rounded text-[0.7rem] font-bold text-black z-10 pointer-events-none">
                    After (Enhanced)
                  </div>
                </div>
              ) : displayMode === "enhanced" && resultDataUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={resultDataUrl}
                  alt="Enhanced output"
                  className="w-full h-full object-contain"
                />
              ) : (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={originalDataUrl}
                  alt="Original input"
                  className="w-full h-full object-contain"
                />
              )}
            </div>

            <div className="flex items-center justify-between text-xs text-[#8d9aaa]">
              <span>Tip: Drag the comparison slider left and right to inspect fine micro-textures.</span>
              <button
                onClick={reset}
                className="text-[#f43f5e] hover:underline cursor-pointer bg-transparent border-none p-0 font-medium"
              >
                Clear & Upload Another
              </button>
            </div>
          </div>

          {/* Controls Panel (1 column on lg) */}
          <div className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-xl p-5 flex flex-col gap-5">
            <div>
              <label className="text-xs font-bold text-[#8d9aaa] uppercase tracking-wider block mb-2.5">
                Enhancement Presets
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { key: "auto", label: "Auto Enhance", desc: "Balanced tone & crispness" },
                    { key: "clarity", label: "High Clarity", desc: "Sharpen micro-edges" },
                    { key: "vivid", label: "Vivid & Punchy", desc: "Richer color saturation" },
                    { key: "subtle", label: "Subtle Retouch", desc: "Gentle natural lift" },
                  ] as const
                ).map((p) => (
                  <button
                    key={p.key}
                    onClick={() => selectPreset(p.key)}
                    className={`p-2.5 rounded-lg border text-left transition-all ${
                      preset === p.key
                        ? "bg-[var(--accent)]/15 border-[var(--accent)] text-[var(--accent)]"
                        : "bg-white/[0.02] border-white/5 text-[#c4cfdb] hover:border-white/15 hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="text-xs font-bold">{p.label}</div>
                    <div className="text-[0.68rem] text-[#8d9aaa] leading-tight mt-0.5">{p.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Fine Tuning Drawer */}
            <div className="border-t border-white/5 pt-4">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="w-full flex items-center justify-between text-xs font-bold text-[#8d9aaa] hover:text-[#e6edf5] py-1 bg-transparent border-none cursor-pointer"
              >
                <span>FINE-TUNE ADJUSTMENTS</span>
                <span>{showAdvanced ? "▲" : "▼"}</span>
              </button>

              {showAdvanced && (
                <div className="mt-3 space-y-4">
                  {/* Auto Levels Toggle */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-semibold text-[#e6edf5]">Auto Levels Stretch</div>
                      <div className="text-[0.7rem] text-[#8d9aaa]">Expands contrast & dynamic range</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={options.autoLevels}
                      onChange={(e) => updateOption("autoLevels", e.target.checked)}
                      className="accent-[var(--accent)] w-4 h-4 cursor-pointer"
                    />
                  </div>

                  {/* Clarity Slider */}
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-[#c4cfdb]">Clarity (Edge Pop)</span>
                      <span className="text-[var(--accent)] font-mono">{options.clarity}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={options.clarity}
                      onChange={(e) => updateOption("clarity", Number(e.target.value))}
                      className="w-full accent-[var(--accent)] cursor-pointer"
                    />
                  </div>

                  {/* Contrast Slider */}
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-[#c4cfdb]">Contrast</span>
                      <span className="text-[var(--accent)] font-mono">{options.contrast > 0 ? `+${options.contrast}` : options.contrast}%</span>
                    </div>
                    <input
                      type="range"
                      min="-50"
                      max="50"
                      value={options.contrast}
                      onChange={(e) => updateOption("contrast", Number(e.target.value))}
                      className="w-full accent-[var(--accent)] cursor-pointer"
                    />
                  </div>

                  {/* Brightness Slider */}
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-[#c4cfdb]">Brightness</span>
                      <span className="text-[var(--accent)] font-mono">{options.brightness > 0 ? `+${options.brightness}` : options.brightness}%</span>
                    </div>
                    <input
                      type="range"
                      min="-50"
                      max="50"
                      value={options.brightness}
                      onChange={(e) => updateOption("brightness", Number(e.target.value))}
                      className="w-full accent-[var(--accent)] cursor-pointer"
                    />
                  </div>

                  {/* Saturation Slider */}
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-[#c4cfdb]">Saturation (Vibrance)</span>
                      <span className="text-[var(--accent)] font-mono">{options.saturation > 0 ? `+${options.saturation}` : options.saturation}%</span>
                    </div>
                    <input
                      type="range"
                      min="-50"
                      max="100"
                      value={options.saturation}
                      onChange={(e) => updateOption("saturation", Number(e.target.value))}
                      className="w-full accent-[var(--accent)] cursor-pointer"
                    />
                  </div>

                  {/* Denoise Slider */}
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-[#c4cfdb]">Smooth Flat Noise</span>
                      <span className="text-[var(--accent)] font-mono">{options.denoise}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="50"
                      value={options.denoise}
                      onChange={(e) => updateOption("denoise", Number(e.target.value))}
                      className="w-full accent-[var(--accent)] cursor-pointer"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Export Section */}
            <div className="border-t border-white/5 pt-4 flex flex-col gap-3">
              <label className="text-xs font-bold text-[#8d9aaa] uppercase tracking-wider block">
                Export Options
              </label>

              <div className="grid grid-cols-3 gap-1.5 bg-black/40 p-1 rounded-lg border border-white/5">
                {(["png", "jpeg", "webp"] as const).map((fmt) => (
                  <button
                    key={fmt}
                    onClick={() => setExpFormat(fmt)}
                    className={`py-1.5 rounded text-xs font-bold uppercase transition-all ${
                      expFormat === fmt
                        ? "bg-[var(--accent)] text-black"
                        : "text-[#8d9aaa] hover:text-[#e6edf5]"
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>

              {expFormat !== "png" && (
                <div>
                  <div className="flex items-center justify-between text-xs text-[#8d9aaa] mb-1">
                    <span>Quality</span>
                    <span>{expQuality}%</span>
                  </div>
                  <input
                    type="range"
                    min="60"
                    max="100"
                    value={expQuality}
                    onChange={(e) => setExpQuality(Number(e.target.value))}
                    className="w-full accent-[var(--accent)]"
                  />
                </div>
              )}

              <button
                onClick={handleExport}
                disabled={!result || processing}
                className="w-full py-3 rounded-lg bg-[var(--accent)] text-black font-extrabold text-sm hover:brightness-110 active:brightness-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
                Download Enhanced Image
              </button>

              <button
                onClick={handleCopy}
                disabled={!result || processing}
                className="w-full py-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#c4cfdb] font-semibold text-xs border border-white/10 transition-all flex items-center justify-center gap-1.5"
              >
                {copied ? "✓ Copied to Clipboard!" : "Copy to Clipboard"}
              </button>

              {error && (
                <div className="p-2.5 rounded bg-[#f43f5e]/10 border border-[#f43f5e]/20 text-[#f43f5e] text-xs">
                  {error}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
