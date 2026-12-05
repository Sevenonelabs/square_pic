import { CanvasEncodingError, canvasBlob } from "./image-export";

export function formatBytes(bytes: number, decimals = 2) {
  if (bytes <= 0) return "0 Bytes";
  const i = Math.min(3, Math.floor(Math.log(bytes) / Math.log(1024)));
  return `${parseFloat((bytes / 1024 ** i).toFixed(Math.max(0, decimals)))} ${["Bytes", "KB", "MB", "GB"][i]}`;
}

export function truncateMiddle(str: string, maxLength = 16) {
  if (str.length <= maxLength) return str;
  const mid = Math.floor(maxLength / 2) - 1;
  return str.substring(0, mid) + "..." + str.substring(str.length - mid);
}

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("This image could not be decoded. Try PNG, JPEG or WebP."));
    img.src = src;
  });
}

async function searchQuality(canvas: HTMLCanvasElement, mime: string, target: number): Promise<Blob | null> {
  const highest = await canvasBlob(canvas, mime, 0.95);
  if (highest.size <= target) return highest;
  let best = await canvasBlob(canvas, mime, 0.05);
  if (best.size > target) return null;
  let low = 0.05, high = 0.95;
  // Each midpoint depends on the previous encode result.
  for (let i = 0; i < 8; i++) {
    const quality = (low + high) / 2;
    const blob = await canvasBlob(canvas, mime, quality);
    if (blob.size <= target) { best = blob; low = quality; }
    else high = quality;
  }
  return best;
}

export interface FileItem {
  id: string; name: string; size: number; src: string;
  previewSrc?: string | null;
  isExample?: boolean;
  status: "ready" | "compressing" | "done" | "error";
  compressedBlob: Blob | null; newSize: number | null;
  width?: number; height?: number; error?: string;
}

export type CompressionSettings = {
  mode: "slider" | "size";
  sliderQuality: number;
  targetFormat: "jpeg" | "webp";
  targetSizeValue: number;
  targetSizeUnit: "KB" | "MB";
};

function drawImage(canvas: HTMLCanvasElement, img: HTMLImageElement, width: number, height: number, whiteBackground = false) {
  // Release the previous backing store before allocating at new dimensions.
  canvas.width = 0;
  canvas.height = height;
  canvas.width = width;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new CanvasEncodingError("Image is too large for this browser.");
  if (whiteBackground) {
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, width, height);
  }
  ctx.drawImage(img, 0, 0, width, height);
}

export async function createCompressorPreview(src: string): Promise<string | null> {
  const img = await loadImage(src);
  const canvas = document.createElement("canvas");
  try {
    const scale = Math.min(1, 384 / Math.max(img.naturalWidth, img.naturalHeight));
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));
    drawImage(canvas, img, width, height);
    const preview = canvas.toDataURL("image/webp", 0.8);
    return preview === "data:," ? null : preview;
  } finally {
    canvas.width = 0;
    canvas.height = 0;
    img.removeAttribute("src");
  }
}

export async function compressFile(
  src: string, { mode, sliderQuality, targetFormat, targetSizeValue, targetSizeUnit }: CompressionSettings
): Promise<{ blob: Blob; size: number; width: number; height: number }> {
  const target = targetSizeValue * (targetSizeUnit === "MB" ? 1048576 : 1024);
  if (mode === "size" && (!Number.isFinite(target) || target <= 0)) {
    throw new Error("Enter a target size greater than zero.");
  }
  const img = await loadImage(src);
  const mime = `image/${targetFormat}`;
  const canvas = document.createElement("canvas");
  let width = img.naturalWidth;
  let height = img.naturalHeight;
  try {
    while (true) {
      try {
        drawImage(canvas, img, width, height, targetFormat === "jpeg");
        const blob = mode === "slider"
          ? await canvasBlob(canvas, mime, sliderQuality / 100)
          : await searchQuality(canvas, mime, target);
        if (blob) return { blob, size: blob.size, width, height };
      } catch (error) {
        // Target size mode can retry when the browser cannot encode this canvas size.
        if (mode === "slider" || !(error instanceof CanvasEncodingError) || (width === 1 && height === 1)) throw error;
      }
      if (width === 1 && height === 1) {
        throw new Error("This target is too small for a valid image. Choose a larger size.");
      }
      width = Math.max(1, Math.floor(width * 0.8));
      height = Math.max(1, Math.floor(height * 0.8));
    }
  } finally {
    canvas.width = 0;
    canvas.height = 0;
    img.removeAttribute("src");
  }
}
