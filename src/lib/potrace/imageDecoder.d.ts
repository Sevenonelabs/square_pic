/**
 * Image decoding and auto-threshold utilities for potrace-ts.
 * Works in Web Workers - no DOM APIs required.
 */
import { ImageDataLike } from './utils';
/**
 * Calculate luminance from RGB values.
 * Uses standard formula: 0.2126*R + 0.7152*G + 0.0722*B
 */
export declare function luminance(r: number, g: number, b: number): number;
/**
 * Convert RGBA image data to luminance data, blending transparent pixels with white.
 * This matches the original node-potrace behavior:
 * - Transparent pixels are blended with white background
 * - Returns luminance values (0-255) for each pixel
 *
 * @param imageData - RGBA pixel data
 * @returns Array of luminance values (0-255), one per pixel
 */
export declare function imageToLuminanceData(imageData: ImageDataLike): Uint8Array;
/**
 * Decode a base64 data URL to raw RGBA pixel data.
 * Supports PNG and JPEG formats.
 * Works in Web Workers (no DOM APIs required).
 *
 * @param dataUrl - A data URL (e.g., "data:image/png;base64,...")
 * @returns ImageData-like object with width, height, and RGBA data
 * @throws Error if format is unsupported or data is invalid
 */
export declare function decodeImageDataUrl(dataUrl: string): ImageDataLike;
/**
 * Decode raw image bytes to RGBA pixel data.
 * Supports PNG and JPEG formats.
 *
 * @param bytes - Raw image file bytes
 * @param mimeType - MIME type (e.g., "image/png", "image/jpeg")
 * @returns ImageData-like object with width, height, and RGBA data
 */
export declare function decodeImageBytes(bytes: Uint8Array, mimeType?: string): ImageDataLike;
/**
 * Calculate histogram from luminance data.
 *
 * @param luminanceData - Pre-computed luminance values (from imageToLuminanceData)
 */
export declare function buildHistogramFromLuminance(luminanceData: Uint8Array): Uint32Array;
/**
 * Calculate luminance histogram from RGBA image data.
 * Blends transparent pixels with white before calculating luminance.
 */
export declare function buildLuminanceHistogram(imageData: ImageDataLike): Uint32Array;
/**
 * Otsu's method for automatic threshold selection.
 * Finds the threshold that maximizes the between-class variance,
 * effectively separating foreground from background.
 *
 * This is the same algorithm used by the original potrace npm package.
 *
 * @see https://en.wikipedia.org/wiki/Otsu%27s_method
 */
export declare function otsuThreshold(histogram: Uint32Array): number;
/**
 * Automatically calculate the optimal threshold for an image using Otsu's method.
 * This finds the brightness level that best separates foreground from background.
 *
 * @param imageData - RGBA pixel data
 * @returns Optimal threshold value (0-255)
 */
export declare function calculateAutoThreshold(imageData: ImageDataLike): number;
//# sourceMappingURL=imageDecoder.d.ts.map