import { OutputExample } from "./output-example";

const files = [
  { src: "/examples/square-source.png", label: "Source PNG", width: 600, height: 400, size: "1.9 KB", alt: "Original test artwork with red and blue edges on a transparent canvas" },
  { src: "/examples/upscale-2x.png", label: "2× PNG", width: 1200, height: 800, size: "21.8 KB", alt: "The test artwork exported at double its original dimensions" },
  { src: "/examples/upscale-4x.png", label: "4× PNG", width: 2400, height: 1600, size: "79.1 KB", alt: "The test artwork exported at four times its original dimensions" },
];

export function UpscaleOutputExample() {
  return (
    <OutputExample files={files} showTransparency>
      Both exports use Smart Sharpen and preserve transparency. Choose 2× when 1200 × 800 px is enough, or 4× when you need 2400 × 1600 px and can use a larger file.
      The previews share a display size. Open the downloads at 100% to inspect the edges and see how the original detail holds up.
    </OutputExample>
  );
}
