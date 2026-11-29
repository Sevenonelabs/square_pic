"use client";

import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { isImageFile } from "@/lib/image-input";
import { useImageLoader } from "@/lib/use-image-loader";
import { downloadBlob } from "@/lib/image-export";
import { trackToolEvent } from "@/lib/analytics";
import {
  WALLPAPER_PRESETS,
  renderWallpaperCanvas,
  type WallpaperPreset,
  type WallpaperFitMode,
  type WallpaperRenderOptions,
} from "@/lib/wallpaper-utils";

type MockupType = "none" | "windows" | "macos" | "mobile";

export function WallpaperTool() {
  const { loadImage, clearImage } = useImageLoader();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);

  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState(0);

  // Wallpaper settings
  const [selectedPreset, setSelectedPreset] = useState<WallpaperPreset>(WALLPAPER_PRESETS[0]); // 4K UHD
  const [customWidth, setCustomWidth] = useState<number>(3840);
  const [customHeight, setCustomHeight] = useState<number>(2160);
  const [isCustom, setIsCustom] = useState<boolean>(false);

  const [fitMode, setFitMode] = useState<WallpaperFitMode>("blur");
  const [blurRadius, setBlurRadius] = useState<number>(28);
  const [blurDarken, setBlurDarken] = useState<number>(20);
  const [solidColor, setSolidColor] = useState<string>("#050508");
  const [panX, setPanX] = useState<number>(50);
  const [panY, setPanY] = useState<number>(50);

  // Preview overlay mockup
  const [mockup, setMockup] = useState<MockupType>("windows");

  // Export
  const [exportFormat, setExportFormat] = useState<"png" | "jpeg" | "webp">("png");
  const [exportQuality, setExportQuality] = useState<number>(95);
  const [rendering, setRendering] = useState(false);
  const [error, setError] = useState("");

  const handleFileUpload = useCallback(
    (file: File) => {
      if (!isImageFile(file)) {
        setError("Please choose a valid image file (JPG, PNG, or WebP).");
        return;
      }
      setError("");
      setFileName(file.name);
      setFileSize(file.size);

      loadImage(
        file,
        (img) => {
          setImage(img);
          trackToolEvent("upload_accepted", "wallpaper-resizer", file.type);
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
    setFileName("");
    setFileSize(0);
    setError("");
  }, [clearImage]);

  // Demo sample
  const handleSample = useCallback(async () => {
    setError("");
    const canvas = document.createElement("canvas");
    canvas.width = 1920;
    canvas.height = 1080;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Atmospheric neon cyberpunk / landscape artwork
    const grad = ctx.createLinearGradient(0, 0, 1920, 1080);
    grad.addColorStop(0, "#09090b");
    grad.addColorStop(0.4, "#1e1b4b");
    grad.addColorStop(0.7, "#4338ca");
    grad.addColorStop(1, "#f43f5e");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1920, 1080);

    // Sun / Moon orb
    const sunGrad = ctx.createRadialGradient(960, 420, 20, 960, 420, 280);
    sunGrad.addColorStop(0, "#fbbf24");
    sunGrad.addColorStop(0.5, "#f43f5e");
    sunGrad.addColorStop(1, "rgba(244, 63, 94, 0)");
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(960, 420, 280, 0, Math.PI * 2);
    ctx.fill();

    // Geometric grid floor
    ctx.strokeStyle = "rgba(168, 85, 247, 0.4)";
    ctx.lineWidth = 2;
    for (let x = 0; x <= 1920; x += 120) {
      ctx.beginPath();
      ctx.moveTo(960, 680);
      ctx.lineTo(x, 1080);
      ctx.stroke();
    }
    for (let y = 700; y <= 1080; y += 35) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1920, y);
      ctx.stroke();
    }

    ctx.font = "bold 48px sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText("Neon Horizon 4K Art", 960, 360);

    canvas.toBlob((blob) => {
      if (!blob) return;
      const file = new File([blob], "sample-wallpaper.jpg", { type: "image/jpeg" });
      handleFileUpload(file);
    }, "image/jpeg");
  }, [handleFileUpload]);

  const targetWidth = isCustom ? customWidth : selectedPreset.width;
  const targetHeight = isCustom ? customHeight : selectedPreset.height;

  // Render options object
  const renderOptions: WallpaperRenderOptions = useMemo(
    () => ({
      width: targetWidth,
      height: targetHeight,
      fitMode,
      blurRadius,
      blurDarken,
      solidColor,
      panX,
      panY,
    }),
    [targetWidth, targetHeight, fitMode, blurRadius, blurDarken, solidColor, panX, panY]
  );

  // Update preview canvas whenever image or options change
  useEffect(() => {
    if (!image || !previewCanvasRef.current) return;

    // Use smaller preview dimensions for 60fps buttery responsiveness
    const maxPreviewDim = 1200;
    const aspect = targetWidth / targetHeight;
    let pw = maxPreviewDim;
    let ph = Math.round(maxPreviewDim / aspect);
    if (aspect < 1) {
      ph = maxPreviewDim;
      pw = Math.round(maxPreviewDim * aspect);
    }

    const previewOpts: WallpaperRenderOptions = {
      ...renderOptions,
      width: pw,
      height: ph,
      blurRadius: Math.round(blurRadius * (pw / targetWidth)),
    };

    const rendered = renderWallpaperCanvas(image, previewOpts);
    const canvas = previewCanvasRef.current;
    canvas.width = pw;
    canvas.height = ph;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, pw, ph);
      ctx.drawImage(rendered, 0, 0);
    }
  }, [image, renderOptions, targetWidth, targetHeight, blurRadius]);

  // Image stats
  const origW = image?.naturalWidth || image?.width || 0;
  const origH = image?.naturalHeight || image?.height || 0;
  const isUpscaling = origW < targetWidth || origH < targetHeight;

  // Download high-resolution wallpaper
  const handleDownload = async () => {
    if (!image) return;
    setRendering(true);
    setError("");

    try {
      // High-res full 4K render
      const fullCanvas = renderWallpaperCanvas(image, renderOptions);
      const mime =
        exportFormat === "png"
          ? "image/png"
          : exportFormat === "webp"
          ? "image/webp"
          : "image/jpeg";
      const quality = exportFormat === "png" ? undefined : exportQuality / 100;

      const blob = await new Promise<Blob>((resolve, reject) => {
        fullCanvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error("Wallpaper export failed."))),
          mime,
          quality
        );
      });

      const baseName = fileName ? fileName.replace(/\.[^/.]+$/, "") : "wallpaper";
      const ext = exportFormat === "jpeg" ? "jpg" : exportFormat;
      const outName = `${baseName}-${targetWidth}x${targetHeight}.${ext}`;

      downloadBlob(blob, outName);
      trackToolEvent("download", "wallpaper-resizer" as any, exportFormat);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Export failed.");
    } finally {
      setRendering(false);
    }
  };

  return (
    <div className="w-full max-w-[1280px] mx-auto px-3 sm:px-4 md:px-5 py-4 sm:py-6">
      {/* Hero Header */}
      <div className="text-center mb-3 sm:mb-4 shrink-0">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[var(--accent)]/10 border border-[var(--accent)]/20 text-[var(--accent)] text-[0.7rem] sm:text-xs font-bold uppercase tracking-wider mb-1.5">
          Free 4K / Ultrawide Wallpaper Creator • Zero Quality Loss
        </div>
        <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-[#e6edf5] tracking-tight leading-snug">
          4K Wallpaper Resizer & Cropper
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-[#8d9aaa] max-w-xl mx-auto line-clamp-2 sm:line-clamp-none">
          Resize, crop, and fit photos for 4K UHD, 21:9 Ultrawide, 2K, and mobile wallpapers. Choose fill crop or signature blurred ambient background fill.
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
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
              </svg>
            </div>

            <p className="text-xs sm:text-sm font-bold text-[#e6edf5] mb-0">
              Drop image or <span className="text-[var(--accent)] underline">browse</span>
            </p>
            <p className="text-[0.7rem] text-[#8d9aaa] mb-0 max-w-[300px]">
              Resize to 4K / Ultrawide • 100% Private
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3.5 py-1.5 rounded-lg bg-[var(--accent)] text-black font-bold text-xs hover:opacity-90 transition-opacity"
            >
              Select Wallpaper Image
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
        /* Workspace */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-2 pb-12">
          {/* Left Column: Live Canvas Preview & Screen Mockups - STICKY */}
          <div className="lg:col-span-7 lg:sticky lg:top-[calc(var(--site-header)+12px)] self-start flex flex-col gap-4">
            <div className="flex items-center justify-between border border-white/10 bg-[#0c0d12] rounded-xl px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-400" />
                <span className="text-xs font-semibold text-[#c4cfdb] truncate max-w-[180px] sm:max-w-xs">
                  {fileName}
                </span>
                <span className="text-xs text-[#8d9aaa]">
                  ({origW} × {origH} px) → ({targetWidth} × {targetHeight} px)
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

            {/* Canvas Monitor Mockup */}
            <div className="border border-white/10 bg-[#07080b] rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center min-h-[380px] relative overflow-hidden">
              {/* Screen Mockup Toggle */}
              <div className="absolute top-4 left-4 z-20 flex items-center rounded-lg border border-white/10 bg-black/70 backdrop-blur-md p-1 gap-1">
                <span className="text-[0.68rem] text-[#8d9aaa] px-2 font-medium">Overlay:</span>
                {(["none", "windows", "macos", "mobile"] as MockupType[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMockup(m)}
                    className={`px-2.5 py-1 rounded text-xs font-semibold capitalize transition-colors ${
                      mockup === m
                        ? "bg-[var(--accent)] text-black"
                        : "text-[#8d9aaa] hover:text-white"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              {/* Monitor Frame */}
              <div className="w-full flex flex-col items-center justify-center pt-8 pb-2">
                <div className="relative max-w-full rounded-xl overflow-hidden shadow-2xl border-4 border-[#1c1e24] bg-black">
                  <canvas
                    ref={previewCanvasRef}
                    className="max-h-[320px] md:max-h-[380px] w-auto max-w-full object-contain block"
                  />

                  {/* Windows 11 Taskbar Mockup Overlay */}
                  {mockup === "windows" && (
                    <div className="absolute bottom-0 inset-x-0 h-8 bg-black/60 backdrop-blur-md border-t border-white/10 flex items-center justify-between px-3 pointer-events-none">
                      <div className="flex items-center gap-2">
                        <span className="text-[0.65rem] text-[#8d9aaa]">22°C Clear</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="size-4 rounded bg-[#00a4ef]/80" />
                        <div className="size-3.5 rounded bg-white/20" />
                        <div className="size-3.5 rounded bg-white/20" />
                        <div className="size-3.5 rounded bg-white/20" />
                        <div className="size-3.5 rounded bg-white/20" />
                      </div>
                      <div className="text-[0.65rem] text-right text-[#c4cfdb]">
                        <div>12:00 PM</div>
                      </div>
                    </div>
                  )}

                  {/* macOS Dock & Menu Bar Mockup Overlay */}
                  {mockup === "macos" && (
                    <>
                      {/* Top Menu Bar */}
                      <div className="absolute top-0 inset-x-0 h-5 bg-black/50 backdrop-blur-md flex items-center justify-between px-3 text-[0.65rem] text-[#e6edf5] pointer-events-none">
                        <div className="flex items-center gap-2.5 font-medium">
                          <span></span>
                          <span>Finder</span>
                          <span>File</span>
                          <span>Edit</span>
                          <span>View</span>
                        </div>
                        <div className="flex items-center gap-2 text-[#abb8c7]">
                          <span>100%</span>
                          <span>Thu 12:00 PM</span>
                        </div>
                      </div>

                      {/* Floating Glass Bottom Dock */}
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 h-8 px-2.5 rounded-xl bg-white/15 backdrop-blur-lg border border-white/20 flex items-center gap-1.5 pointer-events-none shadow-xl">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                          <div
                            key={i}
                            className="size-5 rounded-lg bg-white/30 border border-white/30"
                          />
                        ))}
                      </div>
                    </>
                  )}

                  {/* Mobile Lock Screen Overlay */}
                  {mockup === "mobile" && (
                    <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none">
                      <div className="text-center pt-2">
                        <div className="text-[0.68rem] text-white/80 font-medium">Thursday, October 12</div>
                        <div className="text-3xl font-light text-white tracking-tight">12:00</div>
                      </div>
                      <div className="flex justify-between items-center px-4 pb-1">
                        <div className="size-7 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-xs text-white">
                          🔦
                        </div>
                        <div className="h-1 w-24 bg-white/60 rounded-full" />
                        <div className="size-7 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-xs text-white">
                          📷
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Monitor Stand Foot */}
                <div className="w-16 h-4 bg-[#181a20] rounded-b-md shadow-md mt-0" />
                <div className="w-32 h-1.5 bg-[#20222a] rounded-full shadow-lg" />
              </div>
            </div>

            {/* Warning if original image is smaller than target */}
            {isUpscaling && (
              <div className="flex items-start gap-3 p-4 rounded-xl border border-amber-500/20 bg-amber-500/10 text-xs text-[#c4cfdb]">
                <span className="text-base text-amber-400">💡</span>
                <div>
                  <strong className="text-amber-300">Resolution Note:</strong> Your original image ({origW} × {origH}) is smaller than the target {targetWidth} × {targetHeight} wallpaper.
                  {" "}
                  <Link href="/upscaler" className="text-[var(--accent)] font-bold hover:underline">
                    Use our 4K Image Upscaler
                  </Link>{" "}
                  first if you want to eliminate scaling softness.
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Preset Selection & Customization Controls */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* 1. Wallpaper Presets */}
            <div className="border border-white/10 bg-[#0c0d12] rounded-2xl p-5">
              <h2 className="text-base font-extrabold text-[#e6edf5] mb-3 flex items-center justify-between">
                <span>1. Resolution Preset</span>
                <span className="text-xs text-[#8d9aaa] font-normal">
                  {targetWidth} × {targetHeight} px
                </span>
              </h2>

              <div className="grid grid-cols-2 gap-2 mb-3">
                {WALLPAPER_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setSelectedPreset(preset);
                      setIsCustom(false);
                    }}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      !isCustom && selectedPreset.id === preset.id
                        ? "border-[var(--accent)] bg-[var(--accent)]/10 text-white"
                        : "border-white/5 bg-white/[0.02] text-[#abb8c7] hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="text-xs font-bold text-[#e6edf5]">{preset.name}</div>
                    <div className="text-[0.68rem] text-[#8d9aaa] mt-0.5">{preset.aspectRatio} • {preset.description}</div>
                  </button>
                ))}
              </div>

              {/* Custom Resolution Toggle */}
              <div className="pt-2 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => setIsCustom(!isCustom)}
                  className={`text-xs font-bold flex items-center gap-1.5 transition-colors ${
                    isCustom ? "text-[var(--accent)]" : "text-[#8d9aaa] hover:text-[#e6edf5]"
                  }`}
                >
                  <span>{isCustom ? "✓ Custom Dimensions Active" : "+ Custom Width & Height"}</span>
                </button>

                {isCustom && (
                  <div className="grid grid-cols-2 gap-3 mt-3">
                    <div>
                      <label className="text-[0.7rem] text-[#8d9aaa] block mb-1">Width (px)</label>
                      <input
                        type="number"
                        min={100}
                        max={8192}
                        value={customWidth}
                        onChange={(e) => setCustomWidth(Number(e.target.value))}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-[#e6edf5] focus:outline-none focus:border-[var(--accent)]"
                      />
                    </div>
                    <div>
                      <label className="text-[0.7rem] text-[#8d9aaa] block mb-1">Height (px)</label>
                      <input
                        type="number"
                        min={100}
                        max={8192}
                        value={customHeight}
                        onChange={(e) => setCustomHeight(Number(e.target.value))}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-[#e6edf5] focus:outline-none focus:border-[var(--accent)]"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 2. Fit & Background Fill Strategy */}
            <div className="border border-white/10 bg-[#0c0d12] rounded-2xl p-5">
              <h2 className="text-base font-extrabold text-[#e6edf5] mb-3">
                2. Framing & Background Fill
              </h2>

              <div className="grid grid-cols-2 gap-2 mb-4">
                {[
                  { id: "blur", title: "Blur Fill", desc: "No crop + ambient blur" },
                  { id: "crop", title: "Fill & Crop", desc: "Full screen crop" },
                  { id: "solid", title: "Solid Color", desc: "Dark ambient border" },
                  { id: "stretch", title: "Stretch", desc: "Scale to exact size" },
                ].map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setFitMode(mode.id as WallpaperFitMode)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      fitMode === mode.id
                        ? "border-[var(--accent)] bg-[var(--accent)]/10 text-white"
                        : "border-white/5 bg-white/[0.02] text-[#abb8c7] hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="text-xs font-bold text-[#e6edf5]">{mode.title}</div>
                    <div className="text-[0.68rem] text-[#8d9aaa] mt-0.5">{mode.desc}</div>
                  </button>
                ))}
              </div>

              {/* Mode Specific Controls */}
              {fitMode === "blur" && (
                <div className="space-y-3 pt-2 border-t border-white/5">
                  <div>
                    <div className="flex justify-between text-xs text-[#8d9aaa] mb-1">
                      <span>Blur Radius</span>
                      <strong className="text-white">{blurRadius}px</strong>
                    </div>
                    <input
                      type="range"
                      min={8}
                      max={60}
                      value={blurRadius}
                      onChange={(e) => setBlurRadius(Number(e.target.value))}
                      className="w-full accent-[var(--accent)]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-[#8d9aaa] mb-1">
                      <span>Desktop Icon Legibility (Darken)</span>
                      <strong className="text-white">{blurDarken}%</strong>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={60}
                      value={blurDarken}
                      onChange={(e) => setBlurDarken(Number(e.target.value))}
                      className="w-full accent-[var(--accent)]"
                    />
                  </div>
                </div>
              )}

              {fitMode === "crop" && (
                <div className="space-y-3 pt-2 border-t border-white/5">
                  <div>
                    <div className="flex justify-between text-xs text-[#8d9aaa] mb-1">
                      <span>Pan Position (Horizontal)</span>
                      <strong className="text-white">{panX}%</strong>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={panX}
                      onChange={(e) => setPanX(Number(e.target.value))}
                      className="w-full accent-[var(--accent)]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-[#8d9aaa] mb-1">
                      <span>Pan Position (Vertical)</span>
                      <strong className="text-white">{panY}%</strong>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={panY}
                      onChange={(e) => setPanY(Number(e.target.value))}
                      className="w-full accent-[var(--accent)]"
                    />
                  </div>
                </div>
              )}

              {fitMode === "solid" && (
                <div className="pt-2 border-t border-white/5">
                  <label className="text-xs text-[#8d9aaa] block mb-2">Border Color</label>
                  <div className="flex items-center gap-2">
                    {["#000000", "#050508", "#0f172a", "#1e293b"].map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setSolidColor(c)}
                        className={`size-7 rounded-lg border transition-transform ${
                          solidColor === c ? "scale-110 border-[var(--accent)]" : "border-white/20"
                        }`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                    <input
                      type="color"
                      value={solidColor}
                      onChange={(e) => setSolidColor(e.target.value)}
                      className="size-7 rounded cursor-pointer bg-transparent border-0"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* 3. Export Settings & Download */}
            <div className="border border-white/10 bg-[#0c0d12] rounded-2xl p-5">
              <h2 className="text-base font-extrabold text-[#e6edf5] mb-3">
                3. Export Wallpaper
              </h2>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div>
                  <label className="text-xs text-[#8d9aaa] mb-1 block">Format</label>
                  <select
                    value={exportFormat}
                    onChange={(e) => setExportFormat(e.target.value as "png" | "jpeg" | "webp")}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-[#e6edf5] focus:outline-none focus:border-[var(--accent)]"
                  >
                    <option value="png" className="bg-[#121318]">PNG (Lossless - Best for OLED)</option>
                    <option value="jpeg" className="bg-[#121318]">JPG (High Quality 95%)</option>
                    <option value="webp" className="bg-[#121318]">WebP (Compact size)</option>
                  </select>
                </div>

                {exportFormat !== "png" && (
                  <div>
                    <label className="text-xs text-[#8d9aaa] mb-1 block">Quality: {exportQuality}%</label>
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
                disabled={rendering}
                className="w-full py-3.5 px-4 rounded-xl bg-[var(--accent)] text-black font-extrabold text-base hover:opacity-90 disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-lg shadow-[var(--accent)]/10"
              >
                {rendering ? (
                  <>
                    <span className="size-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    Rendering {targetWidth} × {targetHeight} Wallpaper...
                  </>
                ) : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    Download {targetWidth} × {targetHeight} Wallpaper
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
