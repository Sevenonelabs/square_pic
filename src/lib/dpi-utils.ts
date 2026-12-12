// DPI (Dots Per Inch) and Print Size Utility for SquarePic
// Handles real client-side metadata embedding (PNG pHYs & JPEG JFIF APP0)
// and physical print size calculation.

export interface PrintSizeSpec {
  id: string;
  name: string;
  category: "photo" | "poster" | "iso" | "square";
  widthInches: number;
  heightInches: number;
  widthCm: number;
  heightCm: number;
  description: string;
  aspectRatio: string;
}

export const STANDARD_PRINT_SIZES: PrintSizeSpec[] = [
  // Standard Photos
  { id: "4x6", name: "4 × 6 in", category: "photo", widthInches: 4, heightInches: 6, widthCm: 10.2, heightCm: 15.2, description: "Standard snapshot & postcard", aspectRatio: "2:3" },
  { id: "5x7", name: "5 × 7 in", category: "photo", widthInches: 5, heightInches: 7, widthCm: 12.7, heightCm: 17.8, description: "Greeting card & desk frame", aspectRatio: "5:7" },
  { id: "8x10", name: "8 × 10 in", category: "photo", widthInches: 8, heightInches: 10, widthCm: 20.3, heightCm: 25.4, description: "Classic portrait & wall gallery", aspectRatio: "4:5" },
  { id: "8.5x11", name: "8.5 × 11 in (US Letter)", category: "photo", widthInches: 8.5, heightInches: 11, widthCm: 21.6, heightCm: 27.9, description: "Standard US document & certificate", aspectRatio: "1:1.29" },
  { id: "11x14", name: "11 × 14 in", category: "photo", widthInches: 11, heightInches: 14, widthCm: 27.9, heightCm: 35.6, description: "Medium wall art & framed portraits", aspectRatio: "11:14" },
  { id: "12x18", name: "12 × 18 in", category: "photo", widthInches: 12, heightInches: 18, widthCm: 30.5, heightCm: 45.7, description: "Medium poster & architecture", aspectRatio: "2:3" },

  // Large Art & Posters
  { id: "16x20", name: "16 × 20 in", category: "poster", widthInches: 16, heightInches: 20, widthCm: 40.6, heightCm: 50.8, description: "Living room art & exhibition frame", aspectRatio: "4:5" },
  { id: "18x24", name: "18 × 24 in", category: "poster", widthInches: 18, heightInches: 24, widthCm: 45.7, heightCm: 61.0, description: "Standard screenprint & movie poster", aspectRatio: "3:4" },
  { id: "20x30", name: "20 × 30 in", category: "poster", widthInches: 20, heightInches: 30, widthCm: 50.8, heightCm: 76.2, description: "Large fine-art canvas & gallery poster", aspectRatio: "2:3" },
  { id: "24x36", name: "24 × 36 in", category: "poster", widthInches: 24, heightInches: 36, widthCm: 61.0, heightCm: 91.4, description: "Full architectural & theatrical poster", aspectRatio: "2:3" },

  // ISO Standard Paper
  { id: "a6", name: "A6 (105 × 148 mm)", category: "iso", widthInches: 4.13, heightInches: 5.83, widthCm: 10.5, heightCm: 14.8, description: "Pocket postcard & booklet", aspectRatio: "1:√2" },
  { id: "a5", name: "A5 (148 × 210 mm)", category: "iso", widthInches: 5.83, heightInches: 8.27, widthCm: 14.8, heightCm: 21.0, description: "Notebook & flyer", aspectRatio: "1:√2" },
  { id: "a4", name: "A4 (210 × 297 mm)", category: "iso", widthInches: 8.27, heightInches: 11.69, widthCm: 21.0, heightCm: 29.7, description: "Global standard international document", aspectRatio: "1:√2" },
  { id: "a3", name: "A3 (297 × 420 mm)", category: "iso", widthInches: 11.69, heightInches: 16.54, widthCm: 29.7, heightCm: 42.0, description: "Tabloid art print & presentation", aspectRatio: "1:√2" },
  { id: "a2", name: "A2 (420 × 594 mm)", category: "iso", widthInches: 16.54, heightInches: 23.39, widthCm: 42.0, heightCm: 59.4, description: "Exhibition wall display", aspectRatio: "1:√2" },
  { id: "a1", name: "A1 (594 × 841 mm)", category: "iso", widthInches: 23.39, heightInches: 33.11, widthCm: 59.4, heightCm: 84.1, description: "Large architectural drawing", aspectRatio: "1:√2" },

  // Square Prints
  { id: "4x4", name: "4 × 4 in", category: "square", widthInches: 4, heightInches: 4, widthCm: 10.2, heightCm: 10.2, description: "Square Instagram print & magnet", aspectRatio: "1:1" },
  { id: "8x8", name: "8 × 8 in", category: "square", widthInches: 8, heightInches: 8, widthCm: 20.3, heightCm: 20.3, description: "Square wall tile & photo grid", aspectRatio: "1:1" },
  { id: "10x10", name: "10 × 10 in", category: "square", widthInches: 10, heightInches: 10, widthCm: 25.4, heightCm: 25.4, description: "Square tabletop frame & album", aspectRatio: "1:1" },
  { id: "12x12", name: "12 × 12 in", category: "square", widthInches: 12, heightInches: 12, widthCm: 30.5, heightCm: 30.5, description: "Vinyl record sleeve & scrapbook", aspectRatio: "1:1" },
];

