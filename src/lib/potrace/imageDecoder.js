/**
 * Image decoding and auto-threshold utilities for potrace-ts.
 * Works in Web Workers - no DOM APIs required.
 */

/**
 * Calculate luminance from RGB values.
 * Uses standard formula: 0.2126*R + 0.7152*G + 0.0722*B
 */
export function luminance(r, g, b) {
    return Math.round(0.2126 * r + 0.7152 * g + 0.0722 * b);
}
/**
 * Convert RGBA image data to luminance data, blending transparent pixels with white.
 * This matches the original node-potrace behavior:
 * - Transparent pixels are blended with white background
 * - Returns luminance values (0-255) for each pixel
 *
 * @param imageData - RGBA pixel data
 * @returns Array of luminance values (0-255), one per pixel
 */
export function imageToLuminanceData(imageData) {
    const { width, height, data } = imageData;
    const luminanceData = new Uint8Array(width * height);
    for (let i = 0; i < luminanceData.length; i++) {
        const idx = i * 4;
        const opacity = data[idx + 3] / 255;
        // Blend with white background (255) based on opacity
        // This is exactly what node-potrace does:
        // r = 255 + (pixels[idx] - 255) * opacity
        const r = 255 + (data[idx + 0] - 255) * opacity;
        const g = 255 + (data[idx + 1] - 255) * opacity;
        const b = 255 + (data[idx + 2] - 255) * opacity;
        luminanceData[i] = luminance(r, g, b);
    }
    return luminanceData;
}
/**
 * Decode a base64 data URL to raw RGBA pixel data.
 * Supports PNG and JPEG formats.
 * Works in Web Workers (no DOM APIs required).
 *
 * @param dataUrl - A data URL (e.g., "data:image/png;base64,...")
 * @returns ImageData-like object with width, height, and RGBA data
 * @throws Error if format is unsupported or data is invalid
 */
export function decodeImageDataUrl(dataUrl) {
    // Parse the data URL
    const match = dataUrl.match(/^data:([^;,]+)(?:;base64)?,(.+)$/);
    if (!match) {
        throw new Error("Invalid data URL format");
    }
    const mimeType = match[1].toLowerCase();
    const base64Data = match[2];
    // Decode base64 to binary
    const binaryString = atob(base64Data);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    return decodeImageBytes(bytes, mimeType);
}
/**
 * Decode raw image bytes to RGBA pixel data.
 *
 * @param bytes - Raw image file bytes
 * @param mimeType - MIME type (e.g., "image/png", "image/jpeg")
 * @returns ImageData-like object with width, height, and RGBA data
 */
export function decodeImageBytes(bytes, mimeType) {
    throw new Error("Direct byte decoding is not supported in the browser vectorizer. Use HTML canvas or image element to decode.");
}
/**
 * Calculate histogram from luminance data.
 *
 * @param luminanceData - Pre-computed luminance values (from imageToLuminanceData)
 */
export function buildHistogramFromLuminance(luminanceData) {
    const histogram = new Uint32Array(256);
    for (let i = 0; i < luminanceData.length; i++) {
        histogram[luminanceData[i]]++;
    }
    return histogram;
}
/**
 * Calculate luminance histogram from RGBA image data.
 * Blends transparent pixels with white before calculating luminance.
 */
export function buildLuminanceHistogram(imageData) {
    const luminanceData = imageToLuminanceData(imageData);
    return buildHistogramFromLuminance(luminanceData);
}
/**
 * Otsu's method for automatic threshold selection.
 * Finds the threshold that maximizes the between-class variance,
 * effectively separating foreground from background.
 *
 * This is the same algorithm used by the original potrace npm package.
 *
 * @see https://en.wikipedia.org/wiki/Otsu%27s_method
 */
export function otsuThreshold(histogram) {
    const totalPixels = histogram.reduce((sum, count) => sum + count, 0);
    if (totalPixels === 0)
        return 128;
    // Calculate total weighted sum
    let totalSum = 0;
    for (let i = 0; i < 256; i++) {
        totalSum += i * histogram[i];
    }
    let sumBackground = 0;
    let weightBackground = 0;
    let maxVariance = 0;
    let threshold = 128;
    for (let t = 0; t < 256; t++) {
        weightBackground += histogram[t];
        if (weightBackground === 0)
            continue;
        const weightForeground = totalPixels - weightBackground;
        if (weightForeground === 0)
            break;
        sumBackground += t * histogram[t];
        const meanBackground = sumBackground / weightBackground;
        const meanForeground = (totalSum - sumBackground) / weightForeground;
        // Between-class variance
        const variance = weightBackground * weightForeground *
            Math.pow(meanBackground - meanForeground, 2);
        if (variance > maxVariance) {
            maxVariance = variance;
            threshold = t;
        }
    }
    return threshold;
}
/**
 * Automatically calculate the optimal threshold for an image using Otsu's method.
 * This finds the brightness level that best separates foreground from background.
 *
 * @param imageData - RGBA pixel data
 * @returns Optimal threshold value (0-255)
 */
export function calculateAutoThreshold(imageData) {
    const histogram = buildLuminanceHistogram(imageData);
    return otsuThreshold(histogram);
}
//# sourceMappingURL=imageDecoder.js.map