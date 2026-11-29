"use client";
import { isImageFile } from "@/lib/image-input";
import { useImageLoader } from "@/lib/use-image-loader";

import { useRef, useState, useCallback, useEffect } from "react";
import { canvasBlob, downloadImage } from "@/lib/image-export";
import { trackToolEvent } from "@/lib/analytics";
import { motion } from "motion/react";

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

const HANDLE_SIZE = 10;
const HANDLE_COORDS: [Handle, (c: { x: number; y: number; w: number; h: number }) => { x: number; y: number }][] = [
  ["nw", (c) => ({ x: c.x, y: c.y })],
  ["n", (c) => ({ x: c.x + c.w / 2, y: c.y })],
  ["ne", (c) => ({ x: c.x + c.w, y: c.y })],
  ["e", (c) => ({ x: c.x + c.w, y: c.y + c.h / 2 })],
  ["se", (c) => ({ x: c.x + c.w, y: c.y + c.h })],
  ["s", (c) => ({ x: c.x + c.w / 2, y: c.y + c.h })],
  ["sw", (c) => ({ x: c.x, y: c.y + c.h })],
  ["w", (c) => ({ x: c.x, y: c.y + c.h / 2 })],
];

function hitTestHandle(x: number, y: number, crop: { x: number; y: number; w: number; h: number }): Handle | null {
  const hs = HANDLE_SIZE;
  for (const [handle, getPos] of HANDLE_COORDS) {
    const pos = getPos(crop);
    if (Math.abs(x - pos.x) < hs && Math.abs(y - pos.y) < hs) {
      return handle;
    }
  }
  return null;
}

function isInsideCrop(x: number, y: number, crop: { x: number; y: number; w: number; h: number }): boolean {
  return x >= crop.x && x <= crop.x + crop.w && y >= crop.y && y <= crop.y + crop.h;
}

function getImageCanvasBounds(
  cw: number, ch: number,
  imgW: number, imgH: number,
  px: number, py: number, zoom: number
) {
  const scale = Math.min(cw / imgW, ch / imgH);
  const halfW = (imgW * scale * zoom) / 2;
  const halfH = (imgH * scale * zoom) / 2;
  return {
    left: cw / 2 - halfW + px,
    top: ch / 2 - halfH + py,
    right: cw / 2 + halfW + px,
    bottom: ch / 2 + halfH + py,
    scale,
  };
}

function clampCrop(
  r: { x: number; y: number; w: number; h: number },
  b: { left: number; top: number; right: number; bottom: number },
  cw: number, ch: number
) {
  const left = Math.max(0, b.left), top = Math.max(0, b.top);
  const right = Math.min(cw, b.right), bottom = Math.min(ch, b.bottom);
  const fit = Math.min(1, Math.max(1, right - left) / r.w, Math.max(1, bottom - top) / r.h);
  const w = Math.max(1, r.w * fit), h = Math.max(1, r.h * fit);
  const x = Math.max(left, Math.min(r.x, right - w));
  const y = Math.max(top, Math.min(r.y, bottom - h));
  return { x, y, w, h };
}

function sourceRegion(crop: { x: number; y: number; w: number; h: number }, bounds: ReturnType<typeof getImageCanvasBounds>, width: number, height: number, zoom: number) {
  const scale = bounds.scale * zoom;
  const x = Math.max(0, Math.min(width - 1, Math.round((crop.x - bounds.left) / scale)));
  const y = Math.max(0, Math.min(height - 1, Math.round((crop.y - bounds.top) / scale)));
  const w = Math.max(1, Math.min(width - x, Math.round(crop.w / scale)));
  const h = Math.max(1, Math.min(height - y, Math.round(crop.h / scale)));
  return { x, y, w, h };
}