export type PrintQualityRating = "ultra" | "very_good" | "good" | "acceptable" | "low";

export interface PrintSizeEvaluation {
  spec: PrintSizeSpec;
  effectiveDpi: number;
  pixelsNeededAt300Dpi: { width: number; height: number };
  rating: PrintQualityRating;
  ratingLabel: string;
  ratingColor: string;
  fitsStandardOrientation: boolean;
}

export function evaluatePrintQuality(
  imageWidthPx: number,
  imageHeightPx: number,
  spec: PrintSizeSpec
): PrintSizeEvaluation {
  const isImageLandscape = imageWidthPx >= imageHeightPx;
  const isTargetLandscape = spec.widthInches >= spec.heightInches;

  // Align orientation for optimal fit
  let targetW = spec.widthInches;
  let targetH = spec.heightInches;
  if (isImageLandscape !== isTargetLandscape) {
    targetW = spec.heightInches;
    targetH = spec.widthInches;
  }

  // Calculate effective DPI across both dimensions
  const dpiX = imageWidthPx / targetW;
  const dpiY = imageHeightPx / targetH;
  const effectiveDpi = Math.round(Math.min(dpiX, dpiY));

  let rating: PrintQualityRating = "low";
  let ratingLabel = "Pixelated (<150 DPI)";
  let ratingColor = "#f87171"; // Red

  if (effectiveDpi >= 300) {
    rating = "ultra";
    ratingLabel = "Ultra HD / 300+ DPI";
    ratingColor = "#34d399"; // Green
  } else if (effectiveDpi >= 240) {
    rating = "very_good";
    ratingLabel = "Excellent (240–299 DPI)";
    ratingColor = "#60a5fa"; // Blue
  } else if (effectiveDpi >= 180) {
    rating = "good";
    ratingLabel = "Good (180–239 DPI)";
    ratingColor = "#fbbf24"; // Yellow
  } else if (effectiveDpi >= 150) {
    rating = "acceptable";
    ratingLabel = "Acceptable (150–179 DPI)";
    ratingColor = "#fb923c"; // Orange
  }

  return {
    spec,
    effectiveDpi,
    pixelsNeededAt300Dpi: {
      width: Math.round(targetW * 300),
      height: Math.round(targetH * 300),
    },
    rating,
    ratingLabel,
    ratingColor,
    fitsStandardOrientation: isImageLandscape === isTargetLandscape,
  };
}

