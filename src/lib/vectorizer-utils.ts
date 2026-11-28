import Bitmap from "./potrace/Bitmap.js";
import Point from "./potrace/Point.js";
import Path from "./potrace/Path.js";
import bitmapToPathList from "./potrace/bitmapToPathList.js";
import processPath from "./potrace/processPath.js";
import { calculateAutoThreshold } from "./potrace/imageDecoder.js";

export interface VectorizerOptions {
  mode: "monochrome" | "color";
  threshold: number; // 0-255, or -1 for auto Otsu
  invert: boolean;
  turdsize: number; // 0-100 (speckle filter)
  alphamax: number; // 0.0 - 1.34 (corner smoothness)
  optcurve: boolean;
  opttolerance: number; // 0.1 - 1.0
  fillColor: string;
  backgroundColor: string; // empty string for transparent
  colorCount: number; // for color mode: 2, 4, 8, 16
  scale: number;
}

export interface VectorResult {
  svgString: string;
  dataUrl: string;
  pathsCount: number;
  pointsCount: number;
  fileSizeBytes: number;
  width: number;
  height: number;
}

export const DEFAULT_VECTOR_OPTIONS: VectorizerOptions = {
  mode: "monochrome",
  threshold: -1, // Auto Otsu
  invert: false,
  turdsize: 2,
  alphamax: 1.0,
  optcurve: true,
  opttolerance: 0.2,
  fillColor: "#000000",
  backgroundColor: "", // Transparent
  colorCount: 4,
  scale: 1,
};

/**
 * Traces an array of Potrace paths into an SVG `<path d="...">` command string.
 */
function pathsToSvgPathData(pathList: Path[], scale = 1): { d: string; points: number } {
  let d = "";
  let totalPoints = 0;

  for (const path of pathList) {
    const curve = path.curve;
    if (!curve || !curve.c || !curve.n) continue;

    const n = curve.n;
    totalPoints += n;
    const lastIdx = (n - 1) * 3 + 2;
    if (!curve.c[lastIdx]) continue;

    const startX = (curve.c[lastIdx].x * scale).toFixed(2);
    const startY = (curve.c[lastIdx].y * scale).toFixed(2);
    d += `M${startX} ${startY} `;

    for (let i = 0; i < n; i++) {
      if (curve.tag[i] === "CURVE") {
        const c0 = curve.c[i * 3 + 0];
        const c1 = curve.c[i * 3 + 1];
        const c2 = curve.c[i * 3 + 2];
        if (c0 && c1 && c2) {
          d += `C ${(c0.x * scale).toFixed(2)} ${(c0.y * scale).toFixed(2)}, ` +
               `${(c1.x * scale).toFixed(2)} ${(c1.y * scale).toFixed(2)}, ` +
               `${(c2.x * scale).toFixed(2)} ${(c2.y * scale).toFixed(2)} `;
        }
      } else if (curve.tag[i] === "CORNER") {
        const c1 = curve.c[i * 3 + 1];
        const c2 = curve.c[i * 3 + 2];
        if (c1 && c2) {
          d += `L ${(c1.x * scale).toFixed(2)} ${(c1.y * scale).toFixed(2)} ` +
               `L ${(c2.x * scale).toFixed(2)} ${(c2.y * scale).toFixed(2)} `;
        }
      }
    }
    d += "Z ";
  }

  return { d: d.trim(), points: totalPoints };
}

/**
 * Converts ImageData into a Potrace binary Bitmap with alpha blending.
 */
