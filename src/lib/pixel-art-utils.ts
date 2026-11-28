import JSZip from "jszip";

export interface PixelArtOptions {
  scale: number;
  showGrid?: boolean;
  gridColor?: string;
  gridOpacity?: number;
  background?: "transparent" | "dark" | "light" | "custom";
  backgroundColor?: string;
  // Retro effects & transforms
  scanlines?: boolean;
  scanlineOpacity?: number;
  outline?: boolean;
  outlineColor?: string;
  flipH?: boolean;
  flipV?: boolean;
  rotation?: number; // 0, 90, 180, 270
}

export interface ExtractedColor {
  hex: string;
  count: number;
  percent: number;
  r: number;
  g: number;
  b: number;
  a: number;
  isDark: boolean;
}

export const PIXEL_SCALE_PRESETS = [
  { label: "2x", scale: 2, desc: "Subtle 2x integer scale" },
  { label: "4x", scale: 4, desc: "Crisp 4x sprite scale" },
  { label: "8x", scale: 8, desc: "Retina 8x icon upscale" },
  { label: "16x", scale: 16, desc: "16x Ultra-crisp hero asset" },
] as const;

/**
 * Extracts unique colors and frequency distribution from a pixel art sprite.
 */
export function extractSpritePalette(
  source: HTMLImageElement | HTMLCanvasElement,
  maxColors = 64
): ExtractedColor[] {
  const canvas = document.createElement("canvas");
  canvas.width = source.width;
  canvas.height = source.height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];

  ctx.drawImage(source, 0, 0);
  const imgData = ctx.getImageData(0, 0, source.width, source.height);
  const data = imgData.data;
  const totalPixels = source.width * source.height;

  const colorMap = new Map<string, { count: number; r: number; g: number; b: number; a: number }>();

  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3];
    if (a < 10) continue; // ignore transparent pixels
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const hex = `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase()}`;

    const existing = colorMap.get(hex);
    if (existing) {
      existing.count++;
    } else {
      colorMap.set(hex, { count: 1, r, g, b, a });
    }
  }

  const results: ExtractedColor[] = [];
  colorMap.forEach((val, hex) => {
    const lum = 0.299 * val.r + 0.587 * val.g + 0.114 * val.b;
    results.push({
      hex,
      count: val.count,
      percent: Math.round((val.count / totalPixels) * 1000) / 10,
      r: val.r,
      g: val.g,
      b: val.b,
      a: val.a,
      isDark: lum < 128,
    });
  });

  results.sort((a, b) => b.count - a.count);
  return results.slice(0, maxColors);
}

/**
 * Renders a source image onto a canvas using nearest-neighbor scaling
 * with optional transforms, pixel outlines, and retro CRT scanlines.
 */
