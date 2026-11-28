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
import { loadImage, createBitmap, imageDataToBitmap, ImageDataLike } from './utils';
import { decodeImageDataUrl, decodeImageBytes, calculateAutoThreshold, buildLuminanceHistogram, otsuThreshold, imageToLuminanceData, luminance } from './imageDecoder';
import getSVG from './getSVG';
import getPaths, { PathSegment, PathPoint, PathCurve } from './getPaths';
import Bitmap from './Bitmap';
import Path from './Path';
import Point from './Point';
import Curve from './Curve';
export type { ImageDataLike, PathSegment, PathPoint, PathCurve };
export { Bitmap, Path, Point, Curve };
/**
 * Turn policy for path tracing
 */
export type TurnPolicy = 'right' | 'black' | 'white' | 'majority' | 'minority';
/**
 * Options for the potrace algorithm
 */
export interface PotraceOptions {
    /**
     * How to resolve ambiguous turns: 'right', 'black', 'white', 'majority', 'minority'
     * @default 'right'
     */
    turnpolicy: TurnPolicy;
    /**
     * Ignore paths with area below this threshold (remove speckles)
     * @default 2
     */
    turdsize: number;
    /**
     * Enable curve optimization
     * @default true
     */
    optcurve: boolean;
    /**
     * Corner threshold (0 = smooth, 1.334 = corners)
     * @default 1
     */
    alphamax: number;
    /**
     * Curve optimization tolerance
     * @default 0.2
     */
    opttolerance: number;
}
/**
 * Default options for tracing
 */
export declare const DEFAULT_OPTIONS: PotraceOptions;
/**
 * Trace a URL to an image (browser-only, requires DOM)
 * @throws Error if DOM is not available
 */
export declare function traceUrl(url: string, options?: Partial<PotraceOptions>): Promise<Path[]>;
/**
 * Trace an HTMLImageElement (browser-only, requires DOM)
 * @throws Error if DOM is not available
 */
export declare function traceImage(image: HTMLImageElement, options?: Partial<PotraceOptions>): Path[];
/**
 * Trace an HTMLCanvasElement (browser-only, requires DOM)
 */
export declare function traceCanvas(canvas: HTMLCanvasElement, options?: Partial<PotraceOptions>): Path[];
/**
 * Trace ImageData directly (worker-compatible, no DOM required)
 * This is the recommended method for Web Workers
 *
 * @param imageData - RGBA pixel data (standard ImageData or compatible object)
 * @param options - Tracing options
 * @param threshold - Brightness threshold (0-255), pixels below this are black. Default: 128
 */
export declare function traceImageData(imageData: ImageDataLike, options?: Partial<PotraceOptions>, threshold?: number): Path[];
/** Special value for automatic threshold calculation using Otsu's method */
export declare const THRESHOLD_AUTO = -1;
/**
 * Options for tracing a data URL
 */
export interface TraceDataUrlOptions extends Partial<PotraceOptions> {
    /**
     * Brightness threshold (0-255).
     * Use THRESHOLD_AUTO (-1) for automatic threshold using Otsu's method.
     * @default THRESHOLD_AUTO
     */
    threshold?: number;
    /**
     * Which color to trace as foreground.
     * - `true` (default): Trace dark pixels (black on white background)
     * - `false`: Trace light pixels (white on black background)
     *
     * Note: Transparent pixels are always treated as white background.
     * @default true
     */
    blackOnWhite?: boolean;
    /**
     * Invert the tracing (convenience alias for blackOnWhite=false).
     * - `true`: Trace light pixels (for light-on-dark images)
     * - `false` (default): Trace dark pixels (for dark-on-light images)
     *
     * Note: If both `invert` and `blackOnWhite` are specified, `blackOnWhite` takes precedence.
     * @default false
     */
    invert?: boolean;
}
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
export declare function traceDataUrl(dataUrl: string, options?: TraceDataUrlOptions): Path[];
/**
 * Trace a bitmap (universal, no DOM required)
 * This is the core tracing function that works everywhere
 *
 * @param bitmap - A Bitmap object with binary (0/1) pixel data
 * @param options - Tracing options
 */
export declare function traceBitmap(bitmap: Bitmap, options?: Partial<PotraceOptions>): Path[];
export { getSVG, getPaths, imageDataToBitmap, createBitmap, loadImage, decodeImageDataUrl, decodeImageBytes, calculateAutoThreshold, buildLuminanceHistogram, otsuThreshold, imageToLuminanceData, luminance };
//# sourceMappingURL=index.d.ts.map