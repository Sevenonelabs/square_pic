export interface PixelArtOptions {
  scale: number;
  showGrid?: boolean;
  gridColor?: string;
  gridOpacity?: number;
  background?: "transparent" | "dark" | "light" | "custom";
  backgroundColor?: string;
}

export const PIXEL_SCALE_PRESETS = [
  { label: "2x", scale: 2, desc: "Subtle 2x integer scale" },
  { label: "4x", scale: 4, desc: "Crisp 4x sprite scale" },
  { label: "8x", scale: 8, desc: "Retina 8x icon upscale" },
  { label: "16x", scale: 16, desc: "16x Ultra-crisp hero asset" },
] as const;

/**
 * Renders a source image onto a canvas using nearest-neighbor scaling
 * (imageSmoothingEnabled = false) to preserve razor-sharp pixel edges.
 */
export function renderPixelArtCanvas(
  source: HTMLImageElement | HTMLCanvasElement,
  options: PixelArtOptions
): HTMLCanvasElement {
  const scale = Math.max(1, Math.min(64, options.scale));
  const targetWidth = Math.round(source.width * scale);
  const targetHeight = Math.round(source.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return canvas;

  // Render background if specified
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
  // Fallbacks for older browsers
  (ctx as unknown as { mozImageSmoothingEnabled?: boolean }).mozImageSmoothingEnabled = false;
  (ctx as unknown as { webkitImageSmoothingEnabled?: boolean }).webkitImageSmoothingEnabled = false;
  (ctx as unknown as { msImageSmoothingEnabled?: boolean }).msImageSmoothingEnabled = false;

  ctx.drawImage(source, 0, 0, targetWidth, targetHeight);

  // Optional pixel grid overlay
  if (options.showGrid && scale >= 3) {
    const gridColor = options.gridColor || "#ffffff";
    const opacity = options.gridOpacity !== undefined ? options.gridOpacity : 0.2;
    ctx.strokeStyle = gridColor;
    ctx.globalAlpha = opacity;
    ctx.lineWidth = 1;

    ctx.beginPath();
    // Vertical grid lines
    for (let x = 0; x <= targetWidth; x += scale) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, targetHeight);
    }
    // Horizontal grid lines
    for (let y = 0; y <= targetHeight; y += scale) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(targetWidth, y + 0.5);
    }
    ctx.stroke();
    ctx.globalAlpha = 1.0;
  }

  return canvas;
}

/**
 * Renders a blurry standard bicubic/bilinear scaling to demonstrate
 * why nearest-neighbor is required for pixel art in the comparison slider.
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

  // Standard smooth interpolation (causes blur on pixel art)
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(source, 0, 0, targetWidth, targetHeight);

  return canvas;
}

/**
 * Creates a built-in retro 32x32 RPG pixel art sprite (Magic Potion / Crystal Shield)
 * for instant one-click demonstration without requiring an image upload.
 */
export function createSamplePixelArtSprite(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 32;
  canvas.height = 32;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  // 32x32 Retro Potion Bottle Sprite
  ctx.clearRect(0, 0, 32, 32);

  // Helper to draw a pixel block
  const p = (x: number, y: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, 1, 1);
  };

  const rect = (x: number, y: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };

  // Cork stopper
  rect(13, 3, 6, 4, "#92400e");
  rect(14, 2, 4, 2, "#b45309");
  rect(14, 4, 2, 2, "#d97706"); // highlight

  // Glass neck
  rect(12, 7, 8, 3, "#1e293b");
  rect(13, 8, 6, 2, "#64748b");
  rect(13, 8, 2, 2, "#94a3b8"); // glass shine

  // Bottle body outline
  rect(9, 10, 14, 1, "#0f172a");
  rect(7, 11, 2, 4, "#0f172a");
  rect(23, 11, 2, 4, "#0f172a");
  rect(5, 15, 2, 10, "#0f172a");
  rect(25, 15, 2, 10, "#0f172a");
  rect(7, 25, 2, 3, "#0f172a");
  rect(23, 25, 2, 3, "#0f172a");
  rect(9, 28, 14, 2, "#0f172a");

  // Magic Potion Fluid Fill (Deep Cyan / Emerald glow)
  rect(9, 11, 14, 4, "#0284c7");
  rect(7, 15, 18, 10, "#0369a1");
  rect(9, 25, 14, 3, "#075985");

  // Liquid internal gradient & glow
  rect(11, 16, 10, 7, "#06b6d4");
  rect(13, 18, 6, 4, "#22d3ee");
  rect(14, 19, 4, 2, "#a5f3fc"); // glowing core

  // Bubbles
  p(10, 18, "#cffafe");
  p(19, 16, "#cffafe");
  p(12, 22, "#cffafe");
  p(21, 21, "#cffafe");

  // Glass reflection / highlights on left edge
  rect(8, 13, 2, 3, "#ffffff");
  rect(6, 16, 2, 8, "#e0f2fe");
  p(8, 24, "#e0f2fe");

  // Star sparkle outside bottle
  p(26, 7, "#fbbf24");
  p(27, 6, "#fef08a");
  p(27, 8, "#fef08a");
  p(28, 7, "#fbbf24");

  return canvas;
}
