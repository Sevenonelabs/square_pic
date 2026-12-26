"use client";
import { isImageFile } from "@/lib/image-input";
import { useImageLoader } from "@/lib/use-image-loader";

import { useRef, useState, useCallback, useEffect } from "react";
import { cropImage } from "@/lib/crop-image";
import { downloadImage } from "@/lib/image-export";
import { trackToolEvent } from "@/lib/analytics";
import { motion } from "motion/react";
import { ToolPageHeader } from "@/components/ui/tool-page-header";
import { UploadComposer } from "@/components/ui/upload-composer";

const RATIOS: { label: string; value: number | null }[] = [
  { label: "Free", value: null },
  { label: "1:1", value: 1 },
  { label: "4:5", value: 4 / 5 },
  { label: "3:2", value: 3 / 2 },
  { label: "4:3", value: 4 / 3 },
  { label: "16:9", value: 16 / 9 },
  { label: "9:16", value: 9 / 16 },
];

type Handle = "nw" | "n" | "ne" | "e" | "se" | "s" | "sw" | "w";

/* The crop rectangle lives in IMAGE pixels, not canvas pixels. Panning or
   zooming the view therefore moves the marquee together with the photo
   instead of drifting over it. */
type Rect = { x: number; y: number; w: number; h: number };

const MIN_CROP = 16; // image px

const HANDLE_COORDS: [Handle, (c: Rect) => { x: number; y: number }][] = [
  ["nw", (c) => ({ x: c.x, y: c.y })],
  ["n", (c) => ({ x: c.x + c.w / 2, y: c.y })],
  ["ne", (c) => ({ x: c.x + c.w, y: c.y })],
  ["e", (c) => ({ x: c.x + c.w, y: c.y + c.h / 2 })],
  ["se", (c) => ({ x: c.x + c.w, y: c.y + c.h })],
  ["s", (c) => ({ x: c.x + c.w / 2, y: c.y + c.h })],
  ["sw", (c) => ({ x: c.x, y: c.y + c.h })],
  ["w", (c) => ({ x: c.x, y: c.y + c.h / 2 })],
];

/* On-screen hit radius for a handle, in canvas px. */
const HANDLE_HIT = 14;
const HANDLE_SIZE = 10;

type Bounds = {
  left: number; top: number; right: number; bottom: number;
  /** canvas px per image px (fit scale * zoom) */
  scale: number;
};

/* Where the image sits on the canvas for the current pan/zoom. */
function getImageCanvasBounds(
  cw: number, ch: number,
  imgW: number, imgH: number,
  px: number, py: number, zoom: number
): Bounds {
  const fit = Math.min(cw / imgW, ch / imgH);
  const scale = fit * zoom;
  const halfW = (imgW * scale) / 2;
  const halfH = (imgH * scale) / 2;
  return {
    left: cw / 2 - halfW + px,
    top: ch / 2 - halfH + py,
    right: cw / 2 + halfW + px,
    bottom: ch / 2 + halfH + py,
    scale,
  };
}

/* Keep a crop rect inside the image and honour a fixed aspect ratio. */
function clampCropInImage(r: Rect, imgW: number, imgH: number, ratio: number | null): Rect {
  let { x, y, w, h } = r;
  w = Math.max(MIN_CROP, Math.min(w, imgW));
  h = Math.max(MIN_CROP, Math.min(h, imgH));
  if (ratio !== null) {
    // Shrink to whichever dimension overflows the ratio-constrained image.
    const maxW = Math.min(imgW, imgH * ratio);
    const maxH = maxW / ratio;
    if (w > maxW) { const k = maxW / w; w *= k; h *= k; }
    if (h > maxH) { const k = maxH / h; w *= k; h *= k; }
  }
  x = Math.max(0, Math.min(x, imgW - w));
  y = Math.max(0, Math.min(y, imgH - h));
  return { x, y, w, h };
}

