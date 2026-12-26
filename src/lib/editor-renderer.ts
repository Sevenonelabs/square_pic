// Canvas render pipeline — ported from main.js:944-1040

export interface EditorState {
  image: HTMLImageElement | null;
  mode: "blur" | "solid" | "transparent" | "crop";
  blurAmount: number;
  paddingPercent: number;
  imageScale: number;
  // Fractions of the output frame, independent of display resolution.
  offsetX?: number;
  offsetY?: number;
  cornerRadius: number;
  backgroundColor: string;
  targetWidth: number;
  targetHeight: number;
}

export const MAX_EXPORT_EDGE = 4096;

export function getExportDimensions(state: EditorState, maxSize = MAX_EXPORT_EDGE) {
  const width = state.targetWidth || Math.max(state.image?.width || 0, state.image?.height || 0);
  const height = state.targetHeight || width;
  const scale = Math.min(1, maxSize / Math.max(1, width, height));
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)), limited: scale < 1 };
}

export function imagePlacement(state: EditorState, width: number, height: number) {
  const image = state.image!;
  const crop = state.mode === "crop";
  const fit = crop ? Math.max : Math.min;
  const padding = crop ? 1 : 1 - state.paddingPercent / 50;
  const scale = fit(width / image.width, height / image.height) * padding
    * Math.max(crop ? 100 : 50, state.imageScale) / 100;
  const dw = image.width * scale;
  const dh = image.height * scale;
  // Keep the center reachable in fit modes and prevent gaps in crop mode.
  const clamp = (value: number, ratio: number) => {
    const limit = crop ? Math.max(0, (ratio - 1) / 2) : 0.5;
    return Math.min(limit, Math.max(-limit, value));
  };
  return {
    dw, dh,
    offsetX: clamp(state.offsetX ?? 0, dw / width),
    offsetY: clamp(state.offsetY ?? 0, dh / height),
  };
}

export function renderToCanvas(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  state: EditorState,
  outputWidth?: number,
  outputHeight?: number
) {
  const {
    image,
    mode,
    blurAmount,
    cornerRadius,
    backgroundColor,
    targetWidth,
    targetHeight,
  } = state;

  if (!image) return;

  const hasPreset = targetWidth > 0 && targetHeight > 0;
  const nativeW = hasPreset ? targetWidth : Math.max(image.width, image.height);
  const nativeH = hasPreset ? targetHeight : nativeW;
  const canvasW = outputWidth ?? nativeW;
  const canvasH = outputHeight ?? nativeH;

  if (canvas.width !== canvasW || canvas.height !== canvasH) {
    canvas.width = canvasW;
    canvas.height = canvasH;
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  const minDim = Math.min(canvasW, canvasH);
  const radiusPx = (cornerRadius / 100) * (minDim / 2);

  ctx.clearRect(0, 0, canvasW, canvasH);

  // Apply corner radius clip
  if (radiusPx > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(radiusPx, 0);
    ctx.arcTo(canvasW, 0, canvasW, radiusPx, radiusPx);
    ctx.arcTo(canvasW, canvasH, canvasW - radiusPx, canvasH, radiusPx);
    ctx.arcTo(0, canvasH, 0, canvasH - radiusPx, radiusPx);
    ctx.arcTo(0, 0, radiusPx, 0, radiusPx);
    ctx.closePath();
    ctx.clip();
  }

  if (mode === "blur") {
    ctx.filter = `blur(${blurAmount}px)`;
    const bgScale = Math.max(canvasW / image.width, canvasH / image.height);
    const bgW = image.width * bgScale;
    const bgH = image.height * bgScale;
    ctx.drawImage(image, (canvasW - bgW) / 2, (canvasH - bgH) / 2, bgW, bgH);
    ctx.filter = "none";
    ctx.fillStyle = "rgba(0,0,0,0.3)";
    ctx.fillRect(0, 0, canvasW, canvasH);
  } else if (mode === "solid") {
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, canvasW, canvasH);
  }

  const { dw, dh, offsetX, offsetY } = imagePlacement(state, canvasW, canvasH);
  const dx = (canvasW - dw) / 2 + offsetX * canvasW;
  const dy = (canvasH - dh) / 2 + offsetY * canvasH;

  ctx.drawImage(image, 0, 0, image.width, image.height, dx, dy, dw, dh);

  if (radiusPx > 0) ctx.restore();
}
