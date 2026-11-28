export interface EnhanceOptions {
  autoLevels: boolean;
  clarity: number; // 0 to 100
  brightness: number; // -100 to 100
  contrast: number; // -100 to 100
  saturation: number; // -100 to 100
  denoise: number; // 0 to 100
}

export type PresetKey = "auto" | "clarity" | "vivid" | "subtle" | "custom";

export const ENHANCE_PRESETS: Record<Exclude<PresetKey, "custom">, EnhanceOptions> = {
  auto: {
    autoLevels: true,
    clarity: 45,
    brightness: 4,
    contrast: 12,
    saturation: 15,
    denoise: 10,
  },
  clarity: {
    autoLevels: false,
    clarity: 80,
    brightness: 0,
    contrast: 15,
    saturation: 5,
    denoise: 0,
  },
  vivid: {
    autoLevels: true,
    clarity: 40,
    brightness: 5,
    contrast: 18,
    saturation: 35,
    denoise: 5,
  },
  subtle: {
    autoLevels: true,
    clarity: 25,
    brightness: 2,
    contrast: 6,
    saturation: 8,
    denoise: 15,
  },
};

export interface EnhanceResult {
  canvas: HTMLCanvasElement;
  width: number;
  height: number;
}

/**
 * Auto-levels dynamic range expansion:
 * Analyzes luminosity histogram and stretches low and high percentiles
 * across full 0-255 dynamic range.
 */
function applyAutoLevels(data: Uint8ClampedArray, width: number, height: number, clipPercent = 0.5) {
  const totalPixels = width * height;
  if (totalPixels === 0) return;

  const histogram = new Uint32Array(256);
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] === 0) continue;
    const lum = Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]);
    histogram[lum]++;
  }

  const clipCount = Math.floor((totalPixels * clipPercent) / 100);
  let minLum = 0;
  let count = 0;
  for (let i = 0; i < 256; i++) {
    count += histogram[i];
    if (count > clipCount) {
      minLum = i;
      break;
    }
  }

  let maxLum = 255;
  count = 0;
  for (let i = 255; i >= 0; i--) {
    count += histogram[i];
    if (count > clipCount) {
      maxLum = i;
      break;
    }
  }

  if (maxLum <= minLum) return;

  const range = maxLum - minLum;
  const lut = new Uint8Array(256);
  for (let i = 0; i < 256; i++) {
    const stretched = ((i - minLum) * 255) / range;
    lut[i] = Math.max(0, Math.min(255, Math.round(stretched)));
  }

  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] === 0) continue;
    data[i] = lut[data[i]];
    data[i + 1] = lut[data[i + 1]];
    data[i + 2] = lut[data[i + 2]];
  }
}

/**
 * Clarity & unsharp mask (high-pass edge micro-contrast).
 */
function applyClarity(data: Uint8ClampedArray, width: number, height: number, amount: number) {
  if (amount <= 0 || width < 3 || height < 3) return;

  const factor = amount / 100;
  const src = new Uint8ClampedArray(data);
  const w4 = width * 4;

  for (let y = 1; y < height - 1; y++) {
    const rowOffset = y * w4;
    const prevRow = rowOffset - w4;
    const nextRow = rowOffset + w4;

    for (let x = 1; x < width - 1; x++) {
      const idx = rowOffset + (x * 4);
      if (src[idx + 3] === 0) continue;

      // 3x3 box blur average for low-frequency base
      const rBlur =
        (src[prevRow + (x - 1) * 4] + src[prevRow + x * 4] + src[prevRow + (x + 1) * 4] +
         src[rowOffset + (x - 1) * 4] + src[idx] + src[rowOffset + (x + 1) * 4] +
         src[nextRow + (x - 1) * 4] + src[nextRow + x * 4] + src[nextRow + (x + 1) * 4]) / 9;

      const gBlur =
        (src[prevRow + (x - 1) * 4 + 1] + src[prevRow + x * 4 + 1] + src[prevRow + (x + 1) * 4 + 1] +
         src[rowOffset + (x - 1) * 4 + 1] + src[idx + 1] + src[rowOffset + (x + 1) * 4 + 1] +
         src[nextRow + (x - 1) * 4 + 1] + src[nextRow + x * 4 + 1] + src[nextRow + (x + 1) * 4 + 1]) / 9;

      const bBlur =
        (src[prevRow + (x - 1) * 4 + 2] + src[prevRow + x * 4 + 2] + src[prevRow + (x + 1) * 4 + 2] +
         src[rowOffset + (x - 1) * 4 + 2] + src[idx + 2] + src[rowOffset + (x + 1) * 4 + 2] +
         src[nextRow + (x - 1) * 4 + 2] + src[nextRow + x * 4 + 2] + src[nextRow + (x + 1) * 4 + 2]) / 9;

      // High pass difference multiplied by factor
      const diffR = src[idx] - rBlur;
      const diffG = src[idx + 1] - gBlur;
      const diffB = src[idx + 2] - bBlur;

      data[idx] = Math.max(0, Math.min(255, src[idx] + diffR * factor * 1.5));
      data[idx + 1] = Math.max(0, Math.min(255, src[idx + 1] + diffG * factor * 1.5));
      data[idx + 2] = Math.max(0, Math.min(255, src[idx + 2] + diffB * factor * 1.5));
    }
  }
}

