"use client";

import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { isImageFile } from "@/lib/image-input";
import { useImageLoader } from "@/lib/use-image-loader";
import { downloadBlob } from "@/lib/image-export";
import { trackToolEvent } from "@/lib/analytics";
import {
  vectorizeImage,
  createSampleVectorLogo,
  type VectorizerOptions,
  type VectorResult,
  DEFAULT_VECTOR_OPTIONS,
} from "@/lib/vectorizer-utils";

export function VectorizerTool() {
  const { loadImage, clearImage } = useImageLoader();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState(0);

  // Vectorizer options
  const [mode, setMode] = useState<"monochrome" | "color">("monochrome");
  const [threshold, setThreshold] = useState<number>(-1); // -1 = auto Otsu
  const [invert, setInvert] = useState<boolean>(false);
  const [turdsize, setTurdsize] = useState<number>(2);
  const [alphamax, setAlphamax] = useState<number>(1.0);
  const [optcurve, setOptcurve] = useState<boolean>(true);
  const [fillColor, setFillColor] = useState<string>("#000000");
  const [backgroundColor, setBackgroundColor] = useState<string>("");
  const [colorCount, setColorCount] = useState<number>(4);

  // Result state
  const [result, setResult] = useState<VectorResult | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [showCode, setShowCode] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  // Comparison slider
  const [compareMode, setCompareMode] = useState<"svg" | "split">("svg");
  const [splitPos, setSplitPos] = useState<number>(50);
  const isDraggingSplit = useRef(false);

  // Zoom level for SVG preview
  const [zoom, setZoom] = useState<number>(1);

  const handleFileUpload = useCallback(
    (file: File) => {
      if (!isImageFile(file)) {
        setError("Please choose a valid raster image (PNG, JPG, or WebP).");
        return;
      }
      setError("");
      setFileName(file.name);
      setFileSize(file.size);

      loadImage(
        file,
        (img) => {
          setImage(img);
          trackToolEvent("upload_accepted", "image-to-svg", file.type);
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
    setResult(null);
    setError("");
  }, [clearImage]);

  // Demo sample
  const handleSample = useCallback(() => {
    setError("");
    const sample = createSampleVectorLogo();
    const dataUrl = sample.toDataURL("image/png");
    const img = new Image();
    img.onload = () => {
      setImage(img);
      setFileName("geometric-mountain-logo.png");
      setFileSize(4096);
      trackToolEvent("upload_accepted", "image-to-svg", "image/png", {
        mode: "solid",
        source: "sample",
      });
    };
    img.src = dataUrl;
  }, []);

  // Run vectorization whenever settings change
  const runVectorization = useCallback(() => {
    if (!image) return;
    setIsProcessing(true);
    setError("");

    try {
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) throw new Error("Canvas context unavailable");

      ctx.drawImage(image, 0, 0);
      const res = vectorizeImage(canvas, {
        mode,
        threshold,
        invert,
        turdsize,
        alphamax,
        optcurve,
        fillColor,
        backgroundColor,
        colorCount,
      });

      setResult(res);
      trackToolEvent("processing_success", "image-to-svg");
    } catch {
      setError("Failed to vectorize image. Try adjusting the contrast threshold.");
    } finally {
      setIsProcessing(false);
    }
  }, [image, mode, threshold, invert, turdsize, alphamax, optcurve, fillColor, backgroundColor, colorCount]);

  useEffect(() => {
    runVectorization();
  }, [runVectorization]);

  // Split slider dragging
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

  // Download SVG
  const handleDownload = useCallback(() => {
    if (!result) return;
    const blob = new Blob([result.svgString], { type: "image/svg+xml;charset=utf-8" });
    const base = fileName.replace(/\.[^/.]+$/, "") || "vectorized";
    const downloadName = `${base}.svg`;
    downloadBlob(blob, downloadName);
    trackToolEvent("download", "image-to-svg", "svg");
  }, [result, fileName]);

  // Copy SVG Code
  const handleCopyCode = useCallback(() => {
    if (!result) return;
    navigator.clipboard.writeText(result.svgString).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [result]);

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-8">
      {/* Tool Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/20 mb-3">
          <span>⚡</span> Potrace Vector Engine
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#e6edf5] tracking-tight">
          SVG Vectorizer: Image to Vector
        </h1>
        <p className="mt-2 text-sm md:text-base text-[#8d9aaa] max-w-2xl mx-auto">
          Convert raster PNG, JPG, and WebP logos, icons, and illustrations into clean, infinitely scalable
          vector SVGs in your browser without uploading to the cloud.
        </p>
      </div>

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
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
          />

          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-3xl">
            📐
          </div>

          <h3 className="text-lg font-bold text-[#e6edf5] mb-1">
            Drag & drop an image to vectorize
          </h3>
          <p className="text-xs text-[#8d9aaa] mb-5">
            Logos, signatures, line art, icons & silhouettes • 100% private in-browser Potrace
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
              Try With Sample Logo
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
                  {image.naturalWidth} × {image.naturalHeight} px raster
                </span>
              </div>
              <button
                onClick={handleClear}
                className="text-xs font-semibold text-[#8d9aaa] hover:text-[#e6edf5] px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 transition-colors"
              >
                Change Image
              </button>
            </div>

            {/* Mode Toggle */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#8d9aaa] block mb-2">
                Tracing Mode
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setMode("monochrome")}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all ${
                    mode === "monochrome"
                      ? "bg-[var(--accent)] text-black border-[var(--accent)]"
                      : "bg-white/5 text-[#c4cfdb] border-white/10 hover:bg-white/10"
                  }`}
                >
                  Silhouette / B&W
                </button>
                <button
                  onClick={() => setMode("color")}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all ${
                    mode === "color"
                      ? "bg-[var(--accent)] text-black border-[var(--accent)]"
                      : "bg-white/5 text-[#c4cfdb] border-white/10 hover:bg-white/10"
                  }`}
                >
                  Posterized Color
                </button>
              </div>
            </div>

            {/* Mode-Specific Settings */}
            {mode === "monochrome" ? (
              <div className="space-y-4 pt-2 border-t border-white/10">
                <div>
                  <div className="flex justify-between items-center mb-1 text-xs">
                    <span className="font-bold text-[#c4cfdb]">Brightness Threshold</span>
                    <span className="font-bold text-[var(--accent)]">
                      {threshold === -1 ? "Auto (Otsu)" : threshold}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="255"
                    step="1"
                    value={threshold === -1 ? 128 : threshold}
                    onChange={(e) => setThreshold(parseInt(e.target.value, 10))}
                    className="w-full accent-[var(--accent)] cursor-pointer"
                  />
                  <div className="flex justify-between items-center text-[0.7rem] text-[#8d9aaa] mt-1">
                    <span>0 (Darker)</span>
                    <button
                      onClick={() => setThreshold(-1)}
                      className={`px-2 py-0.5 rounded text-[0.65rem] font-bold ${
                        threshold === -1
                          ? "bg-[var(--accent)]/20 text-[var(--accent)]"
                          : "bg-white/5 text-[#8d9aaa] hover:text-white"
                      }`}
                    >
                      Reset to Auto
                    </button>
                    <span>255 (Lighter)</span>
                  </div>
                </div>

                {/* Color & Invert */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="text-xs font-bold text-[#c4cfdb] block mb-1.5">
                      Fill Color
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={fillColor}
                        onChange={(e) => setFillColor(e.target.value)}
                        className="w-8 h-8 rounded border border-white/20 bg-transparent cursor-pointer"
                      />
                      <span className="text-xs font-mono text-[#8d9aaa] uppercase">{fillColor}</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#c4cfdb] block mb-1.5">
                      Invert Polarity
                    </label>
                    <button
                      onClick={() => setInvert(!invert)}
                      className={`w-full py-1.5 px-3 rounded-lg border text-xs font-semibold transition-colors ${
                        invert
                          ? "bg-[var(--accent)]/20 text-[var(--accent)] border-[var(--accent)]/40"
                          : "bg-white/5 text-[#8d9aaa] border-white/10 hover:bg-white/10"
                      }`}
                    >
                      {invert ? "Inverted (White)" : "Normal (Black)"}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4 pt-2 border-t border-white/10">
                <div>
                  <label className="text-xs font-bold text-[#c4cfdb] block mb-2">
                    Color Bands / Layers
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {[2, 4, 8, 16].map((count) => (
                      <button
                        key={count}
                        onClick={() => setColorCount(count)}
                        className={`py-1.5 rounded-lg border text-xs font-bold transition-all ${
                          colorCount === count
                            ? "bg-[var(--accent)] text-black border-[var(--accent)]"
                            : "bg-white/5 text-[#8d9aaa] border-white/10 hover:bg-white/10"
                        }`}
                      >
                        {count} Colors
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Advanced Potrace Fine-Tuning */}
            <div className="pt-2 border-t border-white/10 space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1 text-xs">
                  <span className="font-bold text-[#c4cfdb]">Despeckle / Turdsize</span>
                  <span className="font-mono text-[#8d9aaa]">{turdsize}px</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="25"
                  step="1"
                  value={turdsize}
                  onChange={(e) => setTurdsize(parseInt(e.target.value, 10))}
                  className="w-full accent-[var(--accent)] cursor-pointer"
                />
                <span className="text-[0.68rem] text-[#8d9aaa]">
                  Suppresses stray specks & dust up to {turdsize} pixels in size
                </span>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1 text-xs">
                  <span className="font-bold text-[#c4cfdb]">Corner Smoothness</span>
                  <span className="font-mono text-[#8d9aaa]">{alphamax.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="1.33"
                  step="0.05"
                  value={alphamax}
                  onChange={(e) => setAlphamax(parseFloat(e.target.value))}
                  className="w-full accent-[var(--accent)] cursor-pointer"
                />
                <div className="flex justify-between text-[0.68rem] text-[#8d9aaa]">
                  <span>Sharp Corners</span>
                  <span>Smooth Curves</span>
                </div>
              </div>

              {/* Background Color */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-bold text-[#c4cfdb]">SVG Background</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setBackgroundColor("")}
                    className={`px-2.5 py-1 rounded text-xs font-semibold ${
                      backgroundColor === ""
                        ? "bg-white/20 text-white"
                        : "bg-white/5 text-[#8d9aaa] hover:bg-white/10"
                    }`}
                  >
                    Transparent
                  </button>
                  <button
                    onClick={() => setBackgroundColor("#ffffff")}
                    className={`px-2.5 py-1 rounded text-xs font-semibold ${
                      backgroundColor === "#ffffff"
                        ? "bg-white/20 text-white"
                        : "bg-white/5 text-[#8d9aaa] hover:bg-white/10"
                    }`}
                  >
                    White
                  </button>
                </div>
              </div>
            </div>

            {/* Export & Actions */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs">
                  {error}
                </div>
              )}

              <button
                onClick={handleDownload}
                disabled={!result || isProcessing}
                className="w-full py-3.5 px-4 rounded-xl font-black text-sm bg-[var(--accent)] text-black hover:opacity-95 transition-all shadow-lg shadow-[var(--accent)]/10 disabled:opacity-50"
              >
                {isProcessing ? "Vectorizing..." : "Download SVG Vector File"}
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleCopyCode}
                  disabled={!result}
                  className="py-2.5 px-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-bold text-[#c4cfdb] transition-colors"
                >
                  {copied ? "✓ Copied to Clipboard" : "Copy SVG Code"}
                </button>
                <button
                  onClick={() => setShowCode(!showCode)}
                  disabled={!result}
                  className="py-2.5 px-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-bold text-[#c4cfdb] transition-colors"
                >
                  {showCode ? "Hide SVG Code" : "Inspect Raw Code"}
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Preview Viewport */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#8d9aaa]">
                  Vector Preview
                </span>
                {result && (
                  <span className="text-[0.7rem] px-2 py-0.5 rounded-full bg-[var(--accent)]/15 text-[var(--accent)] font-semibold">
                    {result.pathsCount} Paths • {result.pointsCount} Points
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {/* Zoom controls */}
                <div className="flex items-center bg-white/5 rounded-lg border border-white/5 text-xs text-[#8d9aaa]">
                  <button
                    onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))}
                    className="px-2 py-1 hover:text-white"
                  >
                    -
                  </button>
                  <span className="px-1 text-[0.7rem]">{Math.round(zoom * 100)}%</span>
                  <button
                    onClick={() => setZoom((z) => Math.min(3, z + 0.25))}
                    className="px-2 py-1 hover:text-white"
                  >
                    +
                  </button>
                </div>

                <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-lg border border-white/5 text-xs">
                  <button
                    onClick={() => setCompareMode("svg")}
                    className={`px-2.5 py-1 rounded font-semibold transition-colors ${
                      compareMode === "svg"
                        ? "bg-white/10 text-[#e6edf5]"
                        : "text-[#8d9aaa] hover:text-[#e6edf5]"
                    }`}
                  >
                    SVG View
                  </button>
                  <button
                    onClick={() => setCompareMode("split")}
                    className={`px-2.5 py-1 rounded font-semibold transition-colors ${
                      compareMode === "split"
                        ? "bg-white/10 text-[#e6edf5]"
                        : "text-[#8d9aaa] hover:text-[#e6edf5]"
                    }`}
                  >
                    Split View
                  </button>
                </div>
              </div>
            </div>

            {/* Viewer Box */}
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              className="relative overflow-hidden rounded-2xl border border-white/10 min-h-[460px] max-h-[640px] flex items-center justify-center select-none bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] bg-[#0c1017]"
            >
              {/* Live SVG Vector Rendering */}
              {result && (
                <div
                  className="max-w-full max-h-full p-4 flex items-center justify-center transition-transform"
                  style={{ transform: `scale(${zoom})` }}
                  dangerouslySetInnerHTML={{ __html: result.svgString }}
                />
              )}

              {/* Split Overlay: Original Bitmap */}
              {compareMode === "split" && image && (
                <>
                  <div
                    className="absolute inset-0 overflow-hidden flex items-center justify-center p-4 pointer-events-none"
                    style={{ clipPath: `inset(0 0 0 ${splitPos}%)` }}
                  >
                    <img
                      src={image.src}
                      alt="Original raster"
                      className="max-w-full max-h-[580px] object-contain shadow-2xl rounded opacity-90"
                      style={{ transform: `scale(${zoom})` }}
                    />
                  </div>

                  {/* Split Divider */}
                  <div
                    className="absolute top-0 bottom-0 w-1 bg-[var(--accent)] cursor-ew-resize z-20 flex items-center justify-center shadow-lg pointer-events-auto"
                    style={{ left: `${splitPos}%` }}
                    onPointerDown={handlePointerDown}
                  >
                    <div className="w-8 h-8 rounded-full bg-[var(--accent)] text-black text-xs font-black flex items-center justify-center shadow-md">
                      ↔
                    </div>
                  </div>

                  <div className="absolute top-4 left-4 z-10 pointer-events-none">
                    <span className="px-2.5 py-1 rounded-md text-[0.7rem] font-black uppercase tracking-wider bg-black/80 text-[var(--accent)] border border-[var(--accent)]/30 backdrop-blur-sm">
                      Traced Vector (SVG)
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 z-10 pointer-events-none">
                    <span className="px-2.5 py-1 rounded-md text-[0.7rem] font-black uppercase tracking-wider bg-black/80 text-[#8d9aaa] border border-white/20 backdrop-blur-sm">
                      Original Bitmap (PNG/JPG)
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* Vector Specs Badge Bar */}
            {result && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl text-center">
                  <span className="text-[0.65rem] uppercase text-[#8d9aaa] font-bold block">
                    Path Curves
                  </span>
                  <span className="text-sm font-extrabold text-[#e6edf5]">
                    {result.pathsCount} paths
                  </span>
                </div>
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl text-center">
                  <span className="text-[0.65rem] uppercase text-[#8d9aaa] font-bold block">
                    Bezier Nodes
                  </span>
                  <span className="text-sm font-extrabold text-[#e6edf5]">
                    {result.pointsCount} points
                  </span>
                </div>
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl text-center">
                  <span className="text-[0.65rem] uppercase text-[#8d9aaa] font-bold block">
                    File Size
                  </span>
                  <span className="text-sm font-extrabold text-[var(--accent)]">
                    {(result.fileSizeBytes / 1024).toFixed(1)} KB
                  </span>
                </div>
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl text-center">
                  <span className="text-[0.65rem] uppercase text-[#8d9aaa] font-bold block">
                    Scalability
                  </span>
                  <span className="text-sm font-extrabold text-emerald-400">
                    ∞ Lossless
                  </span>
                </div>
              </div>
            )}

            {/* SVG Code Drawer */}
            {showCode && result && (
              <div className="bg-[#050508] border border-white/10 rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between text-xs text-[#8d9aaa]">
                  <span className="font-mono">Generated SVG Source</span>
                  <button
                    onClick={handleCopyCode}
                    className="text-[var(--accent)] hover:underline font-bold"
                  >
                    {copied ? "Copied!" : "Copy Code"}
                  </button>
                </div>
                <textarea
                  readOnly
                  value={result.svgString}
                  rows={8}
                  className="w-full bg-black/60 border border-white/10 rounded-lg p-3 font-mono text-xs text-[#c4cfdb] focus:outline-none"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
