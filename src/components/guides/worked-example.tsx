import Image from "next/image";
import Link from "next/link";
import { info } from "@/data/image-measurements.json";
import examples from "@/data/resize-examples.json";
import presets from "@/data/social-presets.json";
import { OutputExample } from "./output-example";

const section = "mx-auto my-7 w-full min-w-0 max-w-[900px] px-4 text-[var(--text-secondary)] leading-relaxed";
const heading = "text-xl font-extrabold text-[var(--text-primary)] mb-3";
const link = "text-[var(--accent)] underline underline-offset-4";
const credits = <Link href="/converter#sources" className={link}>Photo credits and test method</Link>;

export function sample(name: string, label: string, subject: string) {
  const { width, height, bytes } = info[name as keyof typeof info];
  return { src: "/examples/lab/" + name, label, alt: subject + " · " + label, width, height, size: (bytes / 1024).toFixed(1) + " KiB" };
}

const cat = "Tabby cat with fine whiskers";
const launch = "Falcon 9 launch pad at dusk";
const cup = "Coffee cup and spoon";
const sourceCat = sample("chelsea.png", "Original PNG", cat);
const sourceCup = sample("coffee.png", "Original PNG", cup);
const sourceRocket = sample("rocket.jpg", "Original JPEG", launch);
const doubleCat = sample("cat-2x.png", "2× Crisp", cat);

const recipes = {
  upscaler: {
    title: "Sharpen at 1× or enlarge at 2×?",
    files: [sourceCat, sample("cat-1x.png", "1× Crisp", cat), doubleCat],
    steps: "Try the cat at 1× with Crisp, then repeat at 2× and save both as PNG. Look at the whiskers at 100% zoom. The first file keeps the original dimensions. The second has four times as many pixels. If you see bright outlines along the fur, try Subtle.",
  },
  "batch-upscaler": {
    title: "Double two photos in one batch",
    files: [sourceCat, doubleCat],
    steps: "Add the cat and coffee photos together. Choose 2×, Crisp and PNG, then extract the ZIP. Check each width against its own original. Both widths should double even though the photos started at different sizes.",
  },
  "dpi-converter": {
    title: "What changes at 300 DPI?",
    files: [sourceCup, sample("coffee-300.png", "300 DPI PNG", cup)],
    steps: "Choose metadata only, set the density to 300 DPI and export PNG. In a print dialog that reads the density tag, turn off scaling. The expected print size is 600 ÷ 300 by 400 ÷ 300, or 2 × 1.33 inches. The browser previews should look identical.",
  },
  "4k-wallpaper-resizer": {
    title: "Fit a launch photo to a 4K desktop",
    files: [sourceRocket, sample("launch-4k.webp", "4K Blur Fill", launch)],
    steps: "Select 3840 × 2160 and Blur Fill. Center the photo, set blur to 28 and darkening to 20%, then save as WebP at 95. Look at the left and right edges. The blurred bands extend the sky while keeping the full height of the launch tower.",
  },
  "photo-enhancer": {
    title: "Adjust a twilight photo without resizing",
    files: [sourceRocket, sample("rocket-auto.png", "Auto Enhance", launch)],
    steps: "Choose Auto Enhance and save as PNG. Compare the shadows at the base of the tower, then inspect the dark sky at full size. If you see more grain than you want, reduce clarity before increasing brightness again.",
  },
  "sharpen-image": {
    title: "Check for halos around whiskers",
    files: [sourceCat, sample("cat-focus.png", "Soft Focus", cat)],
    steps: "Choose Soft Focus and export as PNG. Open both downloads at 100% and compare the whiskers against the darker fur. Reduce the amount if a second bright line appears next to a whisker. Heavy motion blur needs a better source.",
  },
  "pixel-art-upscaler": {
    title: "Turn one sprite pixel into an 8 × 8 block",
    files: [sample("potion.png", "Original sprite", "Potion bottle"), sample("potion-8x.png", "8× PNG", "Potion bottle")],
    steps: "Load the potion, choose 8× and save as PNG without a grid. Each step along the bottle edge should now be eight pixels wide. The two previews look alike because they occupy equal space. Open both files at actual size to see the difference.",
  },
  cropper: {
    title: "Make a centered square without stretching the cup",
    files: [sourceCup, sample("coffee-crop.png", "Square crop", cup)],
    steps: "Choose 1:1 and center the largest square that fits the 600 × 400 image. Export PNG. The crop removes 100 pixels from each side and keeps all 400 rows. Check the spoon near the edge before using this crop for a product listing.",
  },
};

export function WorkedExample({ tool, tutorial = false }: { tool: keyof typeof recipes; tutorial?: boolean }) {
  const { title, files, steps } = recipes[tool];
  return (
    <section className={tutorial ? "my-8" : section}>
      <h2 className={heading}>{title}</h2>
      <p>{steps}</p>
      <OutputExample files={files} showTransparency={tool === "pixel-art-upscaler"}>
        {tutorial && <Link href={`/${tool}`} className={link}>Try these settings in the editor</Link>}
        {tool !== "pixel-art-upscaler" && <span className="block">{credits}</span>}
        {tool === "pixel-art-upscaler" && "The checkerboard represents transparency."}
      </OutputExample>
      {tool === "dpi-converter" && <OutputExample files={[sourceRocket, sample("rocket-300.jpg", "300 DPI JPEG", launch)]}>
        Try the same density with JPEG input and output. Check the JFIF density in a metadata viewer. Some applications give embedded Exif data priority or ignore print density. Verify the print preview before sending a file to a printer.
      </OutputExample>}
      {tool === "batch-upscaler" && <OutputExample files={[sourceCup, sample("coffee-2x.png", "2× Crisp", cup)]}>
        The second output measures 1200 × 800. Using the same scale keeps each photo’s proportions.
      </OutputExample>}
    </section>
  );
}

