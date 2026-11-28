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

export interface VectorLayer {
  color: string;
  pathsCount: number;
  pointsCount: number;
  d: string;
}

export interface VectorResult {
  svgString: string;
  dataUrl: string;
  reactJsx: string;
  pathsCount: number;
  pointsCount: number;
  fileSizeBytes: number;
  width: number;
  height: number;
  layers: VectorLayer[];
}

export interface VectorPresetProfile {
  id: string;
  name: string;
  desc: string;
  mode: "monochrome" | "color";
  threshold: number;
  turdsize: number;
  alphamax: number;
  optcurve: boolean;
  colorCount?: number;
}

export const VECTOR_PRESET_PROFILES: VectorPresetProfile[] = [
  {
    id: "logo",
    name: "Logo & Badge",
    desc: "Balanced smooth curves and clean corners for vector marks",
    mode: "monochrome",
    threshold: -1,
    turdsize: 2,
    alphamax: 1.0,
    optcurve: true,
  },
  {
    id: "silhouette",
    name: "Clean Silhouette",
    desc: "Soft flowing outlines for stencils, vinyl decals, and stamps",
    mode: "monochrome",
    threshold: -1,
    turdsize: 5,
    alphamax: 1.25,
    optcurve: true,
  },
  {
    id: "lineart",
    name: "Detailed Line Art",
    desc: "High-precision edge tracing for pencil sketches and architectural art",
    mode: "monochrome",
    threshold: 120,
    turdsize: 1,
    alphamax: 0.5,
    optcurve: true,
  },
  {
    id: "color4",
    name: "4-Tone Poster",
    desc: "Stylized retro posterization with 4 dominant palette layers",
    mode: "color",
    threshold: -1,
    turdsize: 2,
    alphamax: 1.0,
    optcurve: true,
    colorCount: 4,
  },
  {
    id: "color8",
    name: "Vibrant Illustration",
    desc: "Multi-layer vector graphic preserving full 8-color spectrum",
    mode: "color",
    threshold: -1,
    turdsize: 3,
    alphamax: 1.1,
    optcurve: true,
    colorCount: 8,
  },
];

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
          d +=
            `C ${(c0.x * scale).toFixed(2)} ${(c0.y * scale).toFixed(2)}, ` +
            `${(c1.x * scale).toFixed(2)} ${(c1.y * scale).toFixed(2)}, ` +
            `${(c2.x * scale).toFixed(2)} ${(c2.y * scale).toFixed(2)} `;
        }
      } else if (curve.tag[i] === "CORNER") {
        const c1 = curve.c[i * 3 + 1];
        const c2 = curve.c[i * 3 + 2];
        if (c1 && c2) {
          d +=
            `L ${(c1.x * scale).toFixed(2)} ${(c1.y * scale).toFixed(2)} ` +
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
 * Robust Median-Cut Color Quantization:
 * Extracts K dominant colors from an image and quantizes each pixel to its nearest palette color.
 */
interface RGBColor {
  r: number;
  g: number;
  b: number;
}

interface ColorBox {
  pixels: RGBColor[];
  rMin: number;
  rMax: number;
  gMin: number;
  gMax: number;
  bMin: number;
  bMax: number;
}

function createBox(pixels: RGBColor[]): ColorBox {
  let rMin = 255, rMax = 0;
  let gMin = 255, gMax = 0;
  let bMin = 255, bMax = 0;

  for (const p of pixels) {
    if (p.r < rMin) rMin = p.r;
    if (p.r > rMax) rMax = p.r;
    if (p.g < gMin) gMin = p.g;
    if (p.g > gMax) gMax = p.g;
    if (p.b < bMin) bMin = p.b;
    if (p.b > bMax) bMax = p.b;
  }

  return { pixels, rMin, rMax, gMin, gMax, bMin, bMax };
}

function splitBox(box: ColorBox): [ColorBox, ColorBox] {
  const rRange = box.rMax - box.rMin;
  const gRange = box.gMax - box.gMin;
  const bRange = box.bMax - box.bMin;

  const maxRange = Math.max(rRange, gRange, bRange);
  let channel: "r" | "g" | "b" = "r";
  if (maxRange === gRange) channel = "g";
  else if (maxRange === bRange) channel = "b";

  box.pixels.sort((a, b) => a[channel] - b[channel]);
  const mid = Math.floor(box.pixels.length / 2);

  return [createBox(box.pixels.slice(0, mid)), createBox(box.pixels.slice(mid))];
}

function medianCutPalette(pixels: RGBColor[], targetColors: number): RGBColor[] {
  if (pixels.length === 0) return [{ r: 0, g: 0, b: 0 }];
  let boxes: ColorBox[] = [createBox(pixels)];

  while (boxes.length < targetColors) {
    // Find the box with the largest volume/range and at least 2 pixels
    let bestIdx = -1;
    let maxSpread = -1;

    for (let i = 0; i < boxes.length; i++) {
      const b = boxes[i];
      if (b.pixels.length < 2) continue;
      const spread = Math.max(b.rMax - b.rMin, b.gMax - b.gMin, b.bMax - b.bMin);
      if (spread > maxSpread) {
        maxSpread = spread;
        bestIdx = i;
      }
    }

    if (bestIdx === -1 || maxSpread === 0) break; // Cannot split further

    const [b1, b2] = splitBox(boxes[bestIdx]);
    boxes.splice(bestIdx, 1, b1, b2);
  }

  return boxes.map((box) => {
    let rSum = 0, gSum = 0, bSum = 0;
    for (const p of box.pixels) {
      rSum += p.r;
      gSum += p.g;
      bSum += p.b;
    }
    const count = box.pixels.length || 1;
    return {
      r: Math.round(rSum / count),
      g: Math.round(gSum / count),
      b: Math.round(bSum / count),
    };
  });
}

function rgbToHex(rgb: RGBColor): string {
  return `#${((1 << 24) + (rgb.r << 16) + (rgb.g << 8) + rgb.b).toString(16).slice(1).toUpperCase()}`;
}

/**
 * Extracts true dominant color layers for high-fidelity multi-color SVG vectorization.
 */
function extractQuantizedColorLayers(
  imageData: ImageData,
  colorCount: number
): { hex: string; bitmap: Bitmap }[] {
  const { width, height, data } = imageData;
  const count = Math.max(2, Math.min(16, colorCount));

  // Collect opaque pixels (subsampled if image is large for speed)
  const samplePixels: RGBColor[] = [];
  const step = Math.max(1, Math.floor((width * height) / 20000));

  for (let i = 0; i < width * height; i += step) {
    const idx = i * 4;
    const a = data[idx + 3];
    if (a < 32) continue; // skip transparent pixels
    samplePixels.push({
      r: data[idx],
      g: data[idx + 1],
      b: data[idx + 2],
    });
  }

  if (samplePixels.length === 0) {
    return [];
  }

  // Generate dominant palette using Median Cut
  const palette = medianCutPalette(samplePixels, count);

  // Sort palette by perceived luminance (darkest to lightest for natural SVG layer stacking)
  palette.sort((a, b) => {
    const lumA = 0.299 * a.r + 0.587 * a.g + 0.114 * a.b;
    const lumB = 0.299 * b.r + 0.587 * b.g + 0.114 * b.b;
    return lumA - lumB;
  });

  // Create bitmaps for each palette color
  const layerBitmaps: Bitmap[] = palette.map(() => new Bitmap(width, height));
  const layerPixelCounts: number[] = new Array(palette.length).fill(0);

  for (let i = 0; i < width * height; i++) {
    const idx = i * 4;
    const a = data[idx + 3];
    if (a < 32) continue; // transparent

    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];

    // Find closest palette color
    let bestDist = Infinity;
    let bestIdx = 0;

    for (let pIdx = 0; pIdx < palette.length; pIdx++) {
      const pal = palette[pIdx];
      const dr = r - pal.r;
      const dg = g - pal.g;
      const db = b - pal.b;
      // Perceptually weighted Euclidean color distance
      const dist = 0.3 * dr * dr + 0.59 * dg * dg + 0.11 * db * db;
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = pIdx;
      }
    }

    layerBitmaps[bestIdx].data[i] = 1;
    layerPixelCounts[bestIdx]++;
  }

  const results: { hex: string; bitmap: Bitmap }[] = [];
  for (let i = 0; i < palette.length; i++) {
    if (layerPixelCounts[i] > 4) {
      results.push({
        hex: rgbToHex(palette[i]),
        bitmap: layerBitmaps[i],
      });
    }
  }

  return results;
}

