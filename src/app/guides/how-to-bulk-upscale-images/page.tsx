import { OutputExample } from "@/components/guides/output-example";
import Link from "next/link";
import { RelatedGuides } from "@/components/guides/related-guides";
import { ArticleSchema, BreadcrumbSchema } from "@/components/schema-scripts";
import { TableOfContents } from "@/components/guides/table-of-contents";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";

const PATH = "/guides/how-to-bulk-upscale-images";
const TITLE = "How to Bulk Upscale Images to 4K Online";
const DESCRIPTION = "Learn how to batch upscale collections of photos, e-commerce listings, and product shots to 4K resolution online free without credit caps or cloud queues.";
const link = "text-[var(--accent)] hover:underline";
const heading = "text-xl font-extrabold text-[var(--text-primary)] mt-8 mb-3";

const BULK_PASTRY_FILES = [
  { src: "/examples/guides/bulk-pastry-1x.webp", label: "Pastry 1× (3:2)", width: 450, height: 300, size: "34.1 KiB", alt: "Cream-filled Turkish pastry on dark slate at 450 by 300 pixels" },
  { src: "/examples/guides/bulk-pastry-2x.webp", label: "Pastry 2× Crisp (3:2)", width: 900, height: 600, size: "60.9 KiB", alt: "Same pastry upscaled 2x in a batch to 900 by 600 pixels keeping its 3:2 ratio" },
];

const BULK_PIANO_FILES = [
  { src: "/examples/guides/bulk-piano-1x.webp", label: "Piano 1× (4:3)", width: 480, height: 360, size: "63.5 KiB", alt: "Grand piano strings and duplex scaling at 480 by 360 pixels" },
  { src: "/examples/guides/bulk-piano-2x.webp", label: "Piano 2× Crisp (4:3)", width: 960, height: 720, size: "137.8 KiB", alt: "Same piano detail upscaled 2x in the same batch to 960 by 720 pixels keeping its 4:3 ratio" },
];

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  image: "/og/og-upscaler.png",
  article: true,
  publishedTime: "2026-11-28", modifiedTime: "2026-12-26",
});

