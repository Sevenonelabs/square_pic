import { encodeICO } from "./encoders";
import { canvasBlob, FORMAT_MIME, verifyImageBlob, type OutputFormat } from "./image-export";

export async function convertImage(img: HTMLImageElement, format: OutputFormat, quality: number): Promise<Blob> {
  const canvas = document.createElement("canvas");
  if (format === "ico") {
    const factor = Math.min(1, 256 / Math.max(img.naturalWidth, img.naturalHeight));
    canvas.width = Math.max(1, Math.round(img.naturalWidth * factor));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * factor));
  } else {
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Image is too large for this browser.");
  if (format === "jpeg") { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, canvas.width, canvas.height); }
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  if (format === "ico") {
    return verifyImageBlob(await encodeICO(await canvasBlob(canvas, "image/png"), canvas.width, canvas.height), FORMAT_MIME.ico);
  }
  return canvasBlob(canvas, FORMAT_MIME[format], quality);
}
