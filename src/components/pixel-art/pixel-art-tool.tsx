"use client";

import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { isImageFile } from "@/lib/image-input";
import { useImageLoader } from "@/lib/use-image-loader";
import { downloadBlob } from "@/lib/image-export";
import { trackToolEvent } from "@/lib/analytics";
import {
  PIXEL_SCALE_PRESETS,
  renderPixelArtCanvas,
  renderBicubicCanvas,
  createSamplePixelArtSprite,
  type PixelArtOptions,
} from "@/lib/pixel-art-utils";

export function PixelArtTool() {
  const { loadImage, clearImage } = useImageLoader();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState(0);

  // Settings
  const [scale, setScale] = useState<number>(8);
  const [showGrid, setShowGrid] = useState<boolean>(false);
  const [gridOpacity, setGridOpacity] = useState<number>(0.25);
  const [background, setBackground] = useState<PixelArtOptions["background"]>("transparent");

  // Comparison mode: "split" (slider) or "single"
  const [compareMode, setCompareMode] = useState<"single" | "split">("split");
  const [splitPos, setSplitPos] = useState<number>(50); // percentage 0-100
  const isDraggingSplit = useRef(false);

  // Export
  const [exportFormat, setExportFormat] = useState<"png" | "webp">("png");
  const [rendering, setRendering] = useState(false);
  const [error, setError] = useState("");

  // Canvas refs
  const sharpCanvasRef = useRef<HTMLCanvasElement>(null);
  const blurCanvasRef = useRef<HTMLCanvasElement>(null);

  const handleFileUpload = useCallback(
    (file: File) => {
      if (!isImageFile(file)) {
        setError("Please choose a valid image file (PNG, JPG, or WebP).");
        return;
      }
      setError("");
      setFileName(file.name);
      setFileSize(file.size);

      loadImage(
        file,
        (img) => {
          setImage(img);
          trackToolEvent("upload_accepted", "pixel-art-upscaler", file.type);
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
  const handleSample = useCallback(() => {
    setError("");
    const sample = createSamplePixelArtSprite();
    const dataUrl = sample.toDataURL("image/png");
    const img = new Image();
    img.onload = () => {
      setImage(img);
      setFileName("retro-potion-32x32.png");
      setFileSize(1024);
      trackToolEvent("upload_accepted", "pixel-art-upscaler", "image/png", {
        mode: "transparent",
        source: "sample",
      });
    };
    img.src = dataUrl;
  }, []);

  // Update canvases whenever image, scale, grid, or background changes
  useEffect(() => {
    if (!image) return;

    // Render nearest-neighbor sharp canvas
    const sharp = renderPixelArtCanvas(image, {
      scale,
      showGrid,
      gridOpacity,
      background,
    });

    if (sharpCanvasRef.current) {
      const c = sharpCanvasRef.current;
      c.width = sharp.width;
      c.height = sharp.height;
      const ctx = c.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, c.width, c.height);
        ctx.drawImage(sharp, 0, 0);
      }
    }

    // Render bicubic comparison canvas
    if (compareMode === "split") {
      const blur = renderBicubicCanvas(image, scale, background);
      if (blurCanvasRef.current) {
        const c = blurCanvasRef.current;
        c.width = blur.width;
        c.height = blur.height;
        const ctx = c.getContext("2d");
        if (ctx) {
          ctx.clearRect(0, 0, c.width, c.height);
          ctx.drawImage(blur, 0, 0);
        }
      }
    }
  }, [image, scale, showGrid, gridOpacity, background, compareMode]);

  // Handle split slider interaction
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingSplit.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingSplit.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.clientX;
    const offsetX = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const pct = Math.round((offsetX / rect.width) * 100);
    setSplitPos(pct);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDraggingSplit.current = false;
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  // Dimensions
  const targetWidth = image ? Math.round(image.naturalWidth * scale) : 0;
  const targetHeight = image ? Math.round(image.naturalHeight * scale) : 0;

  // Download export
  const handleDownload = useCallback(async () => {
    if (!image) return;
    setRendering(true);
    setError("");

    try {
      const exportCanvas = renderPixelArtCanvas(image, {
        scale,
        showGrid,
        gridOpacity,
        background,
      });

      const mimeType = exportFormat === "webp" ? "image/webp" : "image/png";
      const blob = await new Promise<Blob | null>((resolve) =>
        exportCanvas.toBlob(resolve, mimeType, 1.0)
      );

      if (!blob) throw new Error("Canvas export failed");

      const baseName = fileName.replace(/\.[^/.]+$/, "") || "pixel-art";
      const downloadName = `${baseName}-${scale}x-upscaled.${exportFormat}`;

      downloadBlob(blob, downloadName);
      trackToolEvent("download", "pixel-art-upscaler", exportFormat);
    } catch {
      setError("Failed to export upscaled sprite. Try a smaller scale factor.");
    } finally {
      setRendering(false);
    }
  }, [image, scale, showGrid, gridOpacity, background, exportFormat, fileName]);

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-8">
      {/* Tool Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/20 mb-3">
          <span>👾</span> Nearest-Neighbor Scaling
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#e6edf5] tracking-tight">
          Pixel Art & Sprite Upscaler
        </h1>
        <p className="mt-2 text-sm md:text-base text-[#8d9aaa] max-w-2xl mx-auto">
          Enlarge retro game sprites, Minecraft textures, and 8-bit/16-bit pixel art without blur.
          Pure nearest-neighbor integer scaling produces razor-sharp edges every time.
        </p>
      </div>

      {/* Main Workspace */}
      {!image ? (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          className="border-2 border-dashed border-white/15 rounded-2xl p-10 md:p-16 text-center bg-white/[0.015] hover:border-[var(--accent)]/50 transition-all max-w-2xl mx-auto"
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
            accept="image/png,image/jpeg,image/webp,image/gif"
            className="hidden"
          />

          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-3xl">
            👾
          </div>

          <h3 className="text-lg font-bold text-[#e6edf5] mb-1">
            Drag & drop your pixel art or sprite
          </h3>
          <p className="text-xs text-[#8d9aaa] mb-5">
            Supports PNG, WebP, JPG & GIF • 100% client-side privacy
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-bold text-sm bg-[var(--accent)] text-black hover:opacity-90 transition-opacity"
            >
              Choose Image File
            </button>
            <button
              onClick={handleSample}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl font-semibold text-sm bg-white/5 text-[#c4cfdb] hover:bg-white/10 border border-white/10 transition-colors"
            >
              Try With Sample Sprite
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-5 bg-white/[0.025] border border-white/10 rounded-2xl p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <h3 className="text-sm font-bold text-[#e6edf5] truncate max-w-[200px]">
                  {fileName}
                </h3>
                <span className="text-xs text-[#8d9aaa]">
                  {image.naturalWidth} × {image.naturalHeight} px original
                </span>
              </div>
              <button
                onClick={handleClear}
                className="text-xs font-semibold text-[#8d9aaa] hover:text-[#e6edf5] px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 transition-colors"
              >
                Change Image
              </button>
            </div>

            {/* Presets */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#8d9aaa] block mb-2.5">
                Magnification Presets
              </label>
              <div className="grid grid-cols-4 gap-2">
                {PIXEL_SCALE_PRESETS.map((p) => {
                  const isActive = scale === p.scale;
                  return (
                    <button
                      key={p.scale}
                      onClick={() => setScale(p.scale)}
                      className={`py-2 px-3 rounded-xl text-center border font-bold text-sm transition-all ${
                        isActive
                          ? "bg-[var(--accent)] text-black border-[var(--accent)] shadow-sm"
                          : "bg-white/5 text-[#c4cfdb] border-white/10 hover:border-white/20"
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Scale Slider */}
            <div>
              <div className="flex justify-between items-center mb-1 text-xs">
                <span className="font-bold text-[#c4cfdb]">Scale Factor</span>
                <span className="font-bold text-[var(--accent)]">{scale}x</span>
              </div>
              <input
                type="range"
                min="1"
                max="32"
                step="1"
                value={scale}
                onChange={(e) => setScale(parseInt(e.target.value, 10))}
                className="w-full accent-[var(--accent)] cursor-pointer"
              />
              <div className="flex justify-between text-[0.7rem] text-[#8d9aaa] mt-1">
                <span>1x (Original)</span>
                <span>8x</span>
                <span>16x</span>
                <span>32x (Giant)</span>
              </div>
            </div>

            {/* Output Dimension Badge */}
            <div className="bg-black/40 border border-white/5 rounded-xl p-3.5 flex items-center justify-between text-xs">
              <span className="text-[#8d9aaa]">Target Resolution:</span>
              <span className="font-bold text-[#e6edf5]">
                {targetWidth} × {targetHeight} px
              </span>
            </div>

            {/* Pixel Grid Toggle */}
            <div className="pt-2 border-t border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[#e6edf5] block">
                    Pixel Grid Overlay
                  </span>
                  <span className="text-[0.7rem] text-[#8d9aaa]">
                    Highlight individual pixel boundaries
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={showGrid}
                  onChange={(e) => setShowGrid(e.target.checked)}
                  className="w-4 h-4 accent-[var(--accent)] rounded cursor-pointer"
                />
              </div>

              {showGrid && (
                <div>
                  <div className="flex justify-between text-[0.7rem] text-[#8d9aaa] mb-1">
                    <span>Grid Line Opacity</span>
                    <span>{Math.round(gridOpacity * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.05"
                    max="0.8"
                    step="0.05"
                    value={gridOpacity}
                    onChange={(e) => setGridOpacity(parseFloat(e.target.value))}
                    className="w-full accent-[var(--accent)] cursor-pointer"
                  />
                </div>
              )}
            </div>

            {/* Background Canvas Mode */}
            <div className="pt-2 border-t border-white/10">
              <label className="text-xs font-bold uppercase tracking-wider text-[#8d9aaa] block mb-2">
                Canvas Background
              </label>
              <div className="grid grid-cols-3 gap-2 text-xs">
                {(
                  [
                    { key: "transparent", label: "Checkerboard" },
                    { key: "dark", label: "Dark (#0c1017)" },
                    { key: "light", label: "White (#ffffff)" },
                  ] as const
                ).map((b) => (
                  <button
                    key={b.key}
                    onClick={() => setBackground(b.key)}
                    className={`py-2 px-2.5 rounded-lg border font-semibold text-center transition-colors ${
                      background === b.key
                        ? "bg-white/15 text-white border-white/30"
                        : "bg-white/5 text-[#8d9aaa] border-white/5 hover:bg-white/10"
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Export & Download */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-semibold text-[#8d9aaa]">Export Format</span>
                <div className="flex gap-1.5">
                  {(["png", "webp"] as const).map((fmt) => (
                    <button
                      key={fmt}
                      onClick={() => setExportFormat(fmt)}
                      className={`px-2.5 py-1 rounded text-xs font-bold uppercase transition-colors ${
                        exportFormat === fmt
                          ? "bg-[var(--accent)] text-black"
                          : "bg-white/5 text-[#8d9aaa] hover:bg-white/10"
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs">
                  {error}
                </div>
              )}

              <button
                onClick={handleDownload}
                disabled={rendering}
                className="w-full py-3.5 px-4 rounded-xl font-black text-sm bg-[var(--accent)] text-black hover:opacity-95 transition-all shadow-lg shadow-[var(--accent)]/10 disabled:opacity-50"
              >
                {rendering ? "Upscaling..." : `Download Upscaled Sprite (${targetWidth}×${targetHeight})`}
              </button>
            </div>
          </div>

          {/* Interactive Preview Viewport */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#8d9aaa]">
                  Preview Comparison
                </span>
                <span className="text-[0.7rem] px-2 py-0.5 rounded-full bg-white/10 text-[#c4cfdb] font-semibold">
                  {scale}x Zoom
                </span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-lg border border-white/5 text-xs">
                <button
                  onClick={() => setCompareMode("split")}
                  className={`px-2.5 py-1 rounded font-semibold transition-colors ${
                    compareMode === "split"
                      ? "bg-white/10 text-[#e6edf5]"
                      : "text-[#8d9aaa] hover:text-[#e6edf5]"
                  }`}
                >
                  Split Slider
                </button>
                <button
                  onClick={() => setCompareMode("single")}
                  className={`px-2.5 py-1 rounded font-semibold transition-colors ${
                    compareMode === "single"
                      ? "bg-white/10 text-[#e6edf5]"
                      : "text-[#8d9aaa] hover:text-[#e6edf5]"
                  }`}
                >
                  Sharp Only
                </button>
              </div>
            </div>

            {/* Canvas Viewer Container */}
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              className={`relative overflow-hidden rounded-2xl border border-white/10 min-h-[420px] max-h-[640px] flex items-center justify-center select-none ${
                background === "transparent"
                  ? "bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] bg-[#0c1017]"
                  : background === "dark"
                  ? "bg-[#0c1017]"
                  : "bg-white"
              }`}
            >
              {/* Main Nearest-Neighbor Canvas */}
              <div className="max-w-full max-h-full p-4 flex items-center justify-center">
                <canvas
                  ref={sharpCanvasRef}
                  className="max-w-full max-h-[580px] object-contain shadow-2xl rounded"
                  style={{ imageRendering: "pixelated" }}
                />
              </div>

              {/* Blurry Bicubic Overlay in Split Mode */}
              {compareMode === "split" && (
                <>
                  <div
                    className="absolute inset-0 overflow-hidden flex items-center justify-center p-4 pointer-events-none"
                    style={{ clipPath: `inset(0 0 0 ${splitPos}%)` }}
                  >
                    <canvas
                      ref={blurCanvasRef}
                      className="max-w-full max-h-[580px] object-contain shadow-2xl rounded"
                    />
                  </div>

                  {/* Split Divider Handle */}
                  <div
                    className="absolute top-0 bottom-0 w-1 bg-[var(--accent)] cursor-ew-resize z-20 flex items-center justify-center shadow-lg pointer-events-auto"
                    style={{ left: `${splitPos}%` }}
                    onPointerDown={handlePointerDown}
                  >
                    <div className="w-8 h-8 rounded-full bg-[var(--accent)] text-black text-xs font-black flex items-center justify-center shadow-md">
                      ↔
                    </div>
                  </div>

                  {/* Side Badges */}
                  <div className="absolute top-4 left-4 z-10 pointer-events-none">
                    <span className="px-2.5 py-1 rounded-md text-[0.7rem] font-black uppercase tracking-wider bg-black/80 text-[var(--accent)] border border-[var(--accent)]/30 backdrop-blur-sm">
                      Nearest-Neighbor (Sharp)
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 z-10 pointer-events-none">
                    <span className="px-2.5 py-1 rounded-md text-[0.7rem] font-black uppercase tracking-wider bg-black/80 text-rose-400 border border-rose-500/30 backdrop-blur-sm">
                      Bicubic (Blurry)
                    </span>
                  </div>
                </>
              )}
            </div>

            <p className="text-[0.75rem] text-center text-[#8d9aaa]">
              {compareMode === "split"
                ? "Drag the center slider to inspect nearest-neighbor pixel preservation vs blurry bicubic scaling."
                : "Rendering at 100% nearest-neighbor pixel precision without bilinear filtering."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
