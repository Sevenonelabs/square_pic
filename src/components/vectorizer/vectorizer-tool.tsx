"use client";
import { ToolPageHeader } from "@/components/ui/tool-page-header";
import { UploadComposer } from "@/components/ui/upload-composer";

import { useState, useRef, useEffect, useCallback } from "react";
import { isImageFile } from "@/lib/image-input";
import { useImageLoader } from "@/lib/use-image-loader";
import { downloadBlob } from "@/lib/image-export";
import { trackToolEvent } from "@/lib/analytics";
import {
  vectorizeImage,
  renderSvgToRasterCanvas,
  createSampleVectorLogo,
  createEagleSampleLogo,
  VECTOR_PRESET_PROFILES,
  type VectorResult,
} from "@/lib/vectorizer-utils";

export function VectorizerTool() {
  const { loadImage, clearImage } = useImageLoader();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState("");

  // Active preset
  const [activePreset, setActivePreset] = useState<string>("logo");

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
  const [copiedType, setCopiedType] = useState<string>("");
  const [codeDrawerTab, setCodeDrawerTab] = useState<"svg" | "react" | null>(null);
  const [error, setError] = useState<string>("");

  // Comparison slider
  const [compareMode, setCompareMode] = useState<"svg" | "split">("svg");
  const [splitPos, setSplitPos] = useState<number>(50);
  const isDraggingSplit = useRef(false);

  // Zoom level for SVG preview
  const [zoom, setZoom] = useState<number>(1);

  // Apply preset
  const handleApplyPreset = (presetId: string) => {
    const p = VECTOR_PRESET_PROFILES.find((x) => x.id === presetId);
    if (!p) return;
    setActivePreset(p.id);
    setMode(p.mode);
    setThreshold(p.threshold);
    setTurdsize(p.turdsize);
    setAlphamax(p.alphamax);
    setOptcurve(p.optcurve);
    if (p.colorCount) setColorCount(p.colorCount);
  };

  const handleFileUpload = useCallback(
    (file: File) => {
      if (!isImageFile(file)) {
        setError("Please choose a valid raster image (PNG, JPG, or WebP).");
        return;
      }
      setError("");
      setFileName(file.name);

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

  const handleClear = useCallback(() => {
    clearImage();
    setImage(null);
    setFileName("");
    setResult(null);
    setCodeDrawerTab(null);
    setError("");
  }, [clearImage]);

  // Load sample logos
  const loadSample = useCallback(
    (
      sampleFn: () => HTMLCanvasElement,
      name: string,
      initialMode: "monochrome" | "color"
    ) => {
      setError("");
      const sample = sampleFn();
      const dataUrl = sample.toDataURL("image/png");
      const img = new Image();
      img.onload = () => {
        setImage(img);
        setFileName(name);
        setMode(initialMode);
        trackToolEvent("upload_accepted", "image-to-svg", "image/png", {
          mode: "solid",
          source: "sample",
        });
      };
      img.src = dataUrl;
    },
    []
  );

  // Run vectorization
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
  }, [
    image,
    mode,
    threshold,
    invert,
    turdsize,
    alphamax,
    optcurve,
    fillColor,
    backgroundColor,
    colorCount,
  ]);

  useEffect(() => {
    const timer = window.setTimeout(() => { void runVectorization(); }, 0);
    return () => window.clearTimeout(timer);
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
  const handleDownloadSvg = useCallback(() => {
    if (!result) return;
    const blob = new Blob([result.svgString], { type: "image/svg+xml;charset=utf-8" });
    const base = fileName.replace(/\.[^/.]+$/, "") || "vectorized";
    const downloadName = `${base}.svg`;
    downloadBlob(blob, downloadName);
    trackToolEvent("download", "image-to-svg", "svg");
  }, [result, fileName]);

  // Download High-Res PNG (4K / 3840px rasterized from vector)
  const handleDownloadHighResPng = useCallback(async () => {
    if (!result) return;
    setIsProcessing(true);
    try {
      const maxDim = 3840;
      const ratio = result.height / result.width;
      const targetW = result.width >= result.height ? maxDim : Math.round(maxDim / ratio);
      const targetH = result.width >= result.height ? Math.round(maxDim * ratio) : maxDim;

      const rasterCanvas = await renderSvgToRasterCanvas(result.svgString, targetW, targetH);
      const blob = await new Promise<Blob | null>((resolve) =>
        rasterCanvas.toBlob(resolve, "image/png", 1.0)
      );

      if (!blob) throw new Error("Rasterization failed");

      const base = fileName.replace(/\.[^/.]+$/, "") || "vector-4k";
      downloadBlob(blob, `${base}-4k.png`);
      trackToolEvent("download", "image-to-svg", "png_4k");
    } catch {
      setError("Failed to export high-res PNG.");
    } finally {
      setIsProcessing(false);
    }
  }, [result, fileName]);

  // Copy Clipboard helpers
  const handleCopySvgCode = useCallback(() => {
    if (!result) return;
    navigator.clipboard.writeText(result.svgString).then(() => {
      setCopiedType("svg");
      setTimeout(() => setCopiedType(""), 2000);
    });
  }, [result]);

  const handleCopyDataUri = useCallback(() => {
    if (!result) return;
    navigator.clipboard.writeText(result.dataUrl).then(() => {
      setCopiedType("datauri");
      setTimeout(() => setCopiedType(""), 2000);
    });
  }, [result]);

  const handleCopyReactJsx = useCallback(() => {
    if (!result) return;
    navigator.clipboard.writeText(result.reactJsx).then(() => {
      setCopiedType("react");
      setTimeout(() => setCopiedType(""), 2000);
    });
  }, [result]);

  return (
    <div className="max-w-[1240px] mx-auto px-3 sm:px-4 md:px-5 py-4 sm:py-6">
      {!image && (
        <ToolPageHeader
          title="SVG Vectorizer: Image to Vector"
          description="Convert raster PNG, JPG and WebP logos, icons or sketches into clean, scalable SVG vectors. Tracing happens privately in your browser."
        />
      )}

      {!image ? (
        <div className="mx-auto flex w-full max-w-[660px] flex-col items-center gap-4 pb-10">
          <UploadComposer
            inputRef={fileInputRef}
            accept="image/png,image/jpeg,image/webp"
            onFiles={(files) => { if (files[0]) handleFileUpload(files[0]); }}
            title="Upload an image to vectorize"
            hint="PNG, JPG or WebP · logos, line art and icons"
          />
          <div className="flex flex-wrap items-center justify-center gap-2 text-[13px] text-[var(--text-tertiary)]">
            <span>Or try a sample:</span>
            <button type="button" onClick={() => loadSample(createSampleVectorLogo, "geometric-mountain-logo.png", "monochrome")} className="inline-flex min-h-9 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 text-[13px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]">
              Mountain (B&amp;W)
            </button>
            <button type="button" onClick={() => loadSample(createEagleSampleLogo, "falcon-heraldic-crest.png", "monochrome")} className="inline-flex min-h-9 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 text-[13px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]">
              Falcon (Line Art)
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-2 pb-12 tool-workspace">
          {/* Controls Column */}
          <div className="lg:col-span-5 bg-[var(--bg-surface)] border border-[var(--border)] rounded-2xl p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[var(--border)]">
              <div>
                <h3 className="text-sm font-bold text-[var(--text-primary)] truncate max-w-[200px]">
                  {fileName}
                </h3>
                <span className="text-xs text-[var(--text-tertiary)]">
                  {image.naturalWidth} × {image.naturalHeight} px raster
                </span>
              </div>
              <button
                onClick={handleClear}
                className="text-xs font-semibold text-[var(--text-tertiary)] hover:text-[var(--text-primary)] px-2.5 py-1 rounded bg-[var(--hover)] hover:bg-[var(--hover-strong)] transition-colors"
              >
                Change Image
              </button>
            </div>

            {/* Presets Toolbar */}
            <div>
              <label className="text-xs font-medium text-[var(--text-tertiary)] block mb-2">
                Tracing Presets
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                {VECTOR_PRESET_PROFILES.map((p) => {
                  const isActive = activePreset === p.id;
                  return (
                    <button
                      key={p.id}
                      onClick={() => handleApplyPreset(p.id)}
                      className={`py-2 px-2.5 rounded-xl border text-left transition-all ${
                        isActive
                          ? "bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--accent)] font-bold shadow-sm"
                          : "bg-[var(--hover)] text-[var(--text-secondary)] border-[var(--border)] hover:bg-[var(--hover-strong)]"
                      }`}
                    >
                      <span className="block truncate">{p.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mode Toggle */}
            <div className="pt-2 border-t border-[var(--border)]">
              <label className="text-xs font-medium text-[var(--text-tertiary)] block mb-2">
                Tracing Mode
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setMode("monochrome")}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all ${
                    mode === "monochrome"
                      ? "bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent)]/30"
                      : "bg-[var(--hover)] text-[var(--text-tertiary)] border-[var(--border)] hover:bg-[var(--hover-strong)]"
                  }`}
                >
                  Silhouette / B&W
                </button>
                <button
                  onClick={() => setMode("color")}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all ${
                    mode === "color"
                      ? "bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent)]/30"
                      : "bg-[var(--hover)] text-[var(--text-tertiary)] border-[var(--border)] hover:bg-[var(--hover-strong)]"
                  }`}
                >
                  Multi-Color Palette
                </button>
              </div>
            </div>

            {/* Mode-Specific Settings */}
            {mode === "monochrome" ? (
              <div className="space-y-4 pt-2 border-t border-[var(--border)]">
                <div>
                  <div className="flex justify-between items-center mb-1 text-xs">
                    <span className="font-bold text-[var(--text-secondary)]">Brightness Threshold</span>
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
                  <div className="flex justify-between items-center text-[0.7rem] text-[var(--text-tertiary)] mt-1">
                    <span>0 (Darker)</span>
                    <button
                      onClick={() => setThreshold(-1)}
                      className={`px-2 py-0.5 rounded text-[0.65rem] font-bold ${
                        threshold === -1
                          ? "bg-[var(--accent)]/20 text-[var(--accent)]"
                          : "bg-[var(--hover)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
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
                    <label className="text-xs font-bold text-[var(--text-secondary)] block mb-1.5">
                      Vector Fill Color
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={fillColor}
                        onChange={(e) => setFillColor(e.target.value)}
                        className="w-8 h-8 rounded border border-[var(--border-strong)] bg-transparent cursor-pointer"
                      />
                      <span className="text-xs font-mono text-[var(--text-tertiary)] uppercase">{fillColor}</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[var(--text-secondary)] block mb-1.5">
                      Invert Polarity
                    </label>
                    <button
                      onClick={() => setInvert(!invert)}
                      className={`w-full py-1.5 px-3 rounded-lg border text-xs font-semibold transition-colors ${
                        invert
                          ? "bg-[var(--accent)]/20 text-[var(--accent)] border-[var(--accent)]/40"
                          : "bg-[var(--hover)] text-[var(--text-tertiary)] border-[var(--border)] hover:bg-[var(--hover-strong)]"
                      }`}
                    >
                      {invert ? "Inverted (White)" : "Normal (Black)"}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4 pt-2 border-t border-[var(--border)]">
                <div>
                  <label className="text-xs font-bold text-[var(--text-secondary)] block mb-2">
                    Color Bands (Median-Cut Quantization)
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {[2, 4, 8, 16].map((count) => (
                      <button
                        key={count}
                        onClick={() => setColorCount(count)}
                        className={`py-1.5 rounded-lg border text-xs font-bold transition-all ${
                          colorCount === count
                            ? "bg-[var(--primary)] text-[var(--primary-fg)] border-[var(--accent)]"
                            : "bg-[var(--hover)] text-[var(--text-tertiary)] border-[var(--border)] hover:bg-[var(--hover-strong)]"
                        }`}
                      >
                        {count} Colors
                      </button>
                    ))}
                  </div>
                  <span className="text-[0.68rem] text-[var(--text-tertiary)] block mt-1.5">
                    Segments pixels into {colorCount} dominant palette layers using color distance
                  </span>
                </div>
              </div>
            )}

            {/* Advanced Potrace Fine-Tuning */}
            <div className="pt-2 border-t border-[var(--border)] space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1 text-xs">
                  <span className="font-bold text-[var(--text-secondary)]">Despeckle / Turdsize</span>
                  <span className="font-mono text-[var(--text-tertiary)]">{turdsize}px</span>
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
                <span className="text-[0.68rem] text-[var(--text-tertiary)]">
                  Filters out stray noise specks up to {turdsize} pixels in radius
                </span>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1 text-xs">
                  <span className="font-bold text-[var(--text-secondary)]">Corner Smoothness</span>
                  <span className="font-mono text-[var(--text-tertiary)]">{alphamax.toFixed(2)}</span>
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
                <div className="flex justify-between text-[0.68rem] text-[var(--text-tertiary)]">
                  <span>Sharp Corners (0.1)</span>
                  <span>Smooth Curves (1.33)</span>
                </div>
              </div>

              {/* Background Color */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-bold text-[var(--text-secondary)]">SVG Background</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setBackgroundColor("")}
                    className={`px-2.5 py-1 rounded text-xs font-semibold ${
                      backgroundColor === ""
                        ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "bg-[var(--hover)] text-[var(--text-tertiary)] hover:bg-[var(--hover-strong)]"
                    }`}
                  >
                    Transparent
                  </button>
                  <button
                    onClick={() => setBackgroundColor("#ffffff")}
                    className={`px-2.5 py-1 rounded text-xs font-semibold ${
                      backgroundColor === "#ffffff"
                        ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "bg-[var(--hover)] text-[var(--text-tertiary)] hover:bg-[var(--hover-strong)]"
                    }`}
                  >
                    White
                  </button>
                </div>
              </div>
            </div>

            {/* Export & Actions */}
            <div className="pt-4 border-t border-[var(--border)] space-y-3">
              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-[var(--danger)] rounded-xl text-xs">
                  {error}
                </div>
              )}

              <button
                onClick={handleDownloadSvg}
                disabled={!result || isProcessing}
                className="w-full py-3.5 px-4 rounded-xl font-black text-sm bg-[var(--primary)] text-[var(--primary-fg)] hover:opacity-95 transition-all shadow-[var(--shadow-sm)] disabled:opacity-50"
              >
                {isProcessing ? "Tracing Curves..." : "Download SVG Vector File"}
              </button>

              <button
                onClick={handleDownloadHighResPng}
                disabled={!result || isProcessing}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--hover)] px-4 py-2.5 text-[13px] font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--hover-strong)]"
              >
                <span>🖼️</span> Export as 4K High-Res PNG (3840px)
              </button>

              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={handleCopySvgCode}
                  disabled={!result}
                  className="py-2 px-2 rounded-lg border border-[var(--border)] bg-[var(--hover)] hover:bg-[var(--hover-strong)] text-[0.72rem] font-bold text-[var(--text-secondary)] transition-colors text-center"
                >
                  {copiedType === "svg" ? "✓ Copied" : "Copy SVG"}
                </button>
                <button
                  onClick={handleCopyDataUri}
                  disabled={!result}
                  className="py-2 px-2 rounded-lg border border-[var(--border)] bg-[var(--hover)] hover:bg-[var(--hover-strong)] text-[0.72rem] font-bold text-[var(--text-secondary)] transition-colors text-center"
                >
                  {copiedType === "datauri" ? "✓ Copied" : "Data URI"}
                </button>
                <button
                  onClick={handleCopyReactJsx}
                  disabled={!result}
                  className="py-2 px-2 rounded-lg border border-[var(--border)] bg-[var(--hover)] hover:bg-[var(--hover-strong)] text-[0.72rem] font-bold text-[var(--text-secondary)] transition-colors text-center"
                >
                  {copiedType === "react" ? "✓ Copied" : "React JSX"}
                </button>
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  onClick={() => setCodeDrawerTab(codeDrawerTab === "svg" ? null : "svg")}
                  disabled={!result}
                  className="flex-1 py-1.5 text-xs text-[var(--text-tertiary)] hover:text-[var(--text-primary)] font-semibold text-center border border-[var(--border-subtle)] rounded-lg bg-[var(--bg-surface)]"
                >
                  {codeDrawerTab === "svg" ? "Hide SVG Code" : "Inspect SVG Code"}
                </button>
                <button
                  onClick={() => setCodeDrawerTab(codeDrawerTab === "react" ? null : "react")}
                  disabled={!result}
                  className="flex-1 py-1.5 text-xs text-[var(--text-tertiary)] hover:text-[var(--text-primary)] font-semibold text-center border border-[var(--border-subtle)] rounded-lg bg-[var(--bg-surface)]"
                >
                  {codeDrawerTab === "react" ? "Hide JSX" : "Inspect React JSX"}
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Preview Viewport */}
          <div className="lg:col-span-7 tool-preview self-start space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-[var(--text-tertiary)]">
                  Vector Preview
                </span>
                {result && (
                  <span className="text-[0.7rem] px-2 py-0.5 rounded-full bg-[var(--accent)]/15 text-[var(--accent)] font-semibold">
                    {result.pathsCount} Paths • {result.pointsCount} Nodes
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {/* Zoom controls */}
                <div className="flex items-center bg-[var(--hover)] rounded-lg border border-[var(--border-subtle)] text-xs text-[var(--text-tertiary)]">
                  <button
                    onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))}
                    className="px-2 py-1 hover:text-[var(--text-primary)]"
                  >
                    -
                  </button>
                  <span className="px-1 text-[0.7rem]">{Math.round(zoom * 100)}%</span>
                  <button
                    onClick={() => setZoom((z) => Math.min(3, z + 0.25))}
                    className="px-2 py-1 hover:text-[var(--text-primary)]"
                  >
                    +
                  </button>
                </div>

                <div className="flex items-center gap-1.5 bg-[var(--hover)] p-1 rounded-lg border border-[var(--border-subtle)] text-xs">
                  <button
                    onClick={() => setCompareMode("svg")}
                    className={`px-2.5 py-1 rounded font-semibold transition-colors ${
                      compareMode === "svg"
                        ? "bg-[var(--hover-strong)] text-[var(--text-primary)]"
                        : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    SVG View
                  </button>
                  <button
                    onClick={() => setCompareMode("split")}
                    className={`px-2.5 py-1 rounded font-semibold transition-colors ${
                      compareMode === "split"
                        ? "bg-[var(--hover-strong)] text-[var(--text-primary)]"
                        : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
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
              className="relative overflow-hidden rounded-2xl border border-[var(--border)] min-h-[460px] max-h-[640px] lg:min-h-0 lg:h-[clamp(240px,100dvh-300px,640px)] flex items-center justify-center select-none bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] bg-[var(--bg-elevated)]"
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
                      className="max-w-full max-h-[580px] lg:max-h-[clamp(208px,100dvh-332px,608px)] object-contain shadow-[var(--shadow-md)] rounded opacity-90"
                      style={{ transform: `scale(${zoom})` }}
                    />
                  </div>

                  {/* Split Divider */}
                  <div
                    className="absolute top-0 bottom-0 w-1 bg-[var(--accent)] cursor-ew-resize z-20 flex items-center justify-center shadow-lg pointer-events-auto"
                    style={{ left: `${splitPos}%` }}
                    onPointerDown={handlePointerDown}
                  >
                    <div className="w-8 h-8 rounded-full bg-[var(--primary)] text-[var(--primary-fg)] text-xs font-black flex items-center justify-center shadow-md">
                      ↔
                    </div>
                  </div>

                  <div className="absolute top-4 left-4 z-10 pointer-events-none">
                    <span className="px-2.5 py-1 rounded-md text-[0.7rem] font-black uppercase tracking-wider bg-black/80 text-[var(--accent)] border border-[var(--accent)]/30 backdrop-blur-sm">
                      Traced Vector (SVG)
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 z-10 pointer-events-none">
                    <span className="px-2.5 py-1 rounded-md text-[0.7rem] font-black uppercase tracking-wider bg-black/80 text-[var(--text-tertiary)] border border-[var(--border-strong)] backdrop-blur-sm">
                      Original Bitmap (PNG/JPG)
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* Vector Specs Badge Bar */}
            {result && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl text-center">
                  <span className="text-[0.65rem] uppercase text-[var(--text-tertiary)] font-bold block">
                    Path Curves
                  </span>
                  <span className="text-sm font-extrabold text-[var(--text-primary)]">
                    {result.pathsCount} paths
                  </span>
                </div>
                <div className="p-3 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl text-center">
                  <span className="text-[0.65rem] uppercase text-[var(--text-tertiary)] font-bold block">
                    Bezier Nodes
                  </span>
                  <span className="text-sm font-extrabold text-[var(--text-primary)]">
                    {result.pointsCount} points
                  </span>
                </div>
                <div className="p-3 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl text-center">
                  <span className="text-[0.65rem] uppercase text-[var(--text-tertiary)] font-bold block">
                    File Size
                  </span>
                  <span className="text-sm font-extrabold text-[var(--accent)]">
                    {(result.fileSizeBytes / 1024).toFixed(1)} KB
                  </span>
                </div>
                <div className="p-3 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl text-center">
                  <span className="text-[0.65rem] uppercase text-[var(--text-tertiary)] font-bold block">
                    Scalability
                  </span>
                  <span className="text-sm font-extrabold text-[var(--success)]">
                    ∞ Infinite
                  </span>
                </div>
              </div>
            )}

            {/* Layer Swatches Strip (Color Mode) */}
            {result && result.layers.length > 1 && (
              <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-3.5 space-y-2">
                <span className="text-xs font-bold text-[var(--text-primary)] block">
                  Traced Color Layers ({result.layers.length})
                </span>
                <div className="flex flex-wrap gap-2">
                  {result.layers.map((l, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs"
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-[var(--border-strong)]"
                        style={{ backgroundColor: l.color }}
                      />
                      <span className="font-mono text-[0.7rem] text-[var(--text-secondary)]">{l.color}</span>
                      <span className="text-[0.65rem] text-[var(--text-tertiary)]">({l.pathsCount}p)</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Code Drawer (SVG / React) */}
            {codeDrawerTab && result && (
              <div className="bg-[var(--bg-base)] border border-[var(--border)] rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between text-xs text-[var(--text-tertiary)]">
                  <span className="font-mono">
                    {codeDrawerTab === "svg" ? "Generated SVG XML" : "React SVG Component"}
                  </span>
                  <button
                    onClick={codeDrawerTab === "svg" ? handleCopySvgCode : handleCopyReactJsx}
                    className="text-[var(--accent)] hover:underline font-bold"
                  >
                    {copiedType ? "Copied!" : "Copy Code"}
                  </button>
                </div>
                <textarea
                  readOnly
                  value={codeDrawerTab === "svg" ? result.svgString : result.reactJsx}
                  rows={8}
                  className="w-full bg-black/60 border border-[var(--border)] rounded-lg p-3 font-mono text-xs text-[var(--text-secondary)] focus:outline-none"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