function imageDataToBinaryBitmap(
  imageData: ImageData,
  threshold: number,
  invert: boolean
): Bitmap {
  const { width, height, data } = imageData;
  const bitmap = new Bitmap(width, height);

  for (let i = 0; i < width * height; i++) {
    const idx = i * 4;
    const a = data[idx + 3] / 255;
    // Blend with white background for transparency
    const r = 255 + (data[idx + 0] - 255) * a;
    const g = 255 + (data[idx + 1] - 255) * a;
    const b = 255 + (data[idx + 2] - 255) * a;
    const lum = Math.round(0.2126 * r + 0.7152 * g + 0.0722 * b);

    // Standard potrace: dark pixels become foreground (1)
    if (!invert) {
      bitmap.data[i] = lum <= threshold ? 1 : 0;
    } else {
      bitmap.data[i] = lum > threshold ? 1 : 0;
    }
  }

  return bitmap;
}

/**
 * Traces a binary Bitmap using the Potrace algorithm.
 */
function traceBitmapInternal(
  bitmap: Bitmap,
  options: {
    turnpolicy?: "right" | "black" | "white" | "majority" | "minority";
    turdsize?: number;
    optcurve?: boolean;
    alphamax?: number;
    opttolerance?: number;
  }
): Path[] {
  const potraceOpts = {
    turnpolicy: options.turnpolicy || "right",
    turdsize: options.turdsize !== undefined ? options.turdsize : 2,
    optcurve: options.optcurve !== undefined ? options.optcurve : true,
    alphamax: options.alphamax !== undefined ? options.alphamax : 1.0,
    opttolerance: options.opttolerance !== undefined ? options.opttolerance : 0.2,
  };

  const pathList = bitmapToPathList(bitmap, potraceOpts);
  processPath(pathList, potraceOpts);
  return pathList;
}

/**
 * Color quantization helper for posterized multi-color SVG tracing.
 * Segments pixels into K luminance or palette bands.
 */
function extractColorBands(
  imageData: ImageData,
  bandsCount: number
): { hex: string; bitmap: Bitmap }[] {
  const { width, height, data } = imageData;
  const count = Math.max(2, Math.min(16, bandsCount));
  const step = 256 / count;

  const results: { hex: string; bitmap: Bitmap }[] = [];

  for (let band = 0; band < count; band++) {
    const minLum = Math.floor(band * step);
    const maxLum = Math.floor((band + 1) * step);
    const midLum = Math.floor((minLum + maxLum) / 2);
    const hex = `#${midLum.toString(16).padStart(2, "0").repeat(3)}`;

    const bitmap = new Bitmap(width, height);
    let hasPixels = false;

    for (let i = 0; i < width * height; i++) {
      const idx = i * 4;
      const a = data[idx + 3];
      if (a < 30) continue; // transparent pixel

      const lum = Math.round(
        0.2126 * data[idx] + 0.7152 * data[idx + 1] + 0.0722 * data[idx + 2]
      );

      // Slicing band (darkest to lightest)
      if (lum >= minLum && lum < maxLum) {
        bitmap.data[i] = 1;
        hasPixels = true;
      }
    }

    if (hasPixels) {
      results.push({ hex, bitmap });
    }
  }

  return results;
}

/**
 * Main Vectorizer Entrypoint:
 * Takes an HTMLCanvasElement or ImageData and returns high-quality SVG vector paths.
 */