const subjects: Record<string, string> = {
  "coffee.png": cup, "chelsea.png": cat, "rocket.jpg": launch,
  "camera.png": "Photographer with a tripod", "hubble_deep_field.jpg": "Distant galaxies in the Hubble deep field",
};

export function ResizeExample({ platform, tutorial = false }: { platform: string; tutorial?: boolean }) {
  const story = platform === "reels";
  const key = (story ? "tiktok" : platform) as keyof typeof examples;
  if (!Object.hasOwn(examples, key)) return null;
  const { file, preset } = examples[key];
  const settings = presets[key];
  const labels: Record<string, { label: string }> = settings.types;
  const label = story ? "Stories/Reels" : labels[preset].label;
  const source = sample(file, "Original", subjects[file]);
  const output = sample(key + "-fit.webp", label, subjects[file]);
  const scale = Math.min(output.width / source.width, output.height / source.height);
  const horizontal = output.width / source.width > output.height / source.height;
  const gap = Math.round((horizontal ? output.width - source.width * scale : output.height - source.height * scale) / 2);
  const slug = story ? "instagram" : key === "twitter" ? "x-twitter" : key;
  return (
    <section className={tutorial ? "my-8" : section}>
      <h2 className={heading}>Fit a full photo into a {output.width} × {output.height} {label.toLowerCase()}</h2>
      <OutputExample files={[source, output]}>
        Choose {label}, set Solid to #F0F5FA, keep Zoom at 100% and set padding and corner radius to zero. Export WebP.
        The fitted photo measures about {Math.round(source.width * scale)} × {Math.round(source.height * scale)} px, leaving roughly {gap} px {horizontal ? "on each side" : "above and below"}.
        {tutorial && <Link className={`block mt-2 ${link}`} href={`/resize/${slug}?preset=${story ? "stories" : preset}#resizer`}>Try this in the {story ? "Instagram" : settings.label} editor</Link>}
        <span className="block mt-2">{credits}</span>
      </OutputExample>
      {key === "twitter" && <div className="flex items-center gap-4">
        <Image unoptimized width={88} height={88} src={output.src} alt="Circular preview of the cat avatar" className="shrink-0 rounded-full" />
        <p className="text-sm">The X profile picture download stays square. This circular preview hides the corners. Check that the eyes and ears sit inside the circle before uploading.</p>
      </div>}
    </section>
  );
}

const conversionChecks: Record<string, string> = {
  "png-to-jpg": "At quality 80 the coffee photo fits under a 50 KiB upload limit. Inspect the thin rim of the cup before choosing a lower setting. This sample is opaque. For a transparent product cutout, also check how the edge looks on white.",
  "png-to-webp": "The WebP of the coffee cup is about 38 KiB at quality 80. If you use this export on a storefront, inspect the spoon and saucer at full resolution. To test transparency separately, repeat with your own logo over the storefront background.",
  "jpg-to-webp": "At quality 80 the launch photo drops from about 110 KiB to 26 KiB. Open the downloads at actual size and compare the tower against the sky before replacing the original on a page.",
  "jpg-to-png": "The PNG needs about four times the storage of the launch JPEG. Zoom into the sky in both files. Converting preserves the decoded sky for further edits, including any banding already visible.",
  "webp-to-png": "This 38 KiB WebP expands to about 463 KiB as a PNG. Use the larger copy when an editor requires PNG. The cup still spans the same number of pixels in both files.",
  "webp-to-jpg": "For a JPG-only upload, the coffee photo converts to roughly 45 KiB at quality 80. The JPEG takes more space than the WebP you started with. Compare it with the upload limit before lowering quality.",
  "png-to-ico": "The whole coffee photo produces a rectangular icon. To make a square favicon, crop around the cup first. Preview at 16 pixels wide to see whether the handle is still recognizable.",
  "jpg-to-ico": "The launch scene shrinks from 640 pixels across to 256. At browser-tab size the tower occupies only a sliver of the icon. Crop closely around its silhouette and compare the two icons at the same display size.",
};

export function ConversionExample({ slug }: { slug: string }) {
  const [from, to] = slug.split("-to-");
  const source = from === "jpg" ? sourceRocket : from === "png" ? sourceCup : sample("coffee-export.webp", "Original WebP", cup);
  const result = sample(slug + "." + to, to.toUpperCase() + " export", from === "jpg" ? launch : cup);
  return (
    <section className={section}>
      <h2 className={heading}>Try this {from.toUpperCase()} file</h2>
      <OutputExample files={[source, result]}>
        {conversionChecks[slug]}
        <Link className={`mt-2 block ${link}`} href="/converter#benchmark">Compare ten photos across three formats</Link>
      </OutputExample>
    </section>
  );
}