/**
 * Main Vectorizer Entrypoint:
 * Takes an HTMLCanvasElement or ImageData and returns high-quality SVG vector paths with layer metadata.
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
  const layers: VectorLayer[] = [];

  // Background rect if requested
  if (opts.backgroundColor) {
    innerSvgContent += `  <rect width="${outW}" height="${outH}" fill="${opts.backgroundColor}" />\n`;
  }

  if (opts.mode === "monochrome") {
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
      innerSvgContent += `  <path fill="${opts.fillColor}" fill-rule="evenodd" d="${d}" />\n`;
      layers.push({
        color: opts.fillColor,
        pathsCount: paths.length,
        pointsCount: points,
        d,
      });
    }
  } else {
    // High-fidelity Multi-Color Vectorization via Median-Cut Quantization
    const colorLayers = extractQuantizedColorLayers(imageData, opts.colorCount);

    for (const layer of colorLayers) {
      const paths = traceBitmapInternal(layer.bitmap, {
        turdsize: opts.turdsize,
        alphamax: opts.alphamax,
        optcurve: opts.optcurve,
        opttolerance: opts.opttolerance,
      });

      if (paths.length === 0) continue;

      pathsCount += paths.length;
      const { d, points } = pathsToSvgPathData(paths, opts.scale);
      totalPoints += points;

      if (d) {
        innerSvgContent += `  <path fill="${layer.hex}" fill-rule="evenodd" d="${d}" />\n`;
        layers.push({
          color: layer.hex,
          pathsCount: paths.length,
          pointsCount: points,
          d,
        });
      }
    }
  }

  const svgString = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${outW} ${outH}" width="${outW}" height="${outH}">`,
    innerSvgContent.trimEnd(),
    `</svg>`,
  ].join("\n");

  const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
  const dataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(svgString)}`;

  // React JSX Component representation
  const reactPaths = layers
    .map(
      (l) =>
        `      <path fill="${l.color}" fillRule="evenodd" d="${l.d}" />`
    )
    .join("\n");

  const reactJsx = [
    `export function VectorIcon(props: React.SVGProps<SVGSVGElement>) {`,
    `  return (`,
    `    <svg viewBox="0 0 ${outW} ${outH}" width="${outW}" height="${outH}" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>`,
    opts.backgroundColor ? `      <rect width="${outW}" height="${outH}" fill="${opts.backgroundColor}" />\n` : "",
    reactPaths,
    `    </svg>`,
    `  );`,
    `}`,
  ].join("\n");

  return {
    svgString,
    dataUrl,
    reactJsx,
    pathsCount,
    pointsCount: totalPoints,
    fileSizeBytes: blob.size,
    width: outW,
    height: outH,
    layers,
  };
}

/**
 * Exports an SVG string directly to a high-resolution raster PNG canvas.
 */
