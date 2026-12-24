import { WorkedExample } from "@/components/guides/worked-example";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { UpscalerTool } from "@/components/upscaler/upscaler-tool";
import { BreadcrumbSchema, WebAppSchema, FAQPageSchema } from "@/components/schema-scripts";
import { SITE_URL as SITE } from "@/lib/constants";
import { ToolLinks } from "@/components/layout/tool-links";
import { ToolSynergyBanner } from "@/components/layout/tool-synergy-banner";
import { UpscaleOutputExample } from "@/components/guides/upscale-output-example";

export const metadata = pageMetadata({
  title: "4K Image Upscaler: Photo Enhancer Without AI",
  description: "Enhance photos without AI at their original size or upscale 2×, 3×, 4× or to a 3840 px long edge. Compare sharpness and save PNG, JPG or WebP in your browser.",
  path: "/upscaler",
  image: "/og/og-upscaler.png",
});

const heading = "text-[1.25rem] font-extrabold text-[var(--text-primary)] mt-10 mb-3";
const subHeading = "text-[1.05rem] font-bold text-[var(--text-primary)] mt-6 mb-2";
const linkStyle = "text-[var(--accent)] hover:underline";

const questions = [
  {
    question: "How do I convert an image to 4K resolution without AI?",
    answer: "Open a photo, choose 4K and check both output dimensions. A 1920 × 1080 photo doubles to 3840 × 2160. A 1280 × 720 photo triples to the same size. A 1200 × 900 photo becomes 3840 × 2880 because the editor keeps its 4:3 proportions.",
  },
  {
    question: "Can I enhance a photo without changing the size?",
    answer: "Choose 1× and start with Subtle for a portrait or Crisp for a sharper edge. Select Enhance at original size. Compare both sides of the preview, then download PNG to avoid an extra round of lossy compression. The file size in bytes can change.",
  },
  {
    question: "How does the non-AI upscaler work?",
    answer: "Your browser draws the image onto a canvas with high-quality smoothing. Optional sharpening increases the contrast between each pixel and the average of its 3 × 3 neighborhood. This can emphasize existing edges, grain and compression artifacts. It cannot recover missing letters or faces.",
  },
  {
    question: "Why is 4K unavailable for my photo?",
    answer: "The largest automatic enlargement is 8×. A 400 px source would need 9.6× to reach 3840 px. Try 4× for a 1600 px export, or find a larger original. At 3840 px or above, choose 1× to keep your dimensions. All modes have a 40 million pixel limit and a maximum of 16,384 px per side.",
  },
  {
    question: "What should I use for a transparent logo or a sprite?",
    answer: "Save transparent graphics as PNG and inspect their edges on a contrasting background. For pixel art, use integer scaling without smoothing so that each source pixel stays a solid block.",
  },
];

export default function UpscalerPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: SITE }, { name: "Image Upscaler", url: `${SITE}/upscaler` }]} />
      <WebAppSchema
        name="SquarePic - 4K Image Upscaler & Non-AI Enhancer"
        url={`${SITE}/upscaler`}
        description="Sharpen at original size or enlarge up to a 3840 px long edge without AI, directly in your browser."
        dateModified="2026-12-12"
      />
      <FAQPageSchema questions={questions} />
      <UpscalerTool />
      <WorkedExample tool="upscaler" />
      <ToolSynergyBanner current="/upscaler" />

      <section className="max-w-[900px] mx-auto px-4 pb-16 text-[0.9rem] text-[var(--text-tertiary)] leading-relaxed">
        <h2 className={heading}>Compare actual 2× and 4× downloads</h2>
        <UpscaleOutputExample />

        <h2 className={heading}>Choose a size before you sharpen</h2>
        <p>For a full-screen background, compare your screen shape with the photo first.
          If you need exactly 3840 × 2160, use the <Link href="/4k-wallpaper-resizer" className={linkStyle}>wallpaper resizer</Link> to crop or fill the empty space.
          For a print, <Link href="/guides/how-to-enlarge-a-photo#planner" className={linkStyle}>calculate the pixels you need</Link> from the paper size and print density.</p>
        {questions.map(({ question, answer }) => (
          <div key={question}>
            <h3 className={subHeading}>{question}</h3>
            <p>{answer}</p>
          </div>
        ))}
        <p className="mt-6">For a different task, try the <Link href="/photo-enhancer" className={linkStyle}>photo enhancer for lighting and color</Link>, <Link href="/pixel-art-upscaler" className={linkStyle}>pixel art upscaler</Link> or <Link href="/batch-upscaler" className={linkStyle}>batch upscaler</Link>.</p>
      </section>
      <ToolLinks current="/upscaler" />
    </>
  );
}
