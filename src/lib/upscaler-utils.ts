export interface UpscaleResult {
  canvas: HTMLCanvasElement;
  width: number;
  height: number;
  originalWidth: number;
  originalHeight: number;
  scale: number;
}

export type SharpenLevel = "off" | "subtle" | "crisp" | "ultra";

export const SHARPEN_AMOUNTS: Record<SharpenLevel, number> = {
  off: 0,
  subtle: 0.35,
  crisp: 0.65,
  ultra: 1.0,
};

export function calculate4KScale(ow: number, oh: number): { scale: number; width: number; height: number; isAlready4K: boolean } {
  const maxDim = Math.max(ow, oh);
  if (maxDim >= 3840) {
    return { scale: 1, width: ow, height: oh, isAlready4K: true };
  }
  const scale = 3840 / maxDim;
  return {
    scale,
    width: Math.round(ow * scale),
    height: Math.round(oh * scale),
    isAlready4K: false,
  };
}

export function upscaleLimit(width: number, height: number, scale: number) {
  if (width < 1 || height < 1) return "This image has no decoded pixels.";
  if (!Number.isFinite(scale) || scale < 1 || scale > 8) {
    return "The maximum enlargement is 8×. For 4K, start with a long edge of at least 480 px or choose 2×, 3× or 4× instead.";
  }
  const w = Math.round(width * scale);
  const h = Math.round(height * scale);
  if (w * h > 40_000_000 || w > 16_384 || h > 16_384) {
    return "Output exceeds 40 million pixels or 16,384 px per side. Choose a lower scale or start with a smaller image.";
  }
  return null;
}

function sharpenCanvas(canvas: HTMLCanvasElement, amount: number) {
  if (amount <= 0) return;
  const ctx = canvas.getContext("2d")!;
  const w = canvas.width;
  const h = canvas.height;
  const imageData = ctx.getImageData(0, 0, w, h);
  const src = new Uint8ClampedArray(imageData.data);
  const dst = imageData.data;

  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const idx = (y * w + x) * 4;
      if (src[idx + 3] === 0) continue;

      const ri =
        src[idx - w * 4 - 4] + src[idx - w * 4] + src[idx - w * 4 + 4] +
        src[idx - 4] + src[idx] + src[idx + 4] +
        src[idx + w * 4 - 4] + src[idx + w * 4] + src[idx + w * 4 + 4];
      const gi =
        src[idx - w * 4 - 4 + 1] + src[idx - w * 4 + 1] + src[idx - w * 4 + 4 + 1] +
        src[idx - 4 + 1] + src[idx + 1] + src[idx + 4 + 1] +
        src[idx + w * 4 - 4 + 1] + src[idx + w * 4 + 1] + src[idx + w * 4 + 4 + 1];
      const bi =
        src[idx - w * 4 - 4 + 2] + src[idx - w * 4 + 2] + src[idx - w * 4 + 4 + 2] +
        src[idx - 4 + 2] + src[idx + 2] + src[idx + 4 + 2] +
        src[idx + w * 4 - 4 + 2] + src[idx + w * 4 + 2] + src[idx + w * 4 + 4 + 2];

      dst[idx] = Math.max(0, Math.min(255, src[idx] + amount * (src[idx] - ri / 9)));
      dst[idx + 1] = Math.max(0, Math.min(255, src[idx + 1] + amount * (src[idx + 1] - gi / 9)));
      dst[idx + 2] = Math.max(0, Math.min(255, src[idx + 2] + amount * (src[idx + 2] - bi / 9)));
    }
  }

  ctx.putImageData(imageData, 0, 0);
}

export async function upscaleImage(
  image: HTMLImageElement,
  scale: number,
  sharpen: boolean | number | SharpenLevel = true
): Promise<UpscaleResult> {
  const ow = image.naturalWidth;
  const oh = image.naturalHeight;
  const nw = Math.round(ow * scale);
  const nh = Math.round(oh * scale);

  const limit = upscaleLimit(ow, oh, scale);
  if (limit) throw new Error(limit);
  const canvas = document.createElement("canvas");
  canvas.width = nw;
  canvas.height = nh;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not create the upscaled image. Try a smaller image.");

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  ctx.drawImage(image, 0, 0, nw, nh);

  let sharpenAmount = 0;
  if (typeof sharpen === "boolean") {
    sharpenAmount = sharpen ? 0.65 : 0;
  } else if (typeof sharpen === "number") {
    sharpenAmount = sharpen;
  } else if (sharpen in SHARPEN_AMOUNTS) {
    sharpenAmount = SHARPEN_AMOUNTS[sharpen];
  }

  if (sharpenAmount > 0) {
    sharpenCanvas(canvas, sharpenAmount);
  }

  return { canvas, width: nw, height: nh, originalWidth: ow, originalHeight: oh, scale };
}