export async function renderSvgToRasterCanvas(
  svgString: string,
  width: number,
  height: number
): Promise<HTMLCanvasElement> {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not acquire 2D canvas context");

  const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const img = new Image();
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error("Failed to load SVG for rasterization"));
    img.src = url;
  });

  ctx.drawImage(img, 0, 0, width, height);
  URL.revokeObjectURL(url);
  return canvas;
}

/**
 * Sample 1: Geometric Mountain Peak & Sun Emblem (Monochrome Emblem)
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

  // Water lines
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

/**
 * Sample 2: Falcon Eagle Heraldic Crest (Line Art)
 */
export function createEagleSampleLogo(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 512, 512);

  ctx.fillStyle = "#0f172a";
  ctx.strokeStyle = "#0f172a";
  ctx.lineWidth = 6;

  // Diamond shield boundary
  ctx.beginPath();
  ctx.moveTo(256, 40);
  ctx.lineTo(440, 256);
  ctx.lineTo(256, 472);
  ctx.lineTo(72, 256);
  ctx.closePath();
  ctx.stroke();

  // Inner diamond
  ctx.beginPath();
  ctx.moveTo(256, 60);
  ctx.lineTo(420, 256);
  ctx.lineTo(256, 452);
  ctx.lineTo(92, 256);
  ctx.closePath();
  ctx.stroke();

  // Eagle head silhouette
  ctx.beginPath();
  ctx.moveTo(220, 180);
  ctx.quadraticCurveTo(270, 140, 330, 200);
  ctx.lineTo(360, 220); // beak tip
  ctx.lineTo(310, 250); // beak return
  ctx.quadraticCurveTo(340, 290, 270, 340);
  ctx.lineTo(240, 310);
  ctx.lineTo(250, 280);
  ctx.lineTo(220, 260);
  ctx.closePath();
  ctx.fill();

  // Eye
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(280, 205, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.arc(282, 205, 5, 0, Math.PI * 2);
  ctx.fill();

  // Wings radiating out
  for (let i = 0; i < 4; i++) {
    const y = 200 + i * 35;
    ctx.beginPath();
    ctx.moveTo(130 - i * 10, y);
    ctx.quadraticCurveTo(180, y - 20, 220, y);
    ctx.lineTo(190, y + 15);
    ctx.closePath();
    ctx.fill();
  }

  return canvas;
}

