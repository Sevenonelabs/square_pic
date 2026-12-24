import { WorkedExample } from "@/components/guides/worked-example";
import { pageMetadata } from "@/lib/seo";
import { WallpaperTool } from "@/components/wallpaper/wallpaper-tool";
import { BreadcrumbSchema, WebAppSchema, FAQPageSchema } from "@/components/schema-scripts";
import { SITE_URL as SITE } from "@/lib/constants";
import { ToolLinks } from "@/components/layout/tool-links";
import { ToolSynergyBanner } from "@/components/layout/tool-synergy-banner";

export const metadata = pageMetadata({
  title: "4K Wallpaper Resizer & Cropper: Fit to 4K",
  description: "Resize and crop any image into a 4K UHD, Ultrawide, or mobile wallpaper. One-click presets with ambient blur background fill and screen preview overlays.",
  path: "/4k-wallpaper-resizer",
  image: "/og/og-home.png",
});

const heading = "text-[1.25rem] font-extrabold text-[var(--text-primary)] mt-10 mb-3";

const questions = [
  {
    question: "What is the exact resolution of a 4K desktop wallpaper?",
    answer: "Standard 4K Ultra HD (UHD) desktop resolution is 3840 × 2160 pixels with a 16:9 widescreen aspect ratio. Cinema 4K (DCI) is 4096 × 2160 pixels (17:9 aspect ratio).",
  },
  {
    question: "What resolution do I need for a 21:9 Ultrawide wallpaper?",
    answer: "Most 34-inch curved ultrawide monitors use 3440 × 1440 pixels (UW-QHD). Super ultrawide 49-inch dual monitors use 5120 × 1440 pixels (32:9 aspect ratio).",
  },
  {
    question: "How does Blur Background Fill work for wallpapers?",
    answer: "If your source image doesn't match a widescreen 16:9 or 21:9 ratio (such as a square Instagram photo or vertical portrait), Blur Background Fill fits your entire photo in the center while generating a smooth, blurred, color-matched ambient background behind it. This eliminates harsh black pillarboxes while keeping desktop icons readable.",
  },
  {
    question: "Will setting a lower resolution photo as a 4K wallpaper make it blurry?",
    answer: "If you stretch a 1080p image across a 4K monitor, pixels get enlarged 4x which can look soft. We recommend upscaling your photo first with our free non-AI 4K Image Upscaler to sharpen fine edge details before creating your wallpaper.",
  },
  {
    question: "Which export format is best for desktop wallpapers?",
    answer: "PNG is recommended for high-end OLED and retina monitors because it offers 100% lossless pixel fidelity without JPEG compression artifacts or color banding. High-quality JPEG (95%) is also supported for smaller file sizes.",
  },
];

export default function WallpaperResizerPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE },
          { name: "4K Wallpaper Resizer", url: `${SITE}/4k-wallpaper-resizer` },
        ]}
      />
      <WebAppSchema
        name="SquarePic - 4K Wallpaper Resizer & Cropper"
        url={`${SITE}/4k-wallpaper-resizer`}
        description="One-click crop, resize, and fit photos for 4K UHD, Ultrawide, and smartphone wallpapers with ambient blur background fill."
        dateModified="2026-12-12"
      />
      <FAQPageSchema questions={questions} />

      <WallpaperTool />
      <WorkedExample tool="4k-wallpaper-resizer" />

      <ToolSynergyBanner current="/4k-wallpaper-resizer" />

      <ToolLinks current="/4k-wallpaper-resizer" />

      <section className="max-w-[900px] mx-auto px-4 pb-16 text-[0.9rem] text-[var(--text-tertiary)] leading-relaxed">
        <h2 className={heading}>How to Fit Any Photo to 4K Monitor Resolution</h2>
        <p>
          High-resolution 4K displays and curved ultrawide monitors bring incredible desktop clarity, but finding wallpapers that fit their exact aspect ratios can be difficult. Setting an image with mismatched dimensions usually results in ugly black bars on the sides (pillarboxing) or severe distortion from forced stretching.
        </p>
        <p className="mt-3">
          SquarePic 4K Wallpaper Resizer gives you two elegant solutions:
        </p>
        <ul className="list-disc pl-5 space-y-2 mt-2">
          <li><strong>Fill & Crop:</strong> Fills the screen completely with zero borders. Use the interactive pan sliders to position the most compelling part of your photo inside the frame.</li>
          <li><strong>Ambient Blur Fill:</strong> Displays your complete uncropped photograph in crisp focus at the center, surrounded by an aesthetically blurred, darkened version of your own image that matches your desktop theme seamlessly.</li>
        </ul>

        <h2 className={heading}>Popular Wallpaper Resolutions Cheat Sheet</h2>
        <div className="overflow-x-auto my-4 border border-[var(--border)] rounded-xl">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[var(--hover)] border-b border-[var(--border)] text-[var(--text-primary)]">
                <th className="p-3 font-bold">Category</th>
                <th className="p-3 font-bold">Resolution (px)</th>
                <th className="p-3 font-bold">Aspect Ratio</th>
                <th className="p-3 font-bold">Target Devices</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              <tr>
                <td className="p-3 font-semibold text-[var(--text-primary)]">4K UHD</td>
                <td className="p-3 text-[var(--accent)] font-semibold">3840 × 2160</td>
                <td className="p-3">16:9</td>
                <td className="p-3">Standard 4K PC monitors, 4K TVs</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[var(--text-primary)]">Ultrawide QHD</td>
                <td className="p-3 text-[var(--accent)] font-semibold">3440 × 1440</td>
                <td className="p-3">21:9</td>
                <td className="p-3">34-inch curved gaming & productivity monitors</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[var(--text-primary)]">Super Ultrawide</td>
                <td className="p-3 text-[var(--accent)] font-semibold">5120 × 1440</td>
                <td className="p-3">32:9</td>
                <td className="p-3">49-inch curved dual-QHD displays</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[var(--text-primary)]">2K / QHD</td>
                <td className="p-3 text-[var(--accent)] font-semibold">2560 × 1440</td>
                <td className="p-3">16:9</td>
                <td className="p-3">1440p gaming displays, 27-inch iMacs</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[var(--text-primary)]">iPhone Pro Max</td>
                <td className="p-3 text-[var(--accent)] font-semibold">1290 × 2796</td>
                <td className="p-3">9:19.5</td>
                <td className="p-3">iPhone 16 / 15 Pro Max lock & home screens</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