export function calculateMaxPrintSize(
  widthPx: number,
  heightPx: number,
  dpi: number
): {
  inches: { width: number; height: number };
  cm: { width: number; height: number };
  mm: { width: number; height: number };
} {
  const safeDpi = Math.max(1, dpi);
  const wInches = Number((widthPx / safeDpi).toFixed(2));
  const hInches = Number((heightPx / safeDpi).toFixed(2));
  const wCm = Number((wInches * 2.54).toFixed(2));
  const hCm = Number((hInches * 2.54).toFixed(2));
  const wMm = Math.round(wCm * 10);
  const hMm = Math.round(hCm * 10);

  return {
    inches: { width: wInches, height: hInches },
    cm: { width: wCm, height: hCm },
    mm: { width: wMm, height: hMm },
  };
}

// -------------------------------------------------------------
// PNG pHYs and JPEG JFIF Real Binary DPI Metadata Injection
// -------------------------------------------------------------

const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  CRC_TABLE[n] = c;
}

function calculateCrc32(bytes: Uint8Array, offset: number, length: number): number {
  let c = 0xffffffff;
  for (let i = 0; i < length; i++) {
    c = CRC_TABLE[(c ^ bytes[offset + i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

export async function embedDpiMetadata(blob: Blob, dpi: number): Promise<Blob> {
  const buffer = await blob.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const safeDpi = Math.max(1, Math.min(2400, Math.round(dpi)));

  if (blob.type === "image/png" || isPngSignature(bytes)) {
    return embedPngDpi(bytes, safeDpi, blob.type || "image/png");
  }

  if (blob.type === "image/jpeg" || isJpegSignature(bytes)) {
    return embedJpegDpi(bytes, safeDpi, blob.type || "image/jpeg");
  }

  // Fallback for WebP or formats without standard DPI chunks
  return blob;
}

function isPngSignature(b: Uint8Array): boolean {
  return (
    b.length >= 8 &&
    b[0] === 137 &&
    b[1] === 80 &&
    b[2] === 78 &&
    b[3] === 71 &&
    b[4] === 13 &&
    b[5] === 10 &&
    b[6] === 26 &&
    b[7] === 10
  );
}

function isJpegSignature(b: Uint8Array): boolean {
  return b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
}

function embedPngDpi(bytes: Uint8Array, dpi: number, mimeType: string): Blob {
  // 1 meter = 39.37007874 inches
  const ppm = Math.round(dpi / 0.0254);

  // Construct standard pHYs chunk (9 data bytes + 4 type bytes + 4 len + 4 crc = 21 bytes)
  const physChunk = new Uint8Array(21);
  const view = new DataView(physChunk.buffer);

  // Length: 9
  view.setUint32(0, 9, false);
  // Type: "pHYs"
  physChunk[4] = 0x70; // 'p'
  physChunk[5] = 0x48; // 'H'
  physChunk[6] = 0x59; // 'Y'
  physChunk[7] = 0x73; // 's'
  // Data: ppmX (4 bytes), ppmY (4 bytes), unit (1 byte, 1 = meter)
  view.setUint32(8, ppm, false);
  view.setUint32(12, ppm, false);
  physChunk[16] = 1;

  // CRC32 over type + data (bytes 4..16, len 13)
  const crc = calculateCrc32(physChunk, 4, 13);
  view.setUint32(17, crc, false);

  // Parse PNG chunks to see if pHYs already exists
  let existingPhysStart = -1;
  let existingPhysEnd = -1;
  let firstIdatStart = -1;

  let offset = 8; // skip 8-byte PNG header
  while (offset + 8 <= bytes.length) {
    const chunkLen =
      (bytes[offset] << 24) |
      (bytes[offset + 1] << 16) |
      (bytes[offset + 2] << 8) |
      bytes[offset + 3];
    const chunkType = String.fromCharCode(
      bytes[offset + 4],
      bytes[offset + 5],
      bytes[offset + 6],
      bytes[offset + 7]
    );

    const chunkTotalSize = 12 + chunkLen;

    if (chunkLen < 0 || offset + chunkTotalSize > bytes.length) throw new Error("Invalid PNG chunk length.");
    // Also replace the misspelled density chunk from older SquarePic exports.
    if (chunkType === "pHYs" || (chunkType === "pHys" && chunkLen === 9)) {
      existingPhysStart = offset;
      existingPhysEnd = offset + chunkTotalSize;
      break;
    }

    if (chunkType === "IDAT" && firstIdatStart === -1) {
      firstIdatStart = offset;
    }

    offset += chunkTotalSize;
    if (chunkType === "IEND") break;
  }

  let result: Uint8Array;
  if (existingPhysStart !== -1 && existingPhysEnd !== -1) {
    // Replace existing pHYs chunk
    result = new Uint8Array(bytes.length - (existingPhysEnd - existingPhysStart) + 21);
    result.set(bytes.subarray(0, existingPhysStart), 0);
    result.set(physChunk, existingPhysStart);
    result.set(bytes.subarray(existingPhysEnd), existingPhysStart + 21);
  } else {
    // Insert pHYs right after IHDR (at byte 33: 8 header + 4 len + 4 type + 13 data + 4 crc = 33)
    const insertPos = firstIdatStart !== -1 ? Math.min(33, firstIdatStart) : 33;
    result = new Uint8Array(bytes.length + 21);
    result.set(bytes.subarray(0, insertPos), 0);
    result.set(physChunk, insertPos);
    result.set(bytes.subarray(insertPos), insertPos + 21);
  }

  return new Blob([result as unknown as BlobPart], { type: mimeType });
}

function embedJpegDpi(bytes: Uint8Array, dpi: number, mimeType: string): Blob {
  // Check if JFIF APP0 is present at offset 2
  if (
    bytes.length >= 20 &&
    bytes[0] === 0xff &&
    bytes[1] === 0xd8 &&
    bytes[2] === 0xff &&
    bytes[3] === 0xe0 &&
    bytes[6] === 0x4a && // 'J'
    bytes[7] === 0x46 && // 'F'
    bytes[8] === 0x49 && // 'I'
    bytes[9] === 0x46 && // 'F'
    bytes[10] === 0x00
  ) {
    // Overwrite existing JFIF APP0 density
    const cloned = new Uint8Array(bytes);
    // Bytes 11 and 12 identify the JFIF version. Density follows the version.
    cloned[13] = 1;
    const view = new DataView(cloned.buffer);
    view.setUint16(14, dpi, false);
    view.setUint16(16, dpi, false);
    return new Blob([cloned as unknown as BlobPart], { type: mimeType });
  }

  // If no JFIF APP0 exists (e.g. raw camera EXIF starts with APP1 0xFF, 0xE1),
  // insert an 18-byte JFIF APP0 segment right after SOI (0xFF, 0xD8).
  const jfifApp0 = new Uint8Array([
    0xff, 0xe0, // APP0 marker
    0x00, 0x10, // Length: 16 bytes
    0x4a, 0x46, 0x49, 0x46, 0x00, // "JFIF\0"
    0x01, 0x01, // Version 1.01
    0x01, // Density units: 1 = dots per inch
    (dpi >> 8) & 0xff, dpi & 0xff, // Xdensity
    (dpi >> 8) & 0xff, dpi & 0xff, // Ydensity
    0x00, 0x00, // Thumbnail dimensions: 0x0
  ]);

  const result = new Uint8Array(bytes.length + jfifApp0.length);
  result.set(bytes.subarray(0, 2), 0); // SOI (0xFF, 0xD8)
  result.set(jfifApp0, 2);
  result.set(bytes.subarray(2), 2 + jfifApp0.length);

  return new Blob([result as unknown as BlobPart], { type: mimeType });
}