export default function BulkUpscaleGuide() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Guides", url: `${SITE_URL}/guides` },
          { name: "Bulk upscale images", url: `${SITE_URL}${PATH}` },
        ]}
      />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        url={`${SITE_URL}${PATH}`}
        imageUrl={`${SITE_URL}/og/og-upscaler.png`}
        datePublished="2026-11-28"
        dateModified="2026-12-26"
        authorName="SevenOneLabs"
        authorUrl={`${SITE_URL}/author/sevenonelabs`}
      />
      <article className="max-w-[680px] w-full mx-auto px-4 py-8 text-base text-[var(--text-tertiary)] leading-relaxed">
        <Link href="/guides" className={`inline-flex min-h-11 items-center ${link}`}>
          &larr; All guides
        </Link>
        <h1 className="text-[1.8rem] font-extrabold text-[var(--text-primary)] tracking-tight mt-4 mb-3">
          {TITLE}
        </h1>
        <p className="mb-6">
          Published November 28, 2026 · Updated December 26, 2026 · By <Link href="/author/sevenonelabs" className={link}>SevenOneLabs</Link>
        </p>

        <p className="mb-6">
          Processing images one at a time is manageable for a single profile photo or desktop wallpaper. But for e-commerce store owners with 50 product shots, real estate agents cataloging home listings, or photographers prepping an entire client gallery, single-file upscalers become an exhausting bottleneck.
        </p>
        <p className="mb-6">
          Batch upscaling allows you to apply consistent magnification, high-precision interpolation, and edge sharpening across dozens of images in parallel, exporting the entire result in a clean ZIP file.
        </p>

        <TableOfContents
          items={[
            { id: "e-commerce-requirements", label: "Choosing a size for product listings", level: 2 },
            { id: "batch-challenges", label: "Challenges of Bulk Image Processing", level: 2 },
            { id: "aspect-ratio-handling", label: "Handling Mixed Aspect Ratios", level: 2 },
            { id: "step-by-step", label: "Step-by-Step Bulk Upscaling Workflow", level: 2 },
            { id: "compression-tips", label: "Optimizing Format & File Sizes After Upscaling", level: 2 },
            { id: "planning-batches", label: "Planning batches that stay within browser memory", level: 2 },
            { id: "quality-check", label: "Quality checks for an upscaled batch", level: 2 },
          ]}
        />

        <h2 id="e-commerce-requirements" className={heading}>
          Choosing a size for product listings
        </h2>
        <p>
          Check whether the listing form specifies a minimum width, a minimum long edge or a square canvas.
          These give different results for a portrait. A 900 × 1200 image enlarged 2× reaches 2400 px on
          the long edge, but its width is still only 1800 px. For a minimum width of 2000 px, choose 3×.
          For a square listing, check the crop after enlargement so the product label stays visible.
        </p>

        <h2 id="batch-challenges" className={heading}>
          Challenges of Bulk Image Processing
        </h2>
        <p>
          A 3840 × 2560 image needs about 37.5 MiB for one four-channel, 8-bit canvas. Two simultaneous
          renders can use 75 MiB for their output canvases alone. The original photos, sharpening buffers
          and finished downloads require additional memory. Test a small group first on a phone.
        </p>

        <h2 id="aspect-ratio-handling" className={heading}>
          Handling Mixed Aspect Ratios
        </h2>
        <p>
          When upscaling a folder containing landscape (3:2), portrait (4:5), and square (1:1) shots, universal pixel dimensions cannot be applied blindly without distorting the composition.
        </p>
        <p className="mt-3">
          The <Link href="/batch-upscaler" className={link}>SquarePic Batch Upscaler</Link> solves this by offering two scaling strategies:
        </p>
        <ul className="list-disc pl-5 space-y-2 mt-2 mb-4">
          <li><strong>Multiplier Scaling (2x, 3x, 4x):</strong> Scales both width and height by the same factor, perfectly preserving every photo&apos;s native aspect ratio.</li>
          <li><strong>4K UHD Preset:</strong> Targets a 3840 px long edge and preserves the aspect ratio. Separate photos under 480 px on the long edge into a 2× or 4× batch to avoid the 8× limit. Larger originals already at 3840 px or above keep their dimensions within the 40 million pixel and 16,384 px edge limits.</li>
        </ul>
        <OutputExample files={BULK_PASTRY_FILES}>
          Item 1 in a mixed-ratio batch at <strong>2× Crisp</strong>: the 3:2 pastry photo doubles from 450 × 300 to 900 × 600 px with zero cropping.{" "}
          <Link href="/batch-upscaler" className={link}>Open Batch Upscaler</Link>.
          <span className="mt-1 block text-xs text-[var(--text-tertiary)]">
            Photo: <a href="https://commons.wikimedia.org/wiki/File:2018-12-20-Turkish_pastry_with_cream_filling-1253.jpg" className="underline hover:text-[var(--accent)]">Turkish pastry</a> by Superbass (CC BY-SA 4.0).
          </span>
        </OutputExample>
        <OutputExample files={BULK_PIANO_FILES}>
          Item 2 in the same batch: the 4:3 piano photo doubles from 480 × 360 to 960 × 720 px, preserving its different proportions automatically.
          <span className="mt-1 block text-xs text-[var(--text-tertiary)]">
            Photo: <a href="https://commons.wikimedia.org/wiki/File:DuplexScaling.jpg" className="underline hover:text-[var(--accent)]">DuplexScaling</a> by Opus33 (Public domain).
          </span>
        </OutputExample>

        <h2 id="step-by-step" className={heading}>
          Step-by-Step Bulk Upscaling Workflow
        </h2>
        <ol className="list-decimal pl-5 space-y-3 mt-3 mb-5">
          <li>
            Open the <Link href="/batch-upscaler" className={link}>SquarePic Batch Image Upscaler</Link>.
          </li>
          <li>
            Select or drag-and-drop one or more image files (PNG, JPG, WebP) into the drop zone.
          </li>
          <li>
            Choose your target magnification (2x HD, 3x, 4x, or 4K UHD) and select your sharpening preference (Off, Subtle, Crisp, or Ultra).
          </li>
          <li>
            Select your preferred output format (PNG for lossless graphics, or JPEG/WebP with quality tuning for web listings).
          </li>
          <li>
            Click <strong>Upscale All Images</strong>. The background processing queue executes with progress indicators for each photo.
          </li>
          <li>
            Click <strong>Download ZIP</strong> to export all enlarged files in a single archive, or download specific files individually.
          </li>
        </ol>

        <h2 id="compression-tips" className={heading}>
          Optimizing Format & File Sizes After Upscaling
        </h2>
        <p>
          Doubling both dimensions gives four times as many pixels. Check the encoded file size before uploading. If you need to meet a byte limit, use the <Link href="/compressor" className={link}>image compressor</Link> and confirm the resulting dimensions because a tight limit can force a smaller image.
        </p>

        <h2 id="planning-batches" className={heading}>Planning batches that stay within browser memory</h2>
        <p>
          Group files by source dimensions, output format and intended scale. Splitting a large catalog into smaller groups also makes it easier to retry a failed photo without repeating the whole job.
        </p>
        <p className="mt-3">
          SquarePic caps output at 40 million pixels and 16,384 pixels along either edge. A 4000 x 3000 source already holds 12 million pixels; enlarging it 2x would ask for 48 million and fail the cap. Check each group against that limit. Mixed folders are easier to handle by splitting small thumbnails, medium web images and large camera files into separate runs. Process one group, download the ZIP, and close or reload the tab before starting the next to release memory.
        </p>
        <p className="mt-3">
          Keep the downloaded archive organized with clear folder names and avoid overwriting the originals. If a batch includes both transparent logos and photographs, export them separately: PNG preserves transparency and crisp edges for logos, while JPEG or WebP is smaller for photos. A ZIP archive is a container, not a compression format for images inside it; the individual exports still take the space they need.
        </p>

        <h2 id="quality-check" className={heading}>Quality checks for an upscaled batch</h2>
        <p>
          After the queue finishes, spot-check rather than assuming every file matched the expectation. Open at least one small image, one typical product shot and one image with text or fine patterns. View them at 100% and check that the overall sharpening level did not create pale halos around dark edges. A subtle setting is usually safer for a mixed folder because a stronger setting that looks good on buildings can exaggerate grain on skin or fabric.
        </p>
        <p className="mt-3">
          Confirm that the output dimensions follow the rule you selected. With multiplier scaling, width and height should both multiply by the same factor while keeping the aspect ratio. With the 4K preset, the long edge should be capped at 3840 pixels where the source allows it. If a file was already larger, it should not have been enlarged beyond the stated limits. Keep a simple note of the batch settings so a later export can match the first one. For a single image that needs careful inspection, the <Link href="/guides/how-to-enlarge-a-photo" className={link}>enlarge a photo guide</Link> walks through the tradeoffs in more detail, and the <Link href="/guides/how-to-sharpen-blurry-photos" className={link}>sharpening guide</Link> explains radius and threshold when edges look too harsh.
        </p>

        <RelatedGuides current={PATH} />
      </article>
    </>
  );
}
