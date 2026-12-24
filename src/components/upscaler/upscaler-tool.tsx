"use client";
import { isImageFile } from "@/lib/image-input";
import { useImageLoader } from "@/lib/use-image-loader";

import { useRef, useState, useCallback, useEffect } from "react";
import { ImageSquareIcon } from "@phosphor-icons/react";
import { ToolPageHeader } from "@/components/ui/tool-page-header";
import { UploadComposer } from "@/components/ui/upload-composer";
import { canvasBlob, downloadImage } from "@/lib/image-export";
import { trackToolEvent } from "@/lib/analytics";
import { motion } from "motion/react";
import {
  upscaleImage,
  calculate4KScale,
  type UpscaleResult,
  type SharpenLevel,
  upscaleLimit,
} from "@/lib/upscaler-utils";

type ScaleSelection = 1 | 2 | 3 | 4 | "4k";
type DisplayMode = "original" | "upscaled" | "compare";

export function UpscalerTool() {
  const { loadImage, clearImage } = useImageLoader();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState(0);
  const [scaleSelection, setScaleSelection] = useState<ScaleSelection>(2);
  const [sharpenLevel, setSharpenLevel] = useState<SharpenLevel>("crisp");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<UpscaleResult | null>(null);
  const [resultDataUrl, setResultDataUrl] = useState("");
  const [displayMode, setDisplayMode] = useState<DisplayMode>("original");
  const [sliderPos, setSliderPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [expFormat, setExpFormat] = useState<"png" | "jpeg" | "webp">("png");
  const [expQuality, setExpQuality] = useState(92);
  const [copied, setCopied] = useState(false);

  const effectiveScale = scaleSelection === "4k"
    ? image ? calculate4KScale(image.naturalWidth, image.naturalHeight).scale : 1
    : scaleSelection;
  const is4KTarget = scaleSelection === "4k";

  const limit = image && upscaleLimit(image.naturalWidth, image.naturalHeight, effectiveScale);
  const warning = limit ?? (is4KTarget && effectiveScale === 1
    ? "The long edge already reaches 3840 px. Choose 1× to sharpen this size."
    : scaleSelection === 1 && sharpenLevel === "off"
      ? "Choose Subtle, Crisp or Ultra to sharpen at the original size."
      : null);

  const handleSliderMove = useCallback((clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  }, []);

  function startDrag(event: React.MouseEvent | React.TouchEvent) {
    handleSliderMove("touches" in event ? event.touches[0].clientX : event.clientX);
    setDragging(true);
  }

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
    document.addEventListener("touchcancel", onUp);
    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
      document.removeEventListener("touchmove", onMove);
      document.removeEventListener("touchend", onUp);
      document.removeEventListener("touchcancel", onUp);
    };
  }, [dragging, handleSliderMove]);

  const handleFile = useCallback(
    (file: File) => {
      if (!file) return;
      if (!isImageFile(file)) {
        setError("Choose an image file, such as PNG, JPEG or WebP.");
        trackToolEvent("processing_error", "upscaler");
        return;
      }
      if (file.size > 30 * 1024 * 1024) {
        setError("Choose an image no larger than 30 MB.");
        trackToolEvent("processing_error", "upscaler");
        return;
      }
      setFileName(file.name);
      setFileSize(file.size);
      setResult(null);
      setResultDataUrl("");
      setDisplayMode("original");
      setError("");
      setImage(null);
      setCopied(false);
      loadImage(
        file,
        (img) => {
          trackToolEvent("upload_accepted", "upscaler");
          setImage(img);
        },
        () => {
          setError("This image could not be decoded. Try PNG, JPEG or WebP.");
          trackToolEvent("processing_error", "upscaler");
        }
      );
    },
    [loadImage]
  );

  const handleTrySample = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setError("");
    loadImage(
      "/examples/portrait-source.webp",
      (img) => {
        setFileName("sample-portrait.webp");
        setFileSize(94188);
        setImage(img);
        setResult(null);
        setResultDataUrl("");
        setDisplayMode("original");
      },
      () => setError("Failed to load sample image.")
    );
  }, [loadImage]);

  async function handleUpscale() {
    if (!image || warning) return;
    setProcessing(true);
    setError("");
    setResult(null);
    setResultDataUrl("");
    setDisplayMode("original");
    setCopied(false);
    try {
      const r = await upscaleImage(image, effectiveScale, sharpenLevel);
      const dataUrl = r.canvas.toDataURL();
      if (dataUrl === "data:,") throw new Error("Image preview failed. Try a smaller image.");
      trackToolEvent("processing_success", "upscaler");
      setResult(r);
      setResultDataUrl(dataUrl);
      setDisplayMode("compare");
      setSliderPos(50);
    } catch (err) {
      trackToolEvent("processing_error", "upscaler");
      setError(err instanceof Error ? err.message : "Upscaling failed. Try a smaller image.");
    }
    setProcessing(false);
  }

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
      const tag = is4KTarget ? "4k" : `${result.scale}x`;
      downloadImage(blob, `${base}_${tag}`);
      trackToolEvent("download", "upscaler", expFormat);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Image export failed.");
      trackToolEvent("processing_error", "upscaler", expFormat);
    }
  }, [result, expFormat, expQuality, fileName, is4KTarget]);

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
    setResultDataUrl("");
    setFileName("");
    setFileSize(0);
    setError("");
    setDisplayMode("original");
    setCopied(false);
  }, [clearImage]);

  // Derived dimensions for display
  const targetWidth = image ? Math.round(image.naturalWidth * effectiveScale) : 0;
  const targetHeight = image ? Math.round(image.naturalHeight * effectiveScale) : 0;
  const targetMP = ((targetWidth * targetHeight) / 1_000_000).toFixed(2);
  const originalMP = image ? ((image.naturalWidth * image.naturalHeight) / 1_000_000).toFixed(2) : "0";

  return (
    <div className="max-w-[1200px] w-full mx-auto px-3 sm:px-4 md:px-5 py-4 sm:py-6">
      {!image && (
        <ToolPageHeader
          title="Free 4K Image Upscaler & Non-AI Photo Enhancer"
          description="Sharpen at the original size or enlarge a PNG, JPG or WebP by 2×, 3× or 4×. Choose 4K for a 3840 px long edge. Processing stays in your browser."
        />
      )}

      {error && (
        <p role="alert" className="mx-auto mb-4 max-w-[680px] rounded-2xl border border-[var(--danger)]/25 bg-[var(--danger)]/10 px-4 py-3 text-sm text-[var(--danger)]">
          {error}
        </p>
      )}

      {!image ? (
        <div className="mx-auto flex w-full max-w-[660px] flex-col items-center gap-4 pb-10">
          <UploadComposer
            inputRef={fileInputRef}
            onFiles={(files) => handleFile(files[0])}
            title="Upload a photo to sharpen or upscale"
            hint="PNG, JPG or WebP · up to 30 MB · processed locally"
          />
          <button
            type="button"
            onClick={handleTrySample}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--text-primary)]"
          >
            <ImageSquareIcon aria-hidden="true" size={16} />
            Try with a sample photo
          </button>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-6 items-start pt-2 pb-12">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:max-w-[720px] flex-1 flex flex-col justify-center lg:sticky lg:top-[calc(var(--site-header)+12px)] self-start"
          >
            <div className="relative bg-[var(--bg-stage)] border border-[var(--border)] rounded-xl overflow-hidden p-1 shadow-[var(--shadow-md)] flex-1 min-h-0 flex items-center justify-center">
              {processing ? (
                <div className="flex items-center justify-center h-[360px]">
                  <div className="flex flex-col items-center gap-3">
                    <svg className="animate-spin h-9 w-9 text-[var(--accent)]" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    <span className="text-[0.9rem] text-[var(--text-primary)] font-semibold">
                      {scaleSelection === 1 ? "Sharpening..." : is4KTarget ? "Scaling to 3840 px..." : `Upscaling ${effectiveScale}×...`}
                    </span>
                    <span className="text-[0.8rem] text-[var(--text-tertiary)]">Applying high-quality resampling and edge enhancement</span>
                  </div>
                </div>
              ) : displayMode === "compare" && resultDataUrl ? (
                <div
                  ref={sliderRef}
                  role="slider"
                  aria-label="Original image visible"
                  aria-valuenow={Math.round(sliderPos)}
                  aria-valuetext={Math.round(sliderPos) + "% original"}
                  tabIndex={0}
                  onKeyDown={event => {
                    const step = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }[event.key];
                    if (step || event.key === "Home" || event.key === "End") {
                      event.preventDefault();
                      setSliderPos(p => event.key === "Home" ? 0 : event.key === "End" ? 100 : Math.max(0, Math.min(100, p + (step ?? 0))));
                    }
                  }}
                  className="relative overflow-hidden cursor-ew-resize select-none touch-none"
                  style={{
                    aspectRatio: `${image.naturalWidth} / ${image.naturalHeight}`,
                    width: "100%",
                    maxWidth: 520 * image.naturalWidth / image.naturalHeight,
                    maxHeight: 520,
                    userSelect: "none",
                    WebkitUserSelect: "none",
                  }}
                  onMouseDown={startDrag}
                  onTouchStart={startDrag}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image.src}
                    alt="Original"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    style={{ objectFit: "contain", userSelect: "none", WebkitUserSelect: "none" }}
                    draggable={false}
                  />
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 0 0 ${sliderPos}%)` }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={resultDataUrl}
                      alt="Upscaled"
                      className="w-full h-full pointer-events-none"
                      style={{ objectFit: "contain", userSelect: "none", WebkitUserSelect: "none" }}
                      draggable={false}
                    />
                  </div>
                  <div
                    className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_8px_rgba(0,0,0,0.5)] pointer-events-none z-10"
                    style={{ left: `${sliderPos}%` }}
                  />
                  <div
                    className="absolute z-10 w-8 h-8 -ml-4 -mt-4 top-1/2 rounded-full bg-white shadow-[0_2px_12px_rgba(0,0,0,0.4)] flex items-center justify-center pointer-events-none"
                    style={{ left: `${sliderPos}%` }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1e2328" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 3 12 9 6" />
                      <polyline points="15 6 21 12 15 18" />
                    </svg>
                  </div>
                  <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm text-white text-[0.8rem] font-bold px-2.5 py-1 rounded border border-[var(--border)] z-20 pointer-events-none">
                    BEFORE
                  </div>
                  <div className="absolute top-2 right-2 bg-[var(--accent)]/30 backdrop-blur-sm text-[var(--accent)] text-[0.8rem] font-bold px-2.5 py-1 rounded border border-[var(--accent)]/30 z-20 pointer-events-none">
                    AFTER ({is4KTarget ? "4K" : `${result?.scale}x`})
                  </div>
                </div>
              ) : (
                <div className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={displayMode === "upscaled" && resultDataUrl ? resultDataUrl : image.src}
                    alt={displayMode === "upscaled" ? "Upscaled" : "Original"}
                    className="w-full h-auto"
                    style={{ maxHeight: 520, objectFit: "contain" }}
                  />
                  <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm text-white text-[0.8rem] font-bold px-2.5 py-1 rounded border border-[var(--border)]">
                    {displayMode === "upscaled"
                      ? is4KTarget
                        ? "RESULT (4K)"
                        : `RESULT (${result?.scale || effectiveScale}x)`
                      : "ORIGINAL"}
                  </div>
                </div>
              )}
            </div>

            {/* Slider Drag Hint */}
            {displayMode === "compare" && result && (
              <p className="text-center text-[0.8rem] text-[var(--text-tertiary)] mt-2">
                Drag the divider or use the arrow keys to compare both sides
              </p>
            )}
          </motion.div>

          {/* Controls Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-[320px] flex flex-col gap-3 shrink-0"
          >
            {/* Image Specs */}
            <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg p-3.5">
              <div className="text-xs font-medium text-[var(--text-tertiary)] mb-2">
                Source Image
              </div>
              <div className="text-[0.85rem] text-[var(--text-tertiary)] space-y-1">
                <div className="truncate font-medium text-[var(--text-primary)]">{fileName}</div>
                <div className="flex justify-between">
                  <span>Dimensions:</span>
                  <span className="text-[var(--text-primary)] font-semibold">{image.naturalWidth} &times; {image.naturalHeight} px</span>
                </div>
                <div className="flex justify-between">
                  <span>Resolution:</span>
                  <span>{originalMP} MP</span>
                </div>
                <div className="flex justify-between">
                  <span>File Size:</span>
                  <span>{(fileSize / 1024).toFixed(0)} KB</span>
                </div>
              </div>
            </div>

            {/* Resolution Target / Scale Factor */}
            <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg p-3.5">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-medium text-[var(--text-tertiary)]">
                  Target Resolution
                </div>
                {is4KTarget && (
                  <span className="text-[0.7rem] bg-[var(--accent)]/15 text-[var(--accent)] font-bold px-1.5 py-0.5 rounded">
                    3840px Long Side
                  </span>
                )}
              </div>
              <div className="grid grid-cols-5 gap-1.5 mb-2.5">
                {([1, 2, 3, 4] as const).map((s) => (
                  <button
                    key={s}
                    aria-pressed={scaleSelection === s}
                  disabled={processing}
                    onClick={() => {
                      setError("");
                      setScaleSelection(s);
                      setResult(null);
                      setResultDataUrl("");
                      setDisplayMode("original");
                    }}
                    className={`text-[0.85rem] font-bold py-1.5 rounded border transition-all ${scaleSelection === s
                        ? "bg-[var(--accent)]/15 border-[var(--accent)]/40 text-[var(--accent)] shadow-sm"
                        : "bg-transparent border-[var(--border-subtle)] text-[var(--text-tertiary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      }`}
                  >
                    {s}x
                  </button>
                ))}
                <button
                  aria-pressed={scaleSelection === "4k"}
                disabled={processing}
                  onClick={() => {
                    setError("");
                    setScaleSelection("4k");
                    setResult(null);
                    setResultDataUrl("");
                    setDisplayMode("original");
                  }}
                  className={`text-[0.85rem] font-bold py-1.5 rounded border transition-all relative ${scaleSelection === "4k"
                      ? "bg-[var(--accent)]/20 border-[var(--accent)] text-[var(--accent)] font-black shadow-sm"
                      : "bg-[var(--hover)] border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]/50 hover:text-[var(--accent)]"
                    }`}
                  title="Set the long edge to 3840 px"
                >
                  4K
                </button>
              </div>

              <div className="text-[0.8rem] bg-[var(--bg-sunken)] border border-[var(--border-subtle)] rounded p-2 text-[var(--text-tertiary)] space-y-1">
                <div className="flex justify-between">
                  <span>Output size:</span>
                  <strong className="text-[var(--text-primary)]">{targetWidth} &times; {targetHeight} px</strong>
                </div>
                <div className="flex justify-between">
                  <span>Pixel count:</span>
                  <span className="text-[var(--accent)] font-medium">
                    {targetMP} MP ({is4KTarget ? `${Number(effectiveScale.toFixed(2))}× scale` : `${Math.round(effectiveScale * effectiveScale)}× pixels`})
                  </span>
                </div>
              </div>
            </div>

            <p role="status" className={warning ? "text-sm text-[var(--warning)]" : "text-sm text-[var(--text-secondary)]"}>
              {warning ?? (is4KTarget
                ? "4K keeps your aspect ratio. Only 16:9 landscape photos become 3840 × 2160."
                : "Use 1× for sharpening without changing dimensions.")}
            </p>

            {/* Non-AI Enhancement / Smart Sharpen */}
            <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg p-3.5">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <div className="text-xs font-medium text-[var(--text-tertiary)]">
                    Non-AI Detail Enhancer
                  </div>
                  <div className="text-[0.75rem] text-[var(--text-tertiary)]">Unsharp mask filter for edge clarity</div>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-1 mt-2">
                {(
                  [
                    { key: "off", label: "Off" },
                    { key: "subtle", label: "Subtle" },
                    { key: "crisp", label: "Crisp" },
                    { key: "ultra", label: "Ultra" },
                  ] as const
                ).map(({ key, label }) => (
                  <button
                    key={key}
                    aria-pressed={sharpenLevel === key}
                  disabled={processing}
                    onClick={() => {
                      setError("");
                      setSharpenLevel(key);
                      setResult(null);
                      setResultDataUrl("");
                      setDisplayMode("original");
                    }}
                    className={`text-[0.8rem] font-semibold py-1 rounded border transition-all ${sharpenLevel === key
                        ? "bg-[var(--accent)]/15 border-[var(--accent)]/40 text-[var(--accent)]"
                        : "bg-transparent border-[var(--border-subtle)] text-[var(--text-tertiary)] hover:border-[var(--border)] hover:text-[var(--text-primary)]"
                      }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <p className="text-[0.75rem] text-[var(--text-tertiary)] mt-2 leading-relaxed">
                {sharpenLevel === "off" && "No sharpening. Use this to compare edge contrast."}
                {sharpenLevel === "subtle" && "Light sharpening for portraits and grainy photos."}
                {sharpenLevel === "crisp" && "Balanced clarity. Recommended for most web photos and graphics."}
                {sharpenLevel === "ultra" && "Maximum contrast enhancement for soft text, logos, and screenshots."}
              </p>
            </div>

            {/* Action Button */}
            <button
              onClick={handleUpscale}
              disabled={processing || !!warning}
              className="w-full bg-[var(--primary)] text-[var(--primary-fg)] border-none py-3 rounded-lg font-extrabold text-sm cursor-pointer transition-all hover:brightness-110 active:brightness-125 shadow-[var(--shadow-sm)] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {processing ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Processing...
                </span>
              ) : scaleSelection === 1 ? (
                "Enhance at original size"
              ) : is4KTarget ? (
                "Upscale to 4K"
              ) : (
                "Upscale Image"
              )}
            </button>

            {/* Export & Result Actions */}
            {result && (
              <>
                <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg p-2.5">
                  <div className="text-xs font-medium text-[var(--text-tertiary)] mb-1.5">View Mode</div>
                  <div className="flex gap-1">
                    {(["original", "compare", "upscaled"] as const).map((m) => (
                      <button
                        key={m}
                        onClick={() => setDisplayMode(m)}
                        className={`flex-1 text-[0.8rem] font-bold px-1 py-1.5 rounded border transition-all ${displayMode === m
                            ? "bg-[var(--accent)]/15 border-[var(--accent)]/30 text-[var(--accent)]"
                            : "bg-transparent border-[var(--border-subtle)] text-[var(--text-tertiary)] hover:border-[var(--border)]"
                          }`}
                      >
                        {m === "compare" ? "Compare" : m === "upscaled" ? "Result" : "Original"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg p-3.5">
                  <div className="text-xs font-medium text-[var(--text-tertiary)] mb-2">Export Format</div>
                  <div className="flex gap-1.5 mb-2.5">
                    {(["png", "jpeg", "webp"] as const).map((f) => (
                      <button
                        key={f}
                        onClick={() => setExpFormat(f)}
                        className={`flex-1 text-[0.8rem] font-bold px-1 py-1.5 rounded border transition-all ${expFormat === f
                            ? "bg-[var(--accent)]/15 border-[var(--accent)]/30 text-[var(--accent)]"
                            : "bg-transparent border-[var(--border-subtle)] text-[var(--text-tertiary)] hover:border-[var(--border)]"
                          }`}
                      >
                        {f.toUpperCase()}
                      </button>
                    ))}
                  </div>

                  {expFormat !== "png" && (
                    <div className="mb-3">
                      <div className="flex items-center justify-between text-[0.8rem] text-[var(--text-tertiary)] mb-1">
                        <span>Quality</span>
                        <span className="font-semibold text-[var(--text-primary)]">{expQuality}%</span>
                      </div>
                      <input
                        type="range"
                        min={20}
                        max={100}
                        value={expQuality}
                        onChange={(e) => setExpQuality(Number(e.target.value))}
                        className="w-full accent-[var(--accent)]"
                      />
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-2 mt-2">
                    <button
                      onClick={handleExport}
                      className="flex-1 bg-[var(--primary)] text-[var(--primary-fg)] border-none py-2.5 rounded-lg font-extrabold text-sm cursor-pointer transition-all hover:brightness-110 active:brightness-125 shadow-[var(--shadow-sm)] flex items-center justify-center gap-1.5"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download {is4KTarget ? "4K" : `${result.scale}x`}
                    </button>
                    <button
                      onClick={handleCopy}
                      className="bg-[var(--hover)] border border-[var(--border)] hover:border-[var(--border-strong)] text-[var(--text-primary)] px-3 py-2.5 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-1.5"
                      title="Copy PNG image to clipboard"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                      </svg>
                      {copied ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>
              </>
            )}

            <button
              onClick={reset}
              disabled={processing}
              className="w-full bg-transparent border border-[var(--border-subtle)] text-[var(--text-tertiary)] py-2 rounded-lg text-xs font-semibold cursor-pointer hover:text-[var(--danger)] hover:border-[var(--danger)]/20 transition-all"
            >
              Upload New Image
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
