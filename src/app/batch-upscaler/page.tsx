import { WorkedExample } from "@/components/guides/worked-example";
import { pageMetadata } from "@/lib/seo";
import { BatchUpscalerTool } from "@/components/batch-upscaler/batch-upscaler-tool";
import { BreadcrumbSchema, WebAppSchema, FAQPageSchema } from "@/components/schema-scripts";
import { SITE_URL as SITE } from "@/lib/constants";
import { ToolLinks } from "@/components/layout/tool-links";
import { ToolSynergyBanner } from "@/components/layout/tool-synergy-banner";

export const metadata = pageMetadata({
  title: "Batch Image Upscaler: Enlarge Photos to 4K",
  description: "Upscale multiple images in bulk online free without AI. Enlarge batches of PNG, JPG, and WebP photos to 2x, 4x, or 4K UHD and download in a single ZIP file.",
  path: "/batch-upscaler",
  image: "/og/og-upscaler.png",
});

const heading = "text-[1.25rem] font-extrabold text-[var(--text-primary)] mt-10 mb-3";
const subHeading = "text-[1.05rem] font-bold text-[var(--text-primary)] mt-6 mb-2";

const questions = [
  {
    question: "How do I upscale multiple images at once?",
    answer: "Select or drag-and-drop your folder of photos into SquarePic Batch Upscaler. Choose your target magnification (2x, 3x, 4x, or 4K UHD) and sharpening preference, then click 'Upscale All Images'. Once finished, click 'Download ZIP' to save all enlarged files in one archive.",
  },
  {
    question: "How many images can I upscale in a single batch?",
    answer: "You can batch process dozens of images at once (typically 10 to 50 photos per batch depending on your device's available browser memory). Processing is throttled concurrently to prevent browser freezes.",
  },
  {
    question: "Does the batch upscaler use AI or cloud servers?",
    answer: "No. The entire batch processing runs locally inside your browser using hardware-accelerated HTML5 Canvas. Your images are never sent across the network to external servers or cloud AI providers.",
  },
  {
    question: "What happens if images in the batch have different aspect ratios?",
    answer: "Each photo keeps its proportions. The 4K UHD preset targets a 3840 px long edge for sources from 480 to 3839 px. Larger photos keep their dimensions within the output limits. Smaller photos exceed the 8× limit.",
  },
  {
    question: "Can I download individual upscaled images without extracting the ZIP?",
    answer: "Yes. Every image card in the batch view has its own direct download button in addition to the bulk ZIP download option.",
  },
  {
    question: "Is there any charge or subscription required?",
    answer: "No, SquarePic Batch Upscaler is 100% free with no credits, subscriptions, or watermarks.",
  },
];

export default function BatchUpscalerPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: SITE }, { name: "Batch Image Upscaler", url: `${SITE}/batch-upscaler` }]} />
      <WebAppSchema
        name="SquarePic - Batch Image Upscaler"
        url={`${SITE}/batch-upscaler`}
        description="Upscale multiple images to 4K resolution online free without AI. Multi-file batch processing with one-click ZIP download."
        dateModified="2026-12-12"
      />
      <FAQPageSchema questions={questions} />

      <BatchUpscalerTool />
      <WorkedExample tool="batch-upscaler" />

      <ToolSynergyBanner current="/batch-upscaler" />

      <ToolLinks current="/batch-upscaler" />

      <section className="max-w-[900px] mx-auto px-4 pb-16 text-[0.9rem] text-[var(--text-tertiary)] leading-relaxed">
        <h2 className={heading}>How to bulk upscale photos to 4K online free</h2>
        <p>
          SquarePic Batch Image Upscaler allows e-commerce store owners, photographers, realtors, and designers to enlarge entire photo collections in a few clicks. Rather than uploading photos one by one to slow AI servers with strict credit caps, you can queue dozens of high-res upscales directly on your machine.
        </p>

        <ol className="list-decimal pl-5 space-y-2 mt-4">
          <li><strong>Select Multiple Files:</strong> Drag and drop up to 50 photos (PNG, JPEG, or WebP) into the drop zone.</li>
          <li><strong>Choose Universal Upscale Settings:</strong> Select a target multiplier—such as <em>2x HD</em>, <em>4x Super</em>, or <em>4K UHD</em>—and choose your sharpening preference (Off, Subtle, Crisp, or Ultra).</li>
          <li><strong>Execute Queue:</strong> Click <strong>Upscale All Images</strong>. Watch real-time progress indicators as each image is resampled and enhanced.</li>
          <li><strong>Export Bulk Archive:</strong> Download finished items individually or click <strong>Download ZIP</strong> to export all enlarged photos in one organized file.</li>
        </ol>

        <h2 className={heading}>Why use client-side batch upscaling?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          <div className="bg-[var(--bg-surface)] border border-[var(--accent)]/20 rounded-xl p-4">
            <h3 className="text-base font-bold text-[var(--accent)] mb-2">Maximum Efficiency & Speed</h3>
            <p className="text-[0.85rem] text-[var(--text-secondary)] m-0">
              Traditional cloud tools make you wait for server queues and throttled bandwidth. In-browser processing utilizes your local GPU and CPU cores, scaling images immediately with zero network delay.
            </p>
          </div>

          <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-xl p-4">
            <h3 className="text-base font-bold text-[var(--text-primary)] mb-2">Zero Per-Image Credit Limits</h3>
            <p className="text-[0.85rem] text-[var(--text-tertiary)] m-0">
              Commercial AI upscalers charge 10¢ to 50¢ per upscaled frame, quickly becoming unaffordable for batches of 50 or 100 images. SquarePic is completely free with no usage caps.
            </p>
          </div>
        </div>

        <h2 className={heading}>Ideal use cases for batch upscaling</h2>
        <h3 className={subHeading}>E-Commerce Product Catalogs</h3>
        <p>
          Online marketplaces like Amazon, Shopify, and Etsy require high-resolution product imagery so customers can zoom in on fine materials and stitching. Bulk upscaling turns standard supplier photos into crisp high-resolution assets in seconds.
        </p>

        <h3 className={subHeading}>Real Estate & Architecture Portfolios</h3>
        <p>
          Expand property gallery photos and architectural floor plans for high-DPI retina displays and print marketing collateral without distortion or waxy generative artifacts.
        </p>

        <h3 className={subHeading}>Scanned Document & Artwork Archives</h3>
        <p>
          Enlarge scanned family photos, historical documents, and illustrations to 4K resolution and inspect the paper texture and fine lines before printing.
        </p>
      </section>
    </>
  );
}