/**
 * Sample 3: Multi-color Retro Palm & Sunset Arcade Badge
 */
export function createRetroSunsetSample(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  ctx.fillStyle = "#0c1017";
  ctx.fillRect(0, 0, 512, 512);

  // Deep Magenta Backdrop Circle
  ctx.fillStyle = "#be185d";
  ctx.beginPath();
  ctx.arc(256, 256, 210, 0, Math.PI * 2);
  ctx.fill();

  // Glowing Orange/Yellow Sunset Slices
  const colors = ["#f59e0b", "#f97316", "#ef4444", "#dc2626", "#be185d"];
  for (let i = 0; i < 6; i++) {
    const y = 140 + i * 35;
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.arc(256, 230, 130 - i * 8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Horizontal scanline cuts in the sun
  ctx.fillStyle = "#0c1017";
  for (let i = 0; i < 6; i++) {
    const y = 230 + i * 22;
    ctx.fillRect(100, y, 312, 4 + i * 2);
  }

  // Cyan Palm Tree Silhouette (foreground)
  ctx.fillStyle = "#06b6d4";
  ctx.beginPath();
  ctx.moveTo(270, 420);
  ctx.quadraticCurveTo(280, 320, 240, 220);
  ctx.quadraticCurveTo(248, 320, 250, 420);
  ctx.closePath();
  ctx.fill();

  // Palm Leaves
  const leaves = [
    [-60, -30, -110, 20],
    [-40, -60, -80, -20],
    [30, -60, 70, -20],
    [50, -30, 100, 20],
  ];

  for (const [cx, cy, ex, ey] of leaves) {
    ctx.beginPath();
    ctx.moveTo(240, 220);
    ctx.quadraticCurveTo(240 + cx, 220 + cy, 240 + ex, 220 + ey);
    ctx.quadraticCurveTo(240 + cx * 0.7, 220 + cy + 15, 240, 220);
    ctx.closePath();
    ctx.fill();
  }

  // Neon Grid Horizon Line
  ctx.fillStyle = "#38bdf8";
  ctx.fillRect(80, 420, 352, 6);

  return canvas;
}