export function vectorizeImage(
  source: HTMLCanvasElement | ImageData,
  options: Partial<VectorizerOptions> = {}
): VectorResult {
  const opts: VectorizerOptions = { ...DEFAULT_VECTOR_OPTIONS, ...options };

  let imageData: ImageData;
  if (source instanceof ImageData) {
    imageData = source;
  } else {
    const ctx = source.getContext("2d", { willReadFrequently: true });
    if (!ctx) {
      throw new Error("Could not acquire 2D context from canvas");
    }
    imageData = ctx.getImageData(0, 0, source.width, source.height);
  }

  const { width, height } = imageData;
  const outW = Math.round(width * opts.scale);
  const outH = Math.round(height * opts.scale);

  let pathsCount = 0;
  let totalPoints = 0;
  let innerSvgContent = "";

  // Background rect if requested
  if (opts.backgroundColor) {
    innerSvgContent += `<rect width="${outW}" height="${outH}" fill="${opts.backgroundColor}" />\n`;
  }

  if (opts.mode === "monochrome") {
    // Determine threshold
    let effectiveThreshold = opts.threshold;
    if (effectiveThreshold < 0) {
      effectiveThreshold = calculateAutoThreshold(imageData);
    }

    const bitmap = imageDataToBinaryBitmap(imageData, effectiveThreshold, opts.invert);
    const paths = traceBitmapInternal(bitmap, {
      turdsize: opts.turdsize,
      alphamax: opts.alphamax,
      optcurve: opts.optcurve,
      opttolerance: opts.opttolerance,
    });

    pathsCount = paths.length;
    const { d, points } = pathsToSvgPathData(paths, opts.scale);
    totalPoints = points;

    if (d) {
      innerSvgContent += `<path fill="${opts.fillColor}" fill-rule="evenodd" d="${d}" />\n`;
    }
  } else {
    // Multi-color posterize mode
    const bands = extractColorBands(imageData, opts.colorCount);
    for (const band of bands) {
      const paths = traceBitmapInternal(band.bitmap, {
        turdsize: opts.turdsize,
        alphamax: opts.alphamax,
        optcurve: opts.optcurve,
        opttolerance: opts.opttolerance,
      });

      pathsCount += paths.length;
      const { d, points } = pathsToSvgPathData(paths, opts.scale);
      totalPoints += points;

      if (d) {
        innerSvgContent += `<path fill="${band.hex}" fill-rule="evenodd" d="${d}" />\n`;
      }
    }
  }

  const svgString = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${outW} ${outH}" width="${outW}" height="${outH}">`,
    innerSvgContent.trim(),
    `</svg>`,
  ].join("\n");

  const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
  const dataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(svgString)}`;

  return {
    svgString,
    dataUrl,
    pathsCount,
    pointsCount: totalPoints,
    fileSizeBytes: blob.size,
    width: outW,
    height: outH,
  };
}

/**
 * Creates a stylish geometric vector emblem (Mountain Peak & Horizon Sun)
 * for instant 1-click vector testing without user upload.
 */
export function createSampleVectorLogo(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 512, 512);

  // Black circular badge outline
  ctx.fillStyle = "#000000";
  ctx.beginPath();
  ctx.arc(256, 256, 220, 0, Math.PI * 2);
  ctx.fill();

  // White inner circle
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(256, 256, 196, 0, Math.PI * 2);
  ctx.fill();

  // Sun rising in background
  ctx.fillStyle = "#000000";
  ctx.beginPath();
  ctx.arc(256, 220, 70, 0, Math.PI * 2);
  ctx.fill();

  // Sun rays
  ctx.lineWidth = 8;
  ctx.strokeStyle = "#000000";
  for (let i = 0; i < 8; i++) {
    const angle = (Math.PI / 8) * (i + 1);
    const x1 = 256 + Math.cos(angle) * 85;
    const y1 = 220 - Math.sin(angle) * 85;
    const x2 = 256 + Math.cos(angle) * 110;
    const y2 = 220 - Math.sin(angle) * 110;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  // Large Foreground Mountain
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(100, 380);
  ctx.lineTo(256, 160);
  ctx.lineTo(412, 380);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#000000";
  ctx.beginPath();
  ctx.moveTo(116, 370);
  ctx.lineTo(256, 175);
  ctx.lineTo(396, 370);
  ctx.closePath();
  ctx.fill();

  // Snow cap
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(256, 175);
  ctx.lineTo(220, 235);
  ctx.lineTo(240, 245);
  ctx.lineTo(256, 230);
  ctx.lineTo(272, 245);
  ctx.lineTo(292, 235);
  ctx.closePath();
  ctx.fill();

  // Foreground water / base lines
  ctx.strokeStyle = "#000000";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(140, 405);
  ctx.lineTo(372, 405);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(180, 425);
  ctx.lineTo(332, 425);
  ctx.stroke();

  return canvas;
}