export function renderPixelArtCanvas(
  source: HTMLImageElement | HTMLCanvasElement,
  options: PixelArtOptions
): HTMLCanvasElement {
  const scale = Math.max(1, Math.min(64, options.scale));
  const rot = (options.rotation || 0) % 360;
  const isRotated90or270 = rot === 90 || rot === 270;

  const origW = isRotated90or270 ? source.height : source.width;
  const origH = isRotated90or270 ? source.width : source.height;

  const targetWidth = Math.round(origW * scale);
  const targetHeight = Math.round(origH * scale);

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return canvas;

  // Background fill
  if (options.background === "dark") {
    ctx.fillStyle = "#0c1017";
    ctx.fillRect(0, 0, targetWidth, targetHeight);
  } else if (options.background === "light") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, targetWidth, targetHeight);
  } else if (options.background === "custom" && options.backgroundColor) {
    ctx.fillStyle = options.backgroundColor;
    ctx.fillRect(0, 0, targetWidth, targetHeight);
  }

  // Turn off all image smoothing / interpolation
  ctx.imageSmoothingEnabled = false;
  (ctx as unknown as { mozImageSmoothingEnabled?: boolean }).mozImageSmoothingEnabled = false;
  (ctx as unknown as { webkitImageSmoothingEnabled?: boolean }).webkitImageSmoothingEnabled = false;
  (ctx as unknown as { msImageSmoothingEnabled?: boolean }).msImageSmoothingEnabled = false;

  ctx.save();

  // Handle transforms (rotation & flips)
  ctx.translate(targetWidth / 2, targetHeight / 2);
  if (rot !== 0) {
    ctx.rotate((rot * Math.PI) / 180);
  }
  const scaleX = options.flipH ? -1 : 1;
  const scaleY = options.flipV ? -1 : 1;
  ctx.scale(scaleX, scaleY);

  const drawW = Math.round(source.width * scale);
  const drawH = Math.round(source.height * scale);

  // Optional Retro 1px Outline Effect
  if (options.outline && scale >= 2) {
    const outlineColor = options.outlineColor || "#000000";
    const outlineThickness = scale; // 1 original pixel thickness
    const outlineOffsets = [
      [-outlineThickness, 0],
      [outlineThickness, 0],
      [0, -outlineThickness],
      [0, outlineThickness],
    ];

    const tintCanvas = document.createElement("canvas");
    tintCanvas.width = drawW;
    tintCanvas.height = drawH;
    const tCtx = tintCanvas.getContext("2d");
    if (tCtx) {
      tCtx.imageSmoothingEnabled = false;
      tCtx.drawImage(source, 0, 0, drawW, drawH);
      tCtx.globalCompositeOperation = "source-in";
      tCtx.fillStyle = outlineColor;
      tCtx.fillRect(0, 0, drawW, drawH);

      for (const [ox, oy] of outlineOffsets) {
        ctx.drawImage(tintCanvas, -drawW / 2 + ox, -drawH / 2 + oy);
      }
    }
  }

  ctx.drawImage(source, -drawW / 2, -drawH / 2, drawW, drawH);
  ctx.restore();

  // Optional pixel grid overlay
  if (options.showGrid && scale >= 3) {
    const gridColor = options.gridColor || "#ffffff";
    const opacity = options.gridOpacity !== undefined ? options.gridOpacity : 0.2;
    ctx.strokeStyle = gridColor;
    ctx.globalAlpha = opacity;
    ctx.lineWidth = 1;

    ctx.beginPath();
    for (let x = 0; x <= targetWidth; x += scale) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, targetHeight);
    }
    for (let y = 0; y <= targetHeight; y += scale) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(targetWidth, y + 0.5);
    }
    ctx.stroke();
    ctx.globalAlpha = 1.0;
  }

  // Optional CRT Scanlines Filter
  if (options.scanlines) {
    const scanOpacity = options.scanlineOpacity !== undefined ? options.scanlineOpacity : 0.25;
    ctx.fillStyle = "#000000";
    ctx.globalAlpha = scanOpacity;
    const scanStep = Math.max(2, Math.round(scale / 2));
    for (let y = 0; y < targetHeight; y += scanStep * 2) {
      ctx.fillRect(0, y, targetWidth, scanStep);
    }
    ctx.globalAlpha = 1.0;
  }

  return canvas;
}

/**
 * Renders blurry bicubic comparison canvas.
 */
export function renderBicubicCanvas(
  source: HTMLImageElement | HTMLCanvasElement,
  scale: number,
  background: PixelArtOptions["background"] = "transparent",
  backgroundColor?: string
): HTMLCanvasElement {
  const targetWidth = Math.round(source.width * scale);
  const targetHeight = Math.round(source.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  if (background === "dark") {
    ctx.fillStyle = "#0c1017";
    ctx.fillRect(0, 0, targetWidth, targetHeight);
  } else if (background === "light") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, targetWidth, targetHeight);
  } else if (background === "custom" && backgroundColor) {
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, targetWidth, targetHeight);
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(source, 0, 0, targetWidth, targetHeight);

  return canvas;
}

/**
 * Creates a complete ZIP archive containing standard game engine icon/sprite sizes
 * (1x, 2x, 4x, 8x, 16x) with nearest-neighbor scaling.
 */
export async function generateAssetPackZip(
  source: HTMLImageElement | HTMLCanvasElement,
  baseName: string,
  format: "png" | "webp" = "png"
): Promise<Blob> {
  const zip = new JSZip();
  const scales = [1, 2, 4, 8, 16];
  const mimeType = format === "webp" ? "image/webp" : "image/png";

  for (const s of scales) {
    const c = renderPixelArtCanvas(source, { scale: s, background: "transparent" });
    const blob = await new Promise<Blob | null>((resolve) => c.toBlob(resolve, mimeType, 1.0));
    if (blob) {
      const fileName = `${baseName}-${c.width}x${c.height}-${s}x.${format}`;
      zip.file(fileName, blob);
    }
  }

  return await zip.generateAsync({ type: "blob" });
}

/**
 * Sample 1: 32x32 Fantasy Magic Potion
 */