/**
 * Adjust brightness, contrast, and saturation.
 */
function applyToneAdjustments(
  data: Uint8ClampedArray,
  brightness: number,
  contrast: number,
  saturation: number
) {
  if (brightness === 0 && contrast === 0 && saturation === 0) return;

  const bOffset = (brightness / 100) * 128; // -128 to +128
  // Contrast factor: 1.0 is neutral
  const cFactor = (contrast + 100) / 100;
  // Saturation factor: 1.0 is neutral
  const sFactor = (saturation + 100) / 100;

  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] === 0) continue;

    let r = data[i];
    let g = data[i + 1];
    let b = data[i + 2];

    // Brightness
    if (brightness !== 0) {
      r += bOffset;
      g += bOffset;
      b += bOffset;
    }

    // Contrast: centered around mid-gray 128
    if (contrast !== 0) {
      r = (r - 128) * cFactor + 128;
      g = (g - 128) * cFactor + 128;
      b = (b - 128) * cFactor + 128;
    }

    // Saturation
    if (saturation !== 0) {
      const gray = 0.299 * r + 0.587 * g + 0.114 * b;
      r = gray + (r - gray) * sFactor;
      g = gray + (g - gray) * sFactor;
      b = gray + (b - gray) * sFactor;
    }

    data[i] = Math.max(0, Math.min(255, r));
    data[i + 1] = Math.max(0, Math.min(255, g));
    data[i + 2] = Math.max(0, Math.min(255, b));
  }
}

/**
 * Subtle edge-preserving smoothing / noise reduction.
 */
function applySubtleDenoise(data: Uint8ClampedArray, width: number, height: number, strength: number) {
  if (strength <= 0 || width < 3 || height < 3) return;

  const factor = Math.min(0.5, (strength / 100) * 0.5);
  const src = new Uint8ClampedArray(data);
  const w4 = width * 4;

  for (let y = 1; y < height - 1; y++) {
    const rowOffset = y * w4;
    for (let x = 1; x < width - 1; x++) {
      const idx = rowOffset + (x * 4);
      if (src[idx + 3] === 0) continue;

      const r = src[idx];
      const g = src[idx + 1];
      const b = src[idx + 2];

      const rAvg =
        (src[idx - 4] + src[idx + 4] + src[idx - w4] + src[idx + w4]) / 4;
      const gAvg =
        (src[idx - 4 + 1] + src[idx + 4 + 1] + src[idx - w4 + 1] + src[idx + w4 + 1]) / 4;
      const bAvg =
        (src[idx - 4 + 2] + src[idx + 4 + 2] + src[idx - w4 + 2] + src[idx + w4 + 2]) / 4;

      // Only blend if color difference is below noise threshold (preserves true edges)
      const diff = Math.abs(r - rAvg) + Math.abs(g - gAvg) + Math.abs(b - bAvg);
      if (diff < 45) {
        data[idx] = r * (1 - factor) + rAvg * factor;
        data[idx + 1] = g * (1 - factor) + gAvg * factor;
        data[idx + 2] = b * (1 - factor) + bAvg * factor;
      }
    }
  }
}

export async function enhanceImage(
  image: HTMLImageElement,
  options: EnhanceOptions
): Promise<EnhanceResult> {
  const w = image.naturalWidth;
  const h = image.naturalHeight;

  if (w < 1 || h < 1) throw new Error("This image has no decoded pixels.");
  if (w * h > 40000000 || w > 16384 || h > 16384) {
    throw new Error("Output exceeds browser memory limits (max 40 MP or 16,384px per side).");
  }

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not initialize canvas context.");

  ctx.drawImage(image, 0, 0, w, h);

  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;

  // 1. Subtle denoise first to avoid amplifying noise
  if (options.denoise > 0) {
    applySubtleDenoise(data, w, h, options.denoise);
  }

  // 2. Auto levels dynamic range stretch
  if (options.autoLevels) {
    applyAutoLevels(data, w, h);
  }

  // 3. Brightness, Contrast & Saturation
  applyToneAdjustments(data, options.brightness, options.contrast, options.saturation);

  // 4. Clarity / Unsharp mask last for crisp pop
  if (options.clarity > 0) {
    applyClarity(data, w, h, options.clarity);
  }

  ctx.putImageData(imageData, 0, 0);

  return { canvas, width: w, height: h };
}
