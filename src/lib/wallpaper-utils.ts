// Wallpaper Presets and High-Quality 4K Wallpaper Canvas Renderer

export interface WallpaperPreset {
  id: string;
  name: string;
  category: "desktop" | "ultrawide" | "mobile";
  width: number;
  height: number;
  aspectRatio: string;
  description: string;
}

export const WALLPAPER_PRESETS: WallpaperPreset[] = [
  // Desktop 16:9 and Standard
  { id: "4k-uhd", name: "4K UHD (3840 × 2160)", category: "desktop", width: 3840, height: 2160, aspectRatio: "16:9", description: "Standard 4K desktop monitor & TV" },
  { id: "2k-qhd", name: "2K QHD (2560 × 1440)", category: "desktop", width: 2560, height: 1440, aspectRatio: "16:9", description: "1440p gaming monitor & iMac" },
  { id: "full-hd", name: "Full HD (1920 × 1080)", category: "desktop", width: 1920, height: 1080, aspectRatio: "16:9", description: "Standard 1080p laptop & monitor" },
  { id: "4k-dci", name: "4K DCI (4096 × 2160)", category: "desktop", width: 4096, height: 2160, aspectRatio: "17:9", description: "Cinema 4K standard production ratio" },

  // Ultrawide & Multi-Monitor
  { id: "ultrawide-1440", name: "Ultrawide QHD (3440 × 1440)", category: "ultrawide", width: 3440, height: 1440, aspectRatio: "21:9", description: "34-inch curved ultrawide monitor" },
  { id: "super-ultrawide", name: "Super Ultrawide (5120 × 1440)", category: "ultrawide", width: 5120, height: 1440, aspectRatio: "32:9", description: "49-inch dual-QHD curved display" },
  { id: "dual-4k", name: "Dual 4K Setup (7680 × 2160)", category: "ultrawide", width: 7680, height: 2160, aspectRatio: "32:9", description: "Dual side-by-side 4K monitors" },
  { id: "dual-1080", name: "Dual 1080p (3840 × 1080)", category: "ultrawide", width: 3840, height: 1080, aspectRatio: "32:9", description: "Dual side-by-side 1080p screens" },

  // Mobile & Tablets
  { id: "iphone-pro-max", name: "iPhone 16 / 15 Pro Max (1290 × 2796)", category: "mobile", width: 1290, height: 2796, aspectRatio: "9:19.5", description: "Apple flagship OLED lock screen" },
  { id: "iphone-pro", name: "iPhone 16 / 15 / Pro (1179 × 2556)", category: "mobile", width: 1179, height: 2556, aspectRatio: "9:19.5", description: "Standard 6.1-inch iPhone OLED" },
  { id: "android-qhd", name: "Android QHD+ (1440 × 3200)", category: "mobile", width: 1440, height: 3200, aspectRatio: "9:20", description: "Samsung Galaxy & Google Pixel" },
  { id: "ipad-pro", name: "iPad Pro 12.9 (2048 × 2732)", category: "mobile", width: 2048, height: 2732, aspectRatio: "3:4", description: "Apple iPad Pro tablet retina display" },
];

export type WallpaperFitMode = "blur" | "crop" | "solid" | "stretch";

export interface WallpaperRenderOptions {
  width: number;
  height: number;
  fitMode: WallpaperFitMode;
  blurRadius: number; // 5 to 60px
  blurDarken: number; // 0 to 60% dark overlay
  solidColor: string;
  panX: number; // 0 to 100%
  panY: number; // 0 to 100%
}

export function renderWallpaperCanvas(
  img: HTMLImageElement,
  options: WallpaperRenderOptions
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(100, Math.min(8192, options.width));
  canvas.height = Math.max(100, Math.min(8192, options.height));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not initialize 2D canvas context");

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  const { width: targetW, height: targetH, fitMode } = options;
  const origW = img.naturalWidth || img.width;
  const origH = img.naturalHeight || img.height;

  if (fitMode === "stretch") {
    ctx.drawImage(img, 0, 0, targetW, targetH);
    return canvas;
  }

  if (fitMode === "crop") {
    // Cover the canvas while preserving aspect ratio, using panX and panY
    const scale = Math.max(targetW / origW, targetH / origH);
    const scaledW = origW * scale;
    const scaledH = origH * scale;

    const excessX = scaledW - targetW;
    const excessY = scaledH - targetH;

    const offsetX = -(excessX * (options.panX / 100));
    const offsetY = -(excessY * (options.panY / 100));

    ctx.drawImage(img, offsetX, offsetY, scaledW, scaledH);
    return canvas;
  }

  if (fitMode === "blur") {
    // Step 1: Draw blurred background covering canvas
    // Use an offscreen helper for smooth high-radius blur without edge halos
    const bgScale = Math.max(targetW / origW, targetH / origH);
    const bgW = origW * bgScale;
    const bgH = origH * bgScale;
    const bgX = (targetW - bgW) / 2;
    const bgY = (targetH - bgH) / 2;

    ctx.save();
    ctx.filter = `blur(${options.blurRadius}px) brightness(${100 - options.blurDarken * 0.5}%)`;
    // Slight overdraw (+40px) to prevent blurred edge bleed
    ctx.drawImage(img, bgX - 20, bgY - 20, bgW + 40, bgH + 40);
    ctx.restore();

    // Dark overlay tint so desktop icons stay legible
    if (options.blurDarken > 0) {
      ctx.fillStyle = `rgba(0, 0, 0, ${options.blurDarken / 100})`;
      ctx.fillRect(0, 0, targetW, targetH);
    }

    // Step 2: Draw centered sharp foreground image
    const fgScale = Math.min(targetW / origW, targetH / origH);
    const fgW = origW * fgScale;
    const fgH = origH * fgScale;
    const fgX = (targetW - fgW) / 2;
    const fgY = (targetH - fgH) / 2;

    // Optional soft drop shadow behind foreground image
    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
    ctx.shadowBlur = 32;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 8;
    ctx.drawImage(img, fgX, fgY, fgW, fgH);
    ctx.restore();

    return canvas;
  }

  if (fitMode === "solid") {
    // Fill solid background
    ctx.fillStyle = options.solidColor || "#050508";
    ctx.fillRect(0, 0, targetW, targetH);

    // Draw centered sharp foreground image
    const fgScale = Math.min(targetW / origW, targetH / origH);
    const fgW = origW * fgScale;
    const fgH = origH * fgScale;
    const fgX = (targetW - fgW) / 2;
    const fgY = (targetH - fgH) / 2;

    ctx.drawImage(img, fgX, fgY, fgW, fgH);
    return canvas;
  }

  return canvas;
}