export function createSamplePixelArtSprite(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  ctx.clearRect(0, 0, 32, 32);
  const p = (x: number, y: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, 1, 1);
  };
  const rect = (x: number, y: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };

  // Cork
  rect(13, 3, 6, 4, "#92400e");
  rect(14, 2, 4, 2, "#b45309");
  rect(14, 4, 2, 2, "#d97706");

  // Neck
  rect(12, 7, 8, 3, "#1e293b");
  rect(13, 8, 6, 2, "#64748b");
  rect(13, 8, 2, 2, "#94a3b8");

  // Outline
  rect(9, 10, 14, 1, "#0f172a");
  rect(7, 11, 2, 4, "#0f172a");
  rect(23, 11, 2, 4, "#0f172a");
  rect(5, 15, 2, 10, "#0f172a");
  rect(25, 15, 2, 10, "#0f172a");
  rect(7, 25, 2, 3, "#0f172a");
  rect(23, 25, 2, 3, "#0f172a");
  rect(9, 28, 14, 2, "#0f172a");

  // Liquid
  rect(9, 11, 14, 4, "#0284c7");
  rect(7, 15, 18, 10, "#0369a1");
  rect(9, 25, 14, 3, "#075985");
  rect(11, 16, 10, 7, "#06b6d4");
  rect(13, 18, 6, 4, "#22d3ee");
  rect(14, 19, 4, 2, "#a5f3fc");

  // Bubbles
  p(10, 18, "#cffafe");
  p(19, 16, "#cffafe");
  p(12, 22, "#cffafe");
  p(21, 21, "#cffafe");

  // Highlights
  rect(8, 13, 2, 3, "#ffffff");
  rect(6, 16, 2, 8, "#e0f2fe");
  p(8, 24, "#e0f2fe");

  // Sparkles
  p(26, 7, "#fbbf24");
  p(27, 6, "#fef08a");
  p(27, 8, "#fef08a");
  p(28, 7, "#fbbf24");

  return canvas;
}

/**
 * Sample 2: 24x24 Retro RPG Knight Hero
 */
export function createKnightSampleSprite(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 24;
  canvas.height = 24;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  ctx.clearRect(0, 0, 24, 24);
  const p = (x: number, y: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, 1, 1);
  };
  const rect = (x: number, y: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };

  // Helmet plume (crimson)
  rect(10, 2, 4, 2, "#ef4444");
  rect(9, 3, 2, 2, "#dc2626");
  p(14, 3, "#b91c1c");

  // Helmet steel
  rect(8, 5, 8, 5, "#64748b");
  rect(9, 4, 6, 2, "#94a3b8");
  // Visor slit
  rect(9, 7, 6, 1, "#0f172a");
  p(10, 7, "#38bdf8"); // glowing eyes

  // Shoulders & Armor
  rect(6, 10, 12, 6, "#475569");
  rect(8, 10, 8, 5, "#334155");
  rect(10, 11, 4, 3, "#64748b"); // chest crest

  // Shield (left hand)
  rect(4, 11, 3, 7, "#eab308");
  rect(5, 12, 1, 5, "#facc15");
  p(5, 14, "#ca8a04");

  // Sword (right hand)
  rect(18, 7, 2, 7, "#e2e8f0");
  rect(17, 14, 4, 1, "#d97706"); // hilt
  rect(18, 15, 2, 2, "#78350f"); // grip

  // Belt & Legs
  rect(9, 16, 6, 1, "#78350f");
  rect(8, 17, 3, 4, "#1e293b");
  rect(13, 17, 3, 4, "#1e293b");

  // Boots
  rect(7, 21, 4, 2, "#0f172a");
  rect(13, 21, 4, 2, "#0f172a");

  return canvas;
}

/**
 * Sample 3: 16x16 Retro Gold Coin
 */
export function createCoinSampleSprite(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  ctx.clearRect(0, 0, 16, 16);
  const p = (x: number, y: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, 1, 1);
  };
  const rect = (x: number, y: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };

  // Outer circle border
  rect(5, 1, 6, 1, "#78350f");
  rect(3, 2, 10, 1, "#78350f");
  rect(2, 3, 12, 10, "#78350f");
  rect(3, 13, 10, 1, "#78350f");
  rect(5, 14, 6, 1, "#78350f");

  // Gold body fill
  rect(5, 2, 6, 1, "#eab308");
  rect(3, 3, 10, 10, "#eab308");
  rect(5, 13, 6, 1, "#ca8a04");

  // Inner beveled ridge
  rect(4, 4, 8, 8, "#facc15");
  rect(5, 5, 6, 6, "#ca8a04");
  rect(6, 6, 4, 4, "#eab308");

  // Star / Diamond center symbol
  p(7, 6, "#fef08a");
  p(8, 6, "#fef08a");
  rect(6, 7, 4, 2, "#ffffff");
  p(7, 9, "#fef08a");
  p(8, 9, "#fef08a");

  // Specular gleam (top left)
  p(4, 3, "#ffffff");
  p(3, 4, "#ffffff");
  p(5, 2, "#ffffff");

  return canvas;
}
