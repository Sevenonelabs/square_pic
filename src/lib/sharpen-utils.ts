export interface SharpenOptions {
  amount: number; // 0 to 250 (%)
  radius: number; // 1 to 5 (px)
  threshold: number; // 0 to 50 (noise gate)
}

export type SharpenPresetKey = "camera-blur" | "soft-scans" | "text-clarity" | "subtle-pop" | "custom";

export const SHARPEN_PRESETS: Record<Exclude<SharpenPresetKey, "custom">, SharpenOptions> = {
  "camera-blur": {
    amount: 130,
    radius: 2,
    threshold: 4,
  },
  "soft-scans": {
    amount: 95,
    radius: 1,
    threshold: 3,
  },
  "text-clarity": {
    amount: 180,
    radius: 1,
    threshold: 1,
  },
  "subtle-pop": {
    amount: 60,
    radius: 1,
    threshold: 6,
  },
};

export interface SharpenResult {
  canvas: HTMLCanvasElement;
  width: number;
  height: number;
}

/**
 * Fast box blur pass (separable 1D horizontal + 1D vertical passes for O(N * radius) efficiency)
 */
function boxBlurRGBA(
  src: Uint8ClampedArray,
  dst: Uint8ClampedArray,
  w: number,
  h: number,
  radius: number
) {
  const tmp = new Float32Array(w * h * 4);
  const w4 = w * 4;

  // Horizontal pass
  for (let y = 0; y < h; y++) {
    const row = y * w4;
    for (let x = 0; x < w; x++) {
      let rSum = 0, gSum = 0, bSum = 0, aSum = 0;
      let count = 0;

      const minX = Math.max(0, x - radius);
      const maxX = Math.min(w - 1, x + radius);

      for (let ix = minX; ix <= maxX; ix++) {
        const idx = row + ix * 4;
        rSum += src[idx];
        gSum += src[idx + 1];
        bSum += src[idx + 2];
        aSum += src[idx + 3];
        count++;
      }

      const outIdx = row + x * 4;
      tmp[outIdx] = rSum / count;
      tmp[outIdx + 1] = gSum / count;
      tmp[outIdx + 2] = bSum / count;
      tmp[outIdx + 3] = aSum / count;
    }
  }

  // Vertical pass
  for (let x = 0; x < w; x++) {
    const colOffset = x * 4;
    for (let y = 0; y < h; y++) {
      let rSum = 0, gSum = 0, bSum = 0, aSum = 0;
      let count = 0;

      const minY = Math.max(0, y - radius);
      const maxY = Math.min(h - 1, y + radius);

      for (let iy = minY; iy <= maxY; iy++) {
        const idx = iy * w4 + colOffset;
        rSum += tmp[idx];
        gSum += tmp[idx + 1];
        bSum += tmp[idx + 2];
        aSum += tmp[idx + 3];
        count++;
      }

      const outIdx = y * w4 + colOffset;
      dst[outIdx] = Math.round(rSum / count);
      dst[outIdx + 1] = Math.round(gSum / count);
      dst[outIdx + 2] = Math.round(bSum / count);
      dst[outIdx + 3] = Math.round(aSum / count);
    }
  }
}

/**
 * Apply unsharp mask with Amount, Radius, and Threshold (Noise Gate).
 */
export function applyUnsharpMask(
  srcData: Uint8ClampedArray,
  w: number,
  h: number,
  options: SharpenOptions
): Uint8ClampedArray {
  const { amount, radius, threshold } = options;
  if (amount <= 0) return new Uint8ClampedArray(srcData);

  const factor = amount / 100;
  const blurred = new Uint8ClampedArray(srcData.length);
  boxBlurRGBA(srcData, blurred, w, h, Math.max(1, Math.min(5, Math.round(radius))));

  const out = new Uint8ClampedArray(srcData);

  for (let i = 0; i < srcData.length; i += 4) {
    if (srcData[i + 3] === 0) continue; // Skip fully transparent pixels

    const diffR = srcData[i] - blurred[i];
    const diffG = srcData[i + 1] - blurred[i + 1];
    const diffB = srcData[i + 2] - blurred[i + 2];

    // High pass magnitude check against threshold noise gate
    const mag = Math.max(Math.abs(diffR), Math.abs(diffG), Math.abs(diffB));
    if (mag >= threshold) {
      out[i] = Math.max(0, Math.min(255, srcData[i] + diffR * factor));
      out[i + 1] = Math.max(0, Math.min(255, srcData[i + 1] + diffG * factor));
      out[i + 2] = Math.max(0, Math.min(255, srcData[i + 2] + diffB * factor));
    }
  }

  return out;
}

export async function processSharpen(
  image: HTMLImageElement,
  options: SharpenOptions
): Promise<SharpenResult> {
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

  const imgData = ctx.getImageData(0, 0, w, h);
  const sharpenedBytes = applyUnsharpMask(imgData.data, w, h, options);
  imgData.data.set(sharpenedBytes);

  ctx.putImageData(imgData, 0, 0);

  return { canvas, width: w, height: h };
}