/* Pan limits so the image cannot be dragged fully off the stage. */
function clampPan(pan: { x: number; y: number }, cw: number, ch: number, imgW: number, imgH: number, zoom: number) {
  const scale = Math.min(cw / imgW, ch / imgH) * zoom;
  const maxPanX = Math.max(0, (imgW * scale - cw) / 2);
  const maxPanY = Math.max(0, (imgH * scale - ch) / 2);
  return {
    x: Math.max(-maxPanX, Math.min(maxPanX, pan.x)),
    y: Math.max(-maxPanY, Math.min(maxPanY, pan.y)),
  };
}

function toSourceRegion(crop: Rect, imgW: number, imgH: number) {
  const x = Math.max(0, Math.min(imgW - 1, Math.round(crop.x)));
  const y = Math.max(0, Math.min(imgH - 1, Math.round(crop.y)));
  const w = Math.max(1, Math.min(imgW - x, Math.round(crop.w)));
  const h = Math.max(1, Math.min(imgH - y, Math.round(crop.h)));
  return { x, y, w, h };
}

export function CropperTool() {
  const { loadImage, clearImage } = useImageLoader();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [error, setError] = useState("");
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [crop, setCrop] = useState<Rect | null>(null);
  const [ratio, setRatio] = useState<number | null>(null);
  const [expFormat, setExpFormat] = useState<"jpeg" | "png" | "webp">("jpeg");
  const [expQuality, setExpQuality] = useState(90);

  const [dragging, setDragging] = useState<{
    mode: "pan" | Handle | "move";
    startX: number; startY: number;
    startPan: { x: number; y: number };
    startCrop: Rect | null;
  } | null>(null);

  const imgRef = useRef(image);
  const cropRef = useRef(crop);
  const zoomRef = useRef(zoom);
  const panRef = useRef(pan);
  const ratioRef = useRef(ratio);

  useEffect(() => { imgRef.current = image; }, [image]);
  useEffect(() => { cropRef.current = crop; }, [crop]);
  useEffect(() => { zoomRef.current = zoom; }, [zoom]);
  useEffect(() => { panRef.current = pan; }, [pan]);
  useEffect(() => { ratioRef.current = ratio; }, [ratio]);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imgRef.current) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const img = imgRef.current;
    const cw = canvas.width;
    const ch = canvas.height;
    const c = cropRef.current;
    const bounds = getImageCanvasBounds(cw, ch, img.naturalWidth, img.naturalHeight, panRef.current.x, panRef.current.y, zoomRef.current);

    ctx.imageSmoothingEnabled = true;
    // Canvas element itself carries the dark stage colour via CSS, so a
    // plain clear keeps the photo, matte and marquee in sync with resize.
    ctx.clearRect(0, 0, cw, ch);

    ctx.drawImage(img, bounds.left, bounds.top, img.naturalWidth * bounds.scale, img.naturalHeight * bounds.scale);
    if (!c) return;

    // Marquee in canvas space, derived from the image-space crop every frame.
    const rx = bounds.left + c.x * bounds.scale;
    const ry = bounds.top + c.y * bounds.scale;
    const rw = c.w * bounds.scale;
    const rh = c.h * bounds.scale;

    ctx.save();
    ctx.fillStyle = "rgba(8, 18, 6, 0.5)";
    ctx.fillRect(0, 0, cw, ry);
    ctx.fillRect(0, ry + rh, cw, ch - ry - rh);
    ctx.fillRect(0, ry, rx, rh);
    ctx.fillRect(rx + rw, ry, cw - rx - rw, rh);

    ctx.strokeStyle = "rgba(255,255,255,0.85)";
    ctx.lineWidth = 2;
    ctx.strokeRect(rx, ry, rw, rh);

    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 1;
    for (let i = 1; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(rx + (rw * i) / 3, ry);
      ctx.lineTo(rx + (rw * i) / 3, ry + rh);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(rx, ry + (rh * i) / 3);
      ctx.lineTo(rx + rw, ry + (rh * i) / 3);
      ctx.stroke();
    }

    const hs = HANDLE_SIZE;
    for (const [, getPos] of HANDLE_COORDS) {
      const pos = getPos({ x: rx, y: ry, w: rw, h: rh });
      ctx.fillStyle = "#fff";
      ctx.fillRect(pos.x - hs / 2, pos.y - hs / 2, hs, hs);
      ctx.strokeStyle = "#111827";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(pos.x - hs / 2, pos.y - hs / 2, hs, hs);
    }
    ctx.restore();
  }, []);

  const renderRef = useRef(render);

  /* Canvas size follows the container; the image-space crop survives
     unchanged, we only rescale the pan so the photo keeps its position. */
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const syncSize = () => {
      const cw = container.clientWidth;
      const ch = container.clientHeight;
      if (cw <= 0 || ch <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(cw * dpr);
      const targetH = Math.round(ch * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        const oldW = canvas.width, oldH = canvas.height;
        if (imgRef.current && oldW > 0 && oldH > 0) {
          const oldFit = Math.min(oldW / imgRef.current.naturalWidth, oldH / imgRef.current.naturalHeight);
          const nextFit = Math.min(targetW / imgRef.current.naturalWidth, targetH / imgRef.current.naturalHeight);
          const factor = nextFit / oldFit;
          panRef.current = { x: panRef.current.x * factor, y: panRef.current.y * factor };
          setPan(panRef.current);
        }
        canvas.width = targetW;
        canvas.height = targetH;
        if (imgRef.current) {
          panRef.current = clampPan(panRef.current, targetW, targetH, imgRef.current.naturalWidth, imgRef.current.naturalHeight, zoomRef.current);
          setPan(panRef.current);
          renderRef.current();
        }
      }
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(container);
    return () => ro.disconnect();
  }, [image]);

  /* Reset view when a new image arrives: fit it to the canvas, crop at 80%. */
  useEffect(() => {
    if (!image || !canvasRef.current) return;
    const cw = canvasRef.current.width;
    const ch = canvasRef.current.height;
    zoomRef.current = 1;
    panRef.current = { x: 0, y: 0 };
    cropRef.current = clampCropInImage(
      {
        x: image.naturalWidth * 0.1,
        y: image.naturalHeight * 0.1,
        w: image.naturalWidth * 0.8,
        h: image.naturalHeight * 0.8,
      },
      image.naturalWidth, image.naturalHeight, ratioRef.current
    );
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setCrop(cropRef.current);
    if (cw > 0 && ch > 0) renderRef.current();
  }, [image]);

  const getCanvasCoords = useCallback((e: React.PointerEvent): { x: number; y: number } | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height),
    };
  }, []);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent, mode: "pan" | Handle | "move") => {
      e.preventDefault();
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      setDragging({
        mode,
        startX: e.clientX,
        startY: e.clientY,
        startPan: { ...panRef.current },
        startCrop: cropRef.current ? { ...cropRef.current } : null,
      });
    },
    []
  );

  const handleCanvasPointerDown = useCallback(
    (e: React.PointerEvent) => {
      const coords = getCanvasCoords(e);
      const img = imgRef.current;
      const c = cropRef.current;
      const canvas = canvasRef.current;
      if (!coords || !img || !c || !canvas) {
        handlePointerDown(e, "pan");
        return;
      }
      const bounds = getImageCanvasBounds(canvas.width, canvas.height, img.naturalWidth, img.naturalHeight, panRef.current.x, panRef.current.y, zoomRef.current);
      // Convert the press point from canvas px to image px.
      const ix = (coords.x - bounds.left) / bounds.scale;
      const iy = (coords.y - bounds.top) / bounds.scale;
      const handleTol = HANDLE_HIT / bounds.scale;

      for (const [handle, getPos] of HANDLE_COORDS) {
        const pos = getPos(c);
        if (Math.abs(ix - pos.x) < handleTol && Math.abs(iy - pos.y) < handleTol) {
          handlePointerDown(e, handle);
          return;
        }
      }
      if (ix >= c.x && ix <= c.x + c.w && iy >= c.y && iy <= c.y + c.h) {
        handlePointerDown(e, "move");
        return;
      }
      handlePointerDown(e, "pan");
    },
    [getCanvasCoords, handlePointerDown]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragging || !canvasRef.current || !imgRef.current) return;
      const canvas = canvasRef.current;
      const rect = canvas.getBoundingClientRect();
      const csx = canvas.width / rect.width;
      const csy = canvas.height / rect.height;
      const cw = canvas.width;
      const ch = canvas.height;
      const img = imgRef.current;
      const z = zoomRef.current;
      const boundsScale = Math.min(cw / img.naturalWidth, ch / img.naturalHeight) * z;
      // Pointer delta converted into image px.
      const dxi = ((e.clientX - dragging.startX) * csx) / boundsScale;
      const dyi = ((e.clientY - dragging.startY) * csy) / boundsScale;

      if (dragging.mode === "pan") {
        panRef.current = clampPan(
          { x: dragging.startPan.x + (e.clientX - dragging.startX) * csx, y: dragging.startPan.y + (e.clientY - dragging.startY) * csy },
          cw, ch, img.naturalWidth, img.naturalHeight, z
        );
        setPan(panRef.current);
        renderRef.current();
        return;
      }

      const sc = dragging.startCrop;
      if (!sc) return;
      const r = ratioRef.current;
      let nx = sc.x, ny = sc.y, nw = sc.w, nh = sc.h;
      const grow = (dw: number, dh: number, anchorX: "left" | "right" | "center", anchorY: "top" | "bottom" | "center") => {
        if (r === null) {
          nw = Math.max(MIN_CROP, sc.w + dw);
          nh = Math.max(MIN_CROP, sc.h + dh);
        } else {
          // Ratio-locked: pick whichever pointer axis moved, then derive the other.
          const primary = Math.abs(dw) >= Math.abs(dh * r) ? dw : dh * r;
          nw = Math.max(MIN_CROP, sc.w + primary);
          nh = nw / r;
          if (nh > img.naturalHeight) { nh = img.naturalHeight; nw = nh * r; }
        }
        nx = anchorX === "left" ? sc.x : anchorX === "right" ? sc.x + sc.w - nw : sc.x + (sc.w - nw) / 2;
        ny = anchorY === "top" ? sc.y : anchorY === "bottom" ? sc.y + sc.h - nh : sc.y + (sc.h - nh) / 2;
      };

      switch (dragging.mode) {
        case "move":
          nx = sc.x + dxi;
          ny = sc.y + dyi;
          break;
        case "e": grow(dxi, 0, "left", "center"); break;
        case "w": grow(-dxi, 0, "right", "center"); break;
        case "s": grow(0, dyi, "center", "top"); break;
        case "n": grow(0, -dyi, "center", "bottom"); break;
        case "se": grow(dxi, dyi, "left", "top"); break;
        case "sw": grow(-dxi, dyi, "right", "top"); break;
        case "ne": grow(dxi, -dyi, "left", "bottom"); break;
        case "nw": grow(-dxi, -dyi, "right", "bottom"); break;
      }

      const clamped = clampCropInImage({ x: nx, y: ny, w: nw, h: nh }, img.naturalWidth, img.naturalHeight, r);
      cropRef.current = clamped;
      setCrop(clamped);
      renderRef.current();
    },
    [dragging]
  );

  const handlePointerUp = useCallback(() => {
    setDragging(null);
  }, []);

  /* Wheel zoom keeps the point under the cursor stationary, and never
     zooms out further than "image fits the canvas" (zoom = 1). */
  const applyZoom = useCallback((nextZoom: number, focus?: { x: number; y: number }) => {
    const img = imgRef.current;
    const canvas = canvasRef.current;
    if (!img || !canvas) return;
    const cw = canvas.width;
    const ch = canvas.height;
    const nz = Math.max(1, Math.min(8, nextZoom));
    const prev = zoomRef.current;
    if (focus) {
      // Scale the pan offset from the stage centre by zPrev/zNew so the
      // focused canvas point keeps mapping to the same image pixel.
      const fx = focus.x - cw / 2;
      const fy = focus.y - ch / 2;
      panRef.current = {
        x: fx - ((fx - panRef.current.x) * nz) / prev,
        y: fy - ((fy - panRef.current.y) * nz) / prev,
      };
    }
    zoomRef.current = nz;
    setZoom(nz);
    panRef.current = clampPan(panRef.current, cw, ch, img.naturalWidth, img.naturalHeight, nz);
    setPan(panRef.current);
    renderRef.current();
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handler = (e: WheelEvent) => {
      e.preventDefault();
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const focus = {
        x: (e.clientX - rect.left) * (canvas.width / rect.width),
        y: (e.clientY - rect.top) * (canvas.height / rect.height),
      };
      applyZoom(zoomRef.current * Math.exp(-e.deltaY * 0.0016), focus);
    };
    el.addEventListener("wheel", handler, { passive: false });
    return () => el.removeEventListener("wheel", handler);
  }, [applyZoom, image]);

  const handleFile = useCallback((file: File) => {
    if (!file) return;
    if (!isImageFile(file)) {
      setError("Choose an image file, such as PNG, JPEG or WebP.");
      trackToolEvent("processing_error", "cropper");
      return;
    }
    setError("");
    loadImage(file, (img) => {
      trackToolEvent("upload_accepted", "cropper");
      setImage(img);
    }, () => {
      setError("This image could not be decoded. Try PNG, JPEG or WebP.");
      trackToolEvent("processing_error", "cropper");
    });
  }, [loadImage]);

  const handleRatioChange = useCallback((newRatio: number | null) => {
    setRatio(newRatio);
    const img = imgRef.current;
    const cur = cropRef.current;
    if (!img || !cur) { renderRef.current(); return; }
    const cx = cur.x + cur.w / 2;
    const cy = cur.y + cur.h / 2;
    let nw: number, nh: number;
    if (newRatio === null) {
      nw = cur.w; nh = cur.h;
    } else {
      const area = cur.w * cur.h;
      nw = Math.sqrt(area * newRatio);
      nh = nw / newRatio;
    }
    const clamped = clampCropInImage({ x: cx - nw / 2, y: cy - nh / 2, w: nw, h: nh }, img.naturalWidth, img.naturalHeight, newRatio);
    cropRef.current = clamped;
    setCrop(clamped);
    renderRef.current();
  }, []);

  const handleExport = useCallback(async () => {
    if (!imgRef.current || !cropRef.current || !canvasRef.current) return;
    setError("");
    try {
      const img = imgRef.current;
      const region = toSourceRegion(cropRef.current, img.naturalWidth, img.naturalHeight);
      const blob = await cropImage(img, region, expFormat, expQuality);
      trackToolEvent("processing_success", "cropper", expFormat);
      downloadImage(blob, "cropped");
      trackToolEvent("download", "cropper", expFormat);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Crop export failed.");
      trackToolEvent("processing_error", "cropper", expFormat);
    }
  }, [expFormat, expQuality]);

  const outputSize = crop && image ? toSourceRegion(crop, image.naturalWidth, image.naturalHeight) : null;

  return (
    <div className="max-w-[1200px] w-full mx-auto px-3 sm:px-4 md:px-5 py-4 sm:py-6">
      {!image && (
        <ToolPageHeader
          title="Free Online Photo Cropper"
          description="Select a region and export its original pixels. PNG and WebP keep transparency, JPEG adds a white background, and nothing is uploaded."
        />
      )}

      {error && (
        <p role="alert" className="mx-auto mb-4 max-w-[680px] rounded-2xl border border-[var(--danger)]/25 bg-[var(--danger)]/10 px-4 py-3 text-sm text-[var(--danger)]">{error}</p>
      )}

      {!image ? (
        <div className="mx-auto w-full max-w-[660px] pb-10">
          <UploadComposer
            showSamples
            inputRef={fileInputRef}
            accept="image/*"
            onFiles={(files) => { if (files[0]) handleFile(files[0]); }}
            title="Upload a photo to crop"
            hint="PNG, JPG or WebP · drag the handles to choose your crop"
          />
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-6 items-start pt-2 pb-12 tool-workspace">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:max-w-[700px] flex-1 tool-preview self-start"
          >
            <div
              ref={containerRef}
              className="relative mx-auto lg:max-w-[calc(100dvh-112px)] aspect-square overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-stage)] will-change-transform"
              onPointerDown={handleCanvasPointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              style={{ touchAction: "none" }}
            >
              <canvas ref={canvasRef} width={700} height={700} className="h-full w-full bg-[#0a0e18]" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-[280px] flex flex-col gap-3"
          >
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <div className="setting-label mb-2.5">Aspect ratio</div>
              <div className="flex flex-wrap gap-1">
                {RATIOS.map((r) => (
                  <button key={r.label} onClick={() => handleRatioChange(r.value)}
                    className={`text-[0.875rem] font-bold px-2 py-1 rounded-sm border transition-all cursor-pointer ${
                      ratio === r.value
                        ? "bg-[var(--accent)]/10 border-[var(--accent)]/30 text-[var(--accent)]"
                        : "bg-transparent border-[var(--border-subtle)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                    }`}
                  >{r.label}</button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <div className="setting-label mb-2.5">Zoom</div>
              <div className="flex items-center gap-2 mb-1.5">
                <button onClick={() => applyZoom(zoomRef.current - 0.25)}
                  aria-label="Zoom out"
                  className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-[var(--hover)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]">-</button>
                <input type="range" aria-label="Crop zoom" min={100} max={800} step={5} value={Math.round(zoom * 100)}
                  onChange={(e) => applyZoom(Number(e.target.value) / 100)}
                  className="min-w-0 flex-1" />
                <button onClick={() => applyZoom(zoomRef.current + 0.25)}
                  aria-label="Zoom in"
                  className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-[var(--hover)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]">+</button>
              </div>
              <div className="text-center text-[0.875rem] text-[var(--text-tertiary)] font-semibold">{Math.round(zoom * 100)}%</div>
            </div>

            {crop && outputSize && (
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                <div className="text-sm text-[var(--text-tertiary)]">Export size: <strong className="text-[var(--accent)]">{outputSize.w} x {outputSize.h} px</strong></div>
                <div className="mt-1 text-[13px] leading-relaxed text-[var(--text-tertiary)]">Drag crop handles to adjust. Pan the background to reposition.</div>
              </div>
            )}

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <div className="setting-label mb-2.5">Export</div>
              <div className="flex gap-1 mb-2">
                {(["jpeg", "png", "webp"] as const).map((f) => (
                  <button key={f} onClick={() => setExpFormat(f)}
                    className={`h-9 flex-1 rounded-full border text-[13px] font-medium transition-colors cursor-pointer ${
                      expFormat === f
                        ? "bg-[var(--accent)]/10 border-[var(--accent)]/30 text-[var(--accent)]"
                        : "bg-transparent border-[var(--border-subtle)] text-[var(--text-tertiary)] hover:border-[var(--border)]"
                    }`}
                  >{f.toUpperCase()}</button>
                ))}
              </div>
              {expFormat !== "png" && (
                <>
                  <div className="mb-1.5 flex items-center justify-between text-[13px] text-[var(--text-secondary)]">
                    <span>Quality</span>
                    <span>{expQuality}%</span>
                  </div>
                  <input type="range" min={10} max={100} value={expQuality}
                    onChange={(e) => setExpQuality(Number(e.target.value))}
                    className="w-full mb-2" />
                </>
              )}
              <button onClick={handleExport}
                className="h-11 w-full rounded-full bg-[var(--primary)] text-sm font-semibold text-[var(--primary-fg)] transition-colors hover:bg-[var(--primary-hover)]">
                Export Crop
              </button>
            </div>

            <button onClick={() => { clearImage(); setImage(null); setCrop(null); setRatio(null); setError(""); setDragging(null); }}
              className="h-10 w-full rounded-full text-[13px] font-medium text-[var(--text-tertiary)] transition-colors hover:bg-[var(--danger)]/10 hover:text-[var(--danger)]">
              Upload New Image
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
