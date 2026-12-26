import Link from "next/link";
import { WorkedExample } from "@/components/guides/worked-example";
import { pageMetadata } from "@/lib/seo";
import { BatchUpscalerTool } from "@/components/batch-upscaler/batch-upscaler-tool";
import { BreadcrumbSchema, WebAppSchema } from "@/components/schema-scripts";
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

export default function BatchUpscalerPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: SITE }, { name: "Batch Image Upscaler", url: `${SITE}/batch-upscaler` }]} />
      <WebAppSchema
        name="SquarePic - Batch Image Upscaler"
        url={`${SITE}/batch-upscaler`}
        description="Upscale multiple images to 4K resolution online free without AI. Multi-file batch processing with one-click ZIP download."
        dateModified="2026-12-26"
      />

      <BatchUpscalerTool />
      <WorkedExample tool="batch-upscaler" />

      <ToolSynergyBanner current="/batch-upscaler" />

      <ToolLinks current="/batch-upscaler" />

      <section className="max-w-[900px] mx-auto px-4 pb-16 text-[0.9rem] text-[var(--text-tertiary)] leading-relaxed">
        <h2 className={heading}>Choose a scale for a mixed batch</h2>
        <p>
          Start with the smallest and largest photos in your folder. At 2×, a 900 × 600 product photo becomes
          1800 × 1200 and a 600 × 900 portrait becomes 1200 × 1800. Choose 4K UHD if both need a long edge
          of 3840 pixels. The two exports will measure 3840 × 2560 and 2560 × 3840.
        </p>
        <h3 className={subHeading}>Which photos need a separate run?</h3>
        <p>
          A 400 px thumbnail would need 9.6× enlargement to reach 3840 px. The tool allows up to 8×, so move
          that file into a 2× or 4× batch. A photo already at least 3840 px on its long edge keeps its original
          dimensions in 4K mode. Each result must fit within 40 million pixels and 16,384 pixels per side.
        </p>
        <h3 className={subHeading}>Check the archive before closing the tab</h3>
        <p>
          Choose PNG for transparent logos and JPEG for photos that need a white background. Select
          <strong> Upscale All Images</strong> and compare the completed count with the number you added.
          The ZIP contains successful exports. If a file failed, download the completed group before changing
          the settings. Changing the format, scale, clarity or quality clears the previous results.
        </p>
        <p className="mt-3">
          See the <Link className="underline" href="/docs/batch-image-upscaler">batch controls and file limits</Link>
          {" "}or <Link className="underline" href="/guides/how-to-bulk-upscale-images#planning-batches">plan a batch for limited memory</Link>.
        </p>
      </section>
    </>
  );
}
