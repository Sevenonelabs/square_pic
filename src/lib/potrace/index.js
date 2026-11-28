/**
 * @cadit-app/potrace
 *
 * A pure TypeScript/JavaScript library for tracing bitmap images to vector paths.
 * Works in both browser and Web Worker environments.
 *
 * For browser usage with DOM:
 *   - Use `traceUrl()`, `traceImage()`, or `traceCanvas()`
 *
 * For worker/universal usage (no DOM required):
 *   - Use `traceBitmap()` with a Bitmap created via `imageDataToBitmap()`
 *
 * @example
 * ```typescript
 * // Worker-compatible usage (no DOM):
 * import { Bitmap, traceBitmap, getSVG, imageDataToBitmap } from '@cadit-app/potrace';
 *
 * // Create bitmap from ImageData (e.g., from OffscreenCanvas)
 * const bitmap = imageDataToBitmap(imageData);
 * const paths = traceBitmap(bitmap);
 * const svg = getSVG(paths, 1);
 *
 * // Or create bitmap manually for custom data:
 * const bitmap = new Bitmap(width, height);
 * for (let i = 0; i < pixelIndices.length; i++) {
 *   bitmap.data[pixelIndices[i]] = 1;  // Set black pixels
 * }
 * const paths = traceBitmap(bitmap);
 * ```
 */
import { loadImage, createBitmap, imageDataToBitmap } from './utils';
import { decodeImageDataUrl, decodeImageBytes, calculateAutoThreshold, buildLuminanceHistogram, otsuThreshold, imageToLuminanceData, luminance } from './imageDecoder';
import bitmapToPathList from './bitmapToPathList';
import processPath from './processPath';
import getSVG from './getSVG';
import getPaths from './getPaths';
import Bitmap from './Bitmap';
import Path from './Path';
import Point from './Point';
import Curve from './Curve';
export { Bitmap, Path, Point, Curve };
/**
 * Default options for tracing
 */
export const DEFAULT_OPTIONS = {
    turnpolicy: 'right',
    turdsize: 2,
    optcurve: true,
    alphamax: 1,
    opttolerance: 0.2
};
/**
 * Trace a URL to an image (browser-only, requires DOM)
 * @throws Error if DOM is not available
 */
export async function traceUrl(url, options) {
    const image = await loadImage(url);
    return traceImage(image, options);
}
/**
 * Trace an HTMLImageElement (browser-only, requires DOM)
 * @throws Error if DOM is not available
 */
export function traceImage(image, options) {
    if (typeof document === 'undefined') {
        throw new Error('traceImage requires a DOM environment. Use traceBitmap for worker-compatible tracing.');
    }
    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    const context = canvas.getContext('2d');
    if (!context) {
        throw new Error('Could not get 2D context from canvas');
    }
    context.drawImage(image, 0, 0);
    return traceCanvas(canvas, options);
}
/**
 * Trace an HTMLCanvasElement (browser-only, requires DOM)
 */
export function traceCanvas(canvas, options) {
    const bitmap = createBitmap(canvas);
    return traceBitmap(bitmap, options);
}
/**
 * Trace ImageData directly (worker-compatible, no DOM required)
 * This is the recommended method for Web Workers
 *
 * @param imageData - RGBA pixel data (standard ImageData or compatible object)
 * @param options - Tracing options
 * @param threshold - Brightness threshold (0-255), pixels below this are black. Default: 128
 */
export function traceImageData(imageData, options, threshold = 128) {
    const bitmap = imageDataToBitmap(imageData, threshold);
    return traceBitmap(bitmap, options);
}
/** Special value for automatic threshold calculation using Otsu's method */
export const THRESHOLD_AUTO = -1;
/**
 * Trace a bitmap image data URL (worker-compatible, no DOM required).
 * Supports PNG and JPEG formats.
 * Uses automatic threshold (Otsu's method) by default.
 *
 * Transparent pixels are blended with white background before processing,
 * matching the behavior of the original node-potrace library.
 *
 * @param dataUrl - A data URL (e.g., "data:image/png;base64,...")
 * @param options - Tracing options including threshold and blackOnWhite
 * @returns Array of traced paths
 *
 * @example
 * ```typescript
 * // Auto-threshold (recommended for most images)
 * const paths = traceDataUrl(pngDataUrl);
 * const svg = getSVG(paths, 1);
 *
 * // Manual threshold
 * const paths = traceDataUrl(jpegDataUrl, { threshold: 180 });
 *
 * // Trace light pixels instead of dark (for white-on-black images)
 * const paths = traceDataUrl(dataUrl, { blackOnWhite: false });
 * ```
 */
export function traceDataUrl(dataUrl, options) {
    const imageData = decodeImageDataUrl(dataUrl);
    // Calculate threshold using Otsu's method (on luminance data blended with white)
    const threshold = (options?.threshold === undefined || options.threshold === THRESHOLD_AUTO)
        ? calculateAutoThreshold(imageData)
        : options.threshold;
    // Determine blackOnWhite: explicit blackOnWhite takes precedence, then invert, then default true
    // invert=true means blackOnWhite=false (trace light pixels)
    let blackOnWhite = true;
    if (options?.blackOnWhite !== undefined) {
        blackOnWhite = options.blackOnWhite;
    }
    else if (options?.invert !== undefined) {
        blackOnWhite = !options.invert;
    }
    console.log('[potrace-ts] traceDataUrl:', {
        imageSize: `${imageData.width}x${imageData.height}`,
        totalPixels: imageData.data.length / 4,
        threshold,
        blackOnWhite
    });
    // Convert to bitmap with proper blending and threshold
    const bitmap = imageDataToBitmap(imageData, threshold, blackOnWhite);
    const paths = traceBitmap(bitmap, options);
    console.log('[potrace-ts] Tracing complete:', {
        pathCount: paths.length,
        bitmapSize: `${bitmap.width}x${bitmap.height}`
    });
    return paths;
}
/**
 * Trace a bitmap (universal, no DOM required)
 * This is the core tracing function that works everywhere
 *
 * @param bitmap - A Bitmap object with binary (0/1) pixel data
 * @param options - Tracing options
 */
export function traceBitmap(bitmap, options) {
    const opts = { ...DEFAULT_OPTIONS, ...options };
    const pathList = bitmapToPathList(bitmap, opts);
    processPath(pathList, opts);
    return pathList;
}
// Export utility functions
export { getSVG, getPaths, imageDataToBitmap, createBitmap, loadImage, 
// Image decoding (worker-compatible)
decodeImageDataUrl, decodeImageBytes, 
// Auto-threshold utilities
calculateAutoThreshold, buildLuminanceHistogram, otsuThreshold, 
// Luminance utilities
imageToLuminanceData, luminance };
//# sourceMappingURL=index.js.map