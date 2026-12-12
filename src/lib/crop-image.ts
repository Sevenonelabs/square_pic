import { canvasBlob } from "./image-export";

export function cropImage(
  img: HTMLImageElement,
  region: { x: number; y: number; w: number; h: number },
  expFormat: "jpeg" | "webp" | "png",
  expQuality: number,
) {
  const out = document.createElement("canvas");
  out.width = region.w; out.height = region.h;
  const ctx = out.getContext("2d");
  if (!ctx) throw new Error("Could not create the cropped image.");
  if (expFormat === "jpeg") { ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, out.width, out.height); }
  ctx.drawImage(img, region.x, region.y, region.w, region.h, 0, 0, region.w, region.h);
  return canvasBlob(out, `image/${expFormat}`, expQuality / 100);
}
