// Browser entry point. See docs/image-examples.md for the local build instructions.
import JSZip from "jszip";
import { convertImage } from "../src/lib/convert-image";
import { cropImage } from "../src/lib/crop-image";
import { loadImage } from "../src/lib/compressor-utils";
import { canvasBlob, downloadBlob } from "../src/lib/image-export";
import { upscaleImage } from "../src/lib/upscaler-utils";
import { processSharpen, SHARPEN_PRESETS } from "../src/lib/sharpen-utils";
import { enhanceImage, ENHANCE_PRESETS } from "../src/lib/enhancer-utils";
import { renderPixelArtCanvas, createSamplePixelArtSprite } from "../src/lib/pixel-art-utils";
import { renderWallpaperCanvas } from "../src/lib/wallpaper-utils";
import { embedDpiMetadata } from "../src/lib/dpi-utils";
import { renderToCanvas } from "../src/lib/editor-renderer";
import presets from "../src/data/social-presets.json";
import examples from "../src/data/resize-examples.json";

const photos = ["coffee.png", "chelsea.png", "rocket.jpg", "hubble_deep_field.jpg", "astronaut.png",
  "camera.png", "brick.png", "grass.png", "gravel.png", "clock_motion.png"];
const zip = new JSZip();
const info = {};
const results = [];
const status = document.querySelector("pre");

function rgb(img) {
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, 0, 0);
  return ctx.getImageData(0, 0, canvas.width, canvas.height).data;
}

// RGB error in the browser's default sRGB canvas. All reference photographs are opaque.
function psnr(source, output) {
  if (source.length !== output.length) throw Error("Mismatched pixel counts");
  let error = 0;
  for (let i = 0; i < source.length; i++) {
    if (i % 4 !== 3) error += (source[i] - output[i]) ** 2;
    else if (source[i] !== 255 || output[i] !== 255) throw Error("Expected opaque photos");
  }
  return error === 0 ? null : Number((10 * Math.log10(255 ** 2 * source.length * 0.75 / error)).toFixed(2));
}

async function save(name, blob) {
  const url = URL.createObjectURL(blob);
  try {
    const img = await loadImage(url);
    info[name] = { width: img.naturalWidth, height: img.naturalHeight, bytes: blob.size };
    zip.file(name, await blob.arrayBuffer());
    return img;
  } finally {
    URL.revokeObjectURL(url);
  }
}
const png = (name, canvas) => canvasBlob(canvas, "image/png").then(blob => save(name, blob));

async function render() {
  let coffeeWebp;
  for (const file of photos) {
    status.textContent = "Measuring " + file;
    const img = await loadImage(file);
    const pixels = rgb(img);
    const source = await (await fetch(file)).blob();
    info[file] = { width: img.naturalWidth, height: img.naturalHeight, bytes: source.size };
    for (const format of ["png", "jpeg", "webp"]) {
      const blob = await convertImage(img, format, 0.8);
      const name = file.split(".")[0] + "-export." + (format === "jpeg" ? "jpg" : format);
      const decoded = await save(name, blob);
      if (name === "coffee-export.webp") coffeeWebp = decoded;
      if (decoded.naturalWidth !== img.naturalWidth || decoded.naturalHeight !== img.naturalHeight) throw Error(name);
      const db = psnr(pixels, rgb(decoded));
      if (format === "png" && db !== null) throw Error("PNG changed pixels");
      results.push({ file, format, name, db });
    }
  }

  status.textContent = "Rendering editing examples";
  const coffee = await loadImage("coffee.png");
  const cat = await loadImage("chelsea.png");
  const rocket = await loadImage("rocket.jpg");
  await save("coffee-crop.png", await cropImage(coffee, { x: 100, y: 0, w: 400, h: 400 }, "png", 100));
  await save("coffee-300.png", await embedDpiMetadata(await (await fetch("coffee.png")).blob(), 300));
  await save("rocket-300.jpg", await embedDpiMetadata(await (await fetch("rocket.jpg")).blob(), 300));
  await png("rocket-auto.png", (await enhanceImage(rocket, ENHANCE_PRESETS.auto)).canvas);
  await png("cat-focus.png", (await processSharpen(cat, SHARPEN_PRESETS["camera-blur"])).canvas);
  await png("cat-1x.png", (await upscaleImage(cat, 1, "crisp")).canvas);
  await png("cat-2x.png", (await upscaleImage(cat, 2, "crisp")).canvas);
  await png("coffee-2x.png", (await upscaleImage(coffee, 2, "crisp")).canvas);
  const sprite = createSamplePixelArtSprite();
  await png("potion.png", sprite);
  await png("potion-8x.png", renderPixelArtCanvas(sprite, { scale: 8 }));
  const wallpaper = renderWallpaperCanvas(rocket, {
    width: 3840, height: 2160, fitMode: "blur", blurRadius: 28, blurDarken: 20,
    solidColor: "#000000", panX: 50, panY: 50,
  });
  await save("launch-4k.webp", await canvasBlob(wallpaper, "image/webp", 0.95));

  for (const [key, { file, preset }] of Object.entries(examples)) {
    const { w, h } = presets[key].types[preset];
    const image = await loadImage(file);
    const canvas = document.createElement("canvas");
    renderToCanvas(canvas.getContext("2d"), canvas, {
      image, targetWidth: w, targetHeight: h, mode: "solid", backgroundColor: "#F0F5FA",
      cornerRadius: 0, paddingPercent: 0, imageScale: 100, blurAmount: 20,
    });
    await save(key + "-fit.webp", await canvasBlob(canvas, "image/webp"));
  }
  for (const [input, img] of Object.entries({ png: coffee, jpg: rocket, webp: coffeeWebp })) {
    for (const target of ["png", "jpg", "webp", "ico"]) {
      if (input === target || (target === "ico" && input === "webp")) continue;
      const blob = await convertImage(img, target === "jpg" ? "jpeg" : target, 0.8);
      await save(input + "-to-" + target + "." + target, blob);
    }
  }
  const browser = navigator.userAgent.match(/Chrome\/[\d.]+/)?.[0] || navigator.userAgent;
  zip.file("measurements.json", JSON.stringify({ browser, info, results }, null, 2) + "\n");
  const csv = ["source,width,height,source_bytes,output,format,quality,output_bytes,rgb_psnr_db"];
  for (const { file, format, name, db } of results) {
    const { width, height, bytes } = info[file];
    csv.push([file, width, height, bytes, name, format, format === "png" ? "" : 80, info[name].bytes, db ?? "exact"].join(","));
  }
  zip.file("measurements.csv", csv.join("\n") + "\n");
  const blob = await zip.generateAsync({ type: "blob" });
  status.textContent = browser + " · " + results.length + " measurements · " + blob.size + " bytes";
  const button = document.querySelector("button");
  button.onclick = () => downloadBlob(blob, "squarepic-examples.zip");
  button.disabled = false;
}
render().catch(error => { status.textContent = error.stack || error.message; });