export function CropperTool() {
  const { loadImage, clearImage } = useImageLoader();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [error, setError] = useState("");
  const [outputSize, setOutputSize] = useState({ width: 0, height: 0 });
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [crop, setCrop] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const [ratio, setRatio] = useState<number | null>(null);
  const [expFormat, setExpFormat] = useState<"jpeg" | "png" | "webp">("jpeg");
  const [expQuality, setExpQuality] = useState(90);

  const [dragging, setDragging] = useState<{
    mode: "pan" | Handle | "move";
    startX: number; startY: number;
    startPan: typeof pan;
    startCrop: typeof crop;
  } | null>(null);

  const imgRef = useRef(image);
  const cropRef = useRef(crop);
  const zoomRef = useRef(zoom);
  const panRef = useRef(pan);

  useEffect(() => { imgRef.current = image; }, [image]);
  useEffect(() => { cropRef.current = crop; }, [crop]);
  useEffect(() => { zoomRef.current = zoom; }, [zoom]);
  useEffect(() => { panRef.current = pan; }, [pan]);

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
        if (imgRef.current && cropRef.current && oldW > 0 && oldH > 0) {
          const oldBounds = getImageCanvasBounds(oldW, oldH, imgRef.current.naturalWidth, imgRef.current.naturalHeight, panRef.current.x, panRef.current.y, zoomRef.current);
          const nextScale = Math.min(targetW / imgRef.current.naturalWidth, targetH / imgRef.current.naturalHeight);
          const factor = nextScale / oldBounds.scale;
          panRef.current = { x: panRef.current.x * factor, y: panRef.current.y * factor };
          setPan(panRef.current);
          const nextBounds = getImageCanvasBounds(targetW, targetH, imgRef.current.naturalWidth, imgRef.current.naturalHeight, panRef.current.x, panRef.current.y, zoomRef.current);
          const c = cropRef.current;
          cropRef.current = clampCrop({ x: nextBounds.left + (c.x - oldBounds.left) * factor, y: nextBounds.top + (c.y - oldBounds.top) * factor, w: c.w * factor, h: c.h * factor }, nextBounds, targetW, targetH);
          setCrop(cropRef.current);
        }
        canvas.width = targetW;
        canvas.height = targetH;
        if (imgRef.current) renderRef.current();
      }
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(container);
    return () => ro.disconnect();
  }, [image]);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imgRef.current) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const img = imgRef.current;
    const cw = canvas.width;
    const ch = canvas.height;
    const c = cropRef.current;
    const z = zoomRef.current;
    const p = panRef.current;

    ctx.imageSmoothingEnabled = true;
    ctx.clearRect(0, 0, cw, ch);
    ctx.fillStyle = "#111";
    ctx.fillRect(0, 0, cw, ch);

    const imgW = img.naturalWidth;
    const imgH = img.naturalHeight;
    const scale = Math.min(cw / imgW, ch / imgH);

    const bounds = getImageCanvasBounds(cw, ch, imgW, imgH, p.x, p.y, z);
    ctx.drawImage(img, bounds.left, bounds.top, imgW * scale * z, imgH * scale * z);
    if (c) {
      const region = sourceRegion(c, bounds, imgW, imgH, z);
      setOutputSize((prev) => prev.width === region.w && prev.height === region.h ? prev : { width: region.w, height: region.h });
    }

    if (!c) return;

    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.fillRect(0, 0, cw, c.y);
    ctx.fillRect(0, c.y + c.h, cw, ch - c.y - c.h);
    ctx.fillRect(0, c.y, c.x, c.h);
    ctx.fillRect(c.x + c.w, c.y, cw - c.x - c.w, c.h);

    ctx.strokeStyle = "rgba(255,255,255,0.7)";
    ctx.lineWidth = 2;
    ctx.strokeRect(c.x, c.y, c.w, c.h);

    ctx.strokeStyle = "rgba(255,255,255,0.15)";
    ctx.lineWidth = 1;
    for (let i = 1; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(c.x + (c.w * i) / 3, c.y);
      ctx.lineTo(c.x + (c.w * i) / 3, c.y + c.h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(c.x, c.y + (c.h * i) / 3);
      ctx.lineTo(c.x + c.w, c.y + (c.h * i) / 3);
      ctx.stroke();
    }

    const hs = HANDLE_SIZE;
    for (const [, getPos] of HANDLE_COORDS) {
      const pos = getPos(c);
      ctx.fillStyle = "#fff";
      ctx.fillRect(pos.x - hs / 2, pos.y - hs / 2, hs, hs);
      ctx.strokeStyle = "#000";
      ctx.lineWidth = 1;
      ctx.strokeRect(pos.x - hs / 2, pos.y - hs / 2, hs, hs);
    }
    ctx.restore();
  }, []);

  const renderRef = useRef(render);

  useEffect(() => {
    if (!image || !canvasRef.current) return;
    const cw = canvasRef.current.width;
    const ch = canvasRef.current.height;
    const bounds = getImageCanvasBounds(cw, ch, image.naturalWidth, image.naturalHeight, 0, 0, 1);
    const initSize = Math.min(bounds.right - bounds.left, bounds.bottom - bounds.top) * 0.8;
    const newCrop = clampCrop({ x: (cw - initSize) / 2, y: (ch - initSize) / 2, w: initSize, h: initSize }, bounds, cw, ch);
    cropRef.current = newCrop;
    zoomRef.current = 1;
    panRef.current = { x: 0, y: 0 };
    setCrop(newCrop);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    renderRef.current();
  }, [image]);

  const clampCropAfterViewChange = useCallback(() => {
    if (!imgRef.current || !canvasRef.current || !cropRef.current) return;
    const cw = canvasRef.current.width;
    const ch = canvasRef.current.height;
    const scale = Math.min(cw / imgRef.current.naturalWidth, ch / imgRef.current.naturalHeight) * zoomRef.current;
    const maxPanX = Math.abs(cw - imgRef.current.naturalWidth * scale) / 2;
    const maxPanY = Math.abs(ch - imgRef.current.naturalHeight * scale) / 2;
    panRef.current = { x: Math.max(-maxPanX, Math.min(maxPanX, panRef.current.x)), y: Math.max(-maxPanY, Math.min(maxPanY, panRef.current.y)) };
    setPan(panRef.current);
    const bounds = getImageCanvasBounds(cw, ch, imgRef.current.naturalWidth, imgRef.current.naturalHeight, panRef.current.x, panRef.current.y, zoomRef.current);
    const clamped = clampCrop(cropRef.current, bounds, cw, ch);
    if (clamped.x !== cropRef.current.x || clamped.y !== cropRef.current.y ||
        clamped.w !== cropRef.current.w || clamped.h !== cropRef.current.h) {
      cropRef.current = clamped;
      setCrop(clamped);
    }
  }, []);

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
      if (!coords || !cropRef.current) {
        handlePointerDown(e, "pan");
        return;
      }
      const hit = hitTestHandle(coords.x, coords.y, cropRef.current);
      if (hit) { handlePointerDown(e, hit); return; }
      if (isInsideCrop(coords.x, coords.y, cropRef.current)) { handlePointerDown(e, "move"); return; }
      handlePointerDown(e, "pan");
    },
    [getCanvasCoords, handlePointerDown]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragging || !canvasRef.current) return;
      const canvas = canvasRef.current;
      const rect = canvas.getBoundingClientRect();
      const csx = canvas.width / rect.width;
      const csy = canvas.height / rect.height;
      const cw = canvas.width;
      const ch = canvas.height;
      const z = zoomRef.current;
      const dx = (e.clientX - dragging.startX) * csx;
      const dy = (e.clientY - dragging.startY) * csy;

      if (dragging.mode === "pan") {
        const nx = dragging.startPan.x + (e.clientX - dragging.startX) * csx;
        const ny = dragging.startPan.y + (e.clientY - dragging.startY) * csy;
        panRef.current = { x: nx, y: ny };
        setPan(panRef.current);
        clampCropAfterViewChange();
        renderRef.current();
        return;
      }

      const sc = dragging.startCrop;
      if (!sc) return;
      let nx = sc.x, ny = sc.y, nw = sc.w, nh = sc.h;

      if (dragging.mode === "move") {
        nx = sc.x + dx;
        ny = sc.y + dy;
      } else if (dragging.mode === "e") {
        nw = Math.max(20, sc.w + dx);
        if (ratio !== null) { nh = nw / ratio; }
      } else if (dragging.mode === "w") {
        nw = Math.max(20, sc.w - dx);
        nx = sc.x + sc.w - nw;
        if (ratio !== null) { nh = nw / ratio; }
      } else if (dragging.mode === "s") {
        nh = Math.max(20, sc.h + dy);
        if (ratio !== null) { nw = nh * ratio; }
      } else if (dragging.mode === "n") {
        nh = Math.max(20, sc.h - dy);
        ny = sc.y + sc.h - nh;
        if (ratio !== null) { nw = nh * ratio; }
      } else if (dragging.mode === "se") {
        nw = Math.max(20, sc.w + dx);
        nh = Math.max(20, sc.h + dy);
        if (ratio !== null) {
          const dominant = Math.max(nw / ratio, nh);
          nw = dominant * ratio; nh = dominant;
        }
      } else if (dragging.mode === "sw") {
        nw = Math.max(20, sc.w - dx);
        nx = sc.x + sc.w - nw;
        nh = Math.max(20, sc.h + dy);
        if (ratio !== null) {
          const dominant = Math.max(nw / ratio, nh);
          nw = dominant * ratio; nh = dominant;
          nx = sc.x + sc.w - nw;
        }
      } else if (dragging.mode === "ne") {
        nw = Math.max(20, sc.w + dx);
        nh = Math.max(20, sc.h - dy);
        ny = sc.y + sc.h - nh;
        if (ratio !== null) {
          const dominant = Math.max(nw / ratio, nh);
          nw = dominant * ratio; nh = dominant;
          ny = sc.y + sc.h - nh;
        }
      } else if (dragging.mode === "nw") {
        nw = Math.max(20, sc.w - dx);
        nx = sc.x + sc.w - nw;
        nh = Math.max(20, sc.h - dy);
        ny = sc.y + sc.h - nh;
        if (ratio !== null) {
          const dominant = Math.max(nw / ratio, nh);
          nw = dominant * ratio; nh = dominant;
          nx = sc.x + sc.w - nw;
          ny = sc.y + sc.h - nh;
        }
      }

      const image_ = imgRef.current;
      if (image_) {
        const bounds = getImageCanvasBounds(
          cw, ch,
          image_.naturalWidth, image_.naturalHeight,
          panRef.current.x, panRef.current.y, z
        );
        const clamped = clampCrop({ x: nx, y: ny, w: nw, h: nh }, bounds, cw, ch);
        cropRef.current = clamped;
        setCrop(clamped);
      } else {
        nw = Math.max(20, Math.min(nw, cw - nx));
        nh = Math.max(20, Math.min(nh, ch - ny));
        nx = Math.max(0, Math.min(nx, cw - nw));
        ny = Math.max(0, Math.min(ny, ch - nh));
        const result = { x: nx, y: ny, w: nw, h: nh };
        cropRef.current = result;
        setCrop(result);
      }
      renderRef.current();
    },
    [dragging, ratio, clampCropAfterViewChange]
  );

  const handlePointerUp = useCallback(() => {
    setDragging(null);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handler = (e: WheelEvent) => {
      e.preventDefault();
      const nz = Math.max(0.1, Math.min(10, zoomRef.current - e.deltaY * 0.002));
      zoomRef.current = nz;
      setZoom(nz);
      clampCropAfterViewChange();
      renderRef.current();
    };
    el.addEventListener("wheel", handler, { passive: false });
    return () => el.removeEventListener("wheel", handler);
  }, [clampCropAfterViewChange, image]);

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
    if (!cropRef.current || !canvasRef.current || !imgRef.current || newRatio === null) {
      renderRef.current();
      return;
    }
    const cw = canvasRef.current.width;
    const ch = canvasRef.current.height;
    const cur = cropRef.current;
    const cx = cur.x + cur.w / 2;
    const cy = cur.y + cur.h / 2;
    const area = cur.w * cur.h;
    let newW = Math.sqrt(area * newRatio);
    let newH = newW / newRatio;
    if (newW > cw) { newW = cw; newH = cw / newRatio; }
    if (newH > ch) { newH = ch; newW = ch * newRatio; }
    let newX = cx - newW / 2;
    let newY = cy - newH / 2;
    newX = Math.max(0, Math.min(newX, cw - newW));
    newY = Math.max(0, Math.min(newY, ch - newH));
    const bounds = getImageCanvasBounds(
      cw, ch,
      imgRef.current.naturalWidth, imgRef.current.naturalHeight,
      panRef.current.x, panRef.current.y, zoomRef.current
    );
    const clamped = clampCrop({ x: newX, y: newY, w: newW, h: newH }, bounds, cw, ch);
    cropRef.current = clamped;
    setCrop(clamped);
    renderRef.current();
  }, []);

  const handleExport = useCallback(async () => {
    if (!imgRef.current || !cropRef.current || !canvasRef.current) return;
    setError("");
    try {
      const img = imgRef.current;
      const bounds = getImageCanvasBounds(canvasRef.current.width, canvasRef.current.height, img.naturalWidth, img.naturalHeight, panRef.current.x, panRef.current.y, zoomRef.current);
      const region = sourceRegion(cropRef.current, bounds, img.naturalWidth, img.naturalHeight, zoomRef.current);
      const out = document.createElement("canvas");
      out.width = region.w; out.height = region.h;
      const ctx = out.getContext("2d");
      if (!ctx) throw new Error("Could not create the cropped image.");
      if (expFormat === "jpeg") { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, out.width, out.height); }
      ctx.drawImage(img, region.x, region.y, region.w, region.h, 0, 0, region.w, region.h);
      const blob = await canvasBlob(out, `image/${expFormat}`, expQuality / 100);
      trackToolEvent("processing_success", "cropper", expFormat);
      downloadImage(blob, "cropped");
      trackToolEvent("download", "cropper", expFormat);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Crop export failed.");
      trackToolEvent("processing_error", "cropper", expFormat);
    }
  }, [expFormat, expQuality]);

  return (
    <div className="max-w-[1200px] w-full mx-auto px-3 sm:px-4 md:px-5 py-4 sm:py-6">
      <motion.div
        initial={{ opacity: 0.99 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.015)] p-3 sm:p-4 mb-3 sm:mb-4 shrink-0"
      >
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/20 to-transparent" />
        <h1 className="text-[1.35rem] sm:text-[1.65rem] font-extrabold tracking-tight mb-1 leading-snug">Free Online Photo Cropper</h1>
        <p className="text-xs sm:text-[0.92rem] text-[#8d9aaa] max-w-[600px] leading-relaxed line-clamp-2 sm:line-clamp-none">Select a region and export its original pixels. Cropping does not enlarge the image. PNG and WebP preserve transparency; JPEG adds white.</p>
      </motion.div>

      {error && <p role="alert" className="text-xs sm:text-sm text-[#f43f5e] mb-2 shrink-0">{error}</p>}
      {!image ? (
        <div className="flex flex-col items-center justify-center gap-3 py-4 sm:py-6 max-w-xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); handleFile(e.dataTransfer.files[0]); }}
            className="w-full max-w-[380px] mx-auto border-2 border-dashed border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.015)] rounded-xl py-3 px-4 text-center cursor-pointer transition-all hover:border-[var(--accent)] hover:bg-[var(--accent)]/5 flex flex-col items-center justify-center gap-1.5"
          >
            <div className="w-8 h-8 mx-auto flex items-center justify-center rounded-lg bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]">
              <svg aria-hidden="true" className="w-4 h-4 text-[var(--accent)] opacity-80" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.58-4.58a1 1 0 011.41 0L11 12m0 0l2.59-2.59a1 1 0 011.41 0L20 16m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-xs sm:text-sm font-bold mb-0">Drop image or <span className="text-[var(--accent)] underline">browse</span></p>
            <p className="text-[0.7rem] text-[#8d9aaa] mb-0">100% Client-Side • JPG, PNG, WebP</p>
            <input ref={fileInputRef} type="file" hidden accept="image/*" onChange={(e) => e.target.files && handleFile(e.target.files[0])} />
          </motion.div>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-6 items-start pt-2 pb-12">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:max-w-[700px] flex-1 lg:sticky lg:top-[calc(var(--site-header)+12px)] self-start"
          >
            <div
              ref={containerRef}
              className="relative bg-[#0a0c12] border border-[rgba(255,255,255,0.10)] overflow-hidden aspect-square will-change-transform"
              onPointerDown={handleCanvasPointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              style={{ touchAction: "none" }}
            >
              <canvas ref={canvasRef} width={700} height={700} className="w-full h-full" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-[280px] flex flex-col gap-3"
          >
            <div className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-lg p-4">
              <div className="text-[0.875rem] tracking-[0.12em] uppercase font-bold text-[#8d9aaa] mb-2.5">Aspect Ratio</div>
              <div className="flex flex-wrap gap-1">
                {RATIOS.map((r) => (
                  <button key={r.label} onClick={() => handleRatioChange(r.value)}
                    className={`text-[0.875rem] font-bold px-2 py-1 rounded-sm border transition-all cursor-pointer ${
                      ratio === r.value
                        ? "bg-[var(--accent)]/10 border-[var(--accent)]/20 text-[var(--accent)]"
                        : "bg-transparent border-[rgba(255,255,255,0.06)] text-[#8d9aaa] hover:text-[#e6edf5]"
                    }`}
                  >{r.label}</button>
                ))}
              </div>
            </div>

            <div className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-lg p-4">
              <div className="text-[0.875rem] tracking-[0.12em] uppercase font-bold text-[#8d9aaa] mb-2.5">Zoom</div>
              <div className="flex items-center gap-2 mb-1.5">
                <button onClick={() => {
                  const nz = Math.max(0.1, zoomRef.current - 0.2);
                  zoomRef.current = nz; setZoom(nz);
                  clampCropAfterViewChange(); renderRef.current();
                }}
                  className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.06)] text-[#8d9aaa] w-7 h-7 rounded-md cursor-pointer hover:text-[#e6edf5] transition-all text-sm flex items-center justify-center">-</button>
                <input type="range" aria-label="Crop zoom" min={10} max={1000} value={Math.round(zoom * 100)}
                  onChange={(e) => {
                    const nz = Number(e.target.value) / 100;
                    zoomRef.current = nz; setZoom(nz);
                    clampCropAfterViewChange(); renderRef.current();
                  }}
                  className="min-w-0 flex-1" />
                <button onClick={() => {
                  const nz = Math.min(10, zoomRef.current + 0.2);
                  zoomRef.current = nz; setZoom(nz);
                  clampCropAfterViewChange(); renderRef.current();
                }}
                  className="bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.06)] text-[#8d9aaa] w-7 h-7 rounded-md cursor-pointer hover:text-[#e6edf5] transition-all text-sm flex items-center justify-center">+</button>
              </div>
              <div className="text-center text-[0.875rem] text-[#8d9aaa] font-semibold">{Math.round(zoom * 100)}%</div>
            </div>

            {crop && (
              <div className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-lg p-3">
                <div className="text-[0.875rem] text-[#8d9aaa]">Export size: <strong className="text-[var(--accent)]">{outputSize.width} x {outputSize.height} px</strong></div>
                <div className="text-[0.875rem] text-[#8d9aaa] mt-0.5">Original source pixels. Pan the background or drag crop handles. No resizing.</div>
              </div>
            )}

            <div className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-lg p-4">
              <div className="text-[0.875rem] tracking-[0.12em] uppercase font-bold text-[#8d9aaa] mb-2.5">Export</div>
              <div className="flex gap-1 mb-2">
                {(["jpeg", "png", "webp"] as const).map((f) => (
                  <button key={f} onClick={() => setExpFormat(f)}
                    className={`flex-1 text-[0.875rem] font-bold px-1 py-1.5 rounded-sm border transition-all cursor-pointer ${
                      expFormat === f
                        ? "bg-[var(--accent)]/10 border-[var(--accent)]/20 text-[var(--accent)]"
                        : "bg-transparent border-[rgba(255,255,255,0.06)] text-[#8d9aaa] hover:border-[rgba(255,255,255,0.10)]"
                    }`}
                  >{f.toUpperCase()}</button>
                ))}
              </div>
              {expFormat !== "png" && (
                <>
                  <div className="flex items-center justify-between text-[0.875rem] text-[#8d9aaa] mb-1.5">
                    <span>Quality</span>
                    <span>{expQuality}%</span>
                  </div>
                  <input type="range" min={10} max={100} value={expQuality}
                    onChange={(e) => setExpQuality(Number(e.target.value))}
                    className="w-full mb-2" />
                </>
              )}
              <button onClick={handleExport}
                className="w-full bg-[var(--accent)] text-black border-none py-2.5 rounded-lg font-extrabold text-sm cursor-pointer transition-all hover:brightness-110 active:brightness-125 shadow-[0_4px_20px_var(--accent-glow)]">
                Export Crop
              </button>
            </div>

            <button onClick={() => { clearImage(); setImage(null); setCrop(null); setRatio(null); setError(""); setDragging(null); }}
              className="w-full bg-transparent border border-[rgba(255,255,255,0.06)] text-[#8d9aaa] py-2 rounded-lg text-sm font-semibold cursor-pointer hover:text-[#f43f5e] hover:border-[rgba(244,63,94,0.2)] transition-all">
              Upload New Image
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
