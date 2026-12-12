import { WorkedExample } from "@/components/guides/worked-example";
import Link from "next/link";
import { RelatedGuides } from "@/components/guides/related-guides";
import { ArticleSchema, BreadcrumbSchema } from "@/components/schema-scripts";
import { TableOfContents } from "@/components/guides/table-of-contents";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";

const PATH = "/guides/how-to-sharpen-blurry-photos";
const TITLE = "How to Sharpen Photos and Scans Without Halos";
const DESCRIPTION = "Learn how to sharpen photos and scanned text with unsharp masking. Compare presets, check for halos and spot motion blur that sharpening cannot fix.";
const link = "text-[var(--accent)] hover:underline";
const heading = "text-xl font-extrabold text-[#e6edf5] mt-8 mb-3";

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  image: "/og/og-photo-enhancer.png",
  article: true,
  modifiedTime: "2026-12-12",
  publishedTime: "2026-11-28",
});

export default function SharpenPhotoGuide() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Guides", url: `${SITE_URL}/guides` },
          { name: "Sharpen blurry photos", url: `${SITE_URL}${PATH}` },
        ]}
      />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        url={`${SITE_URL}${PATH}`}
        imageUrl={`${SITE_URL}/og/og-photo-enhancer.png`}
        datePublished="2026-11-28"
        dateModified="2026-12-12"
        authorName="SevenOneLabs"
        authorUrl={`${SITE_URL}/author/sevenonelabs`}
      />
      <article className="max-w-[680px] w-full mx-auto px-4 py-8 text-base text-[#8d9aaa] leading-relaxed">
        <Link href="/guides" className={`inline-flex min-h-11 items-center ${link}`}>
          &larr; All guides
        </Link>
        <h1 className="text-[1.8rem] font-extrabold text-[#e6edf5] tracking-tight mt-4 mb-3">
          {TITLE}
        </h1>
        <p className="mb-6">
          Published November 28, 2026 · Updated December 12, 2026 · By <Link href="/author/sevenonelabs" className={link}>SevenOneLabs</Link>
        </p>

        <p className="mb-6">
          Blur in digital photography generally stems from three distinct root causes: <strong>camera shake</strong> (slow shutter speed with hand movement), <strong>missed optical focus</strong> (lens focused in front of or behind the subject), and <strong>compression softness</strong> (aggressive JPG compression algorithms smoothing away fine lines).
        </p>
        <p className="mb-6">
          Try a small test first. Choose a frame with an eyelash, a letter or a window frame next to a smooth patch. A good setting makes the edge easier to see without adding speckles to the smooth patch.
        </p>

        <TableOfContents
          items={[
            { id: "types-of-blur", label: "Identifying the Type of Blur", level: 2 },
            { id: "how-unsharp-mask-works", label: "How Unsharp Masking Works", level: 2 },
            { id: "parameters", label: "Mastering Amount, Radius, and Threshold", level: 2 },
            { id: "step-by-step", label: "How to Sharpen an Image Online Free", level: 2 },
            { id: "limits", label: "When to stop sharpening", level: 2 },
          ]}
        />

        <h2 id="types-of-blur" className={heading}>
          Identifying the Type of Blur
        </h2>
        <ul className="list-disc pl-5 space-y-2 mt-3 mb-5">
          <li><strong>Soft Focus / Missed Focus:</strong> The image lacks crisp edges uniformly across the subject, but there is no directional ghosting. Start with a low amount and compare details near the focus point.</li>
          <li><strong>Camera Shake / Motion Blur:</strong> You will notice slight directional double-edges (e.g., light streaks tilting left or right). Sharpening can make both outlines more prominent. Check another frame if you have one.</li>
          <li><strong>Compression Artifact Blur:</strong> Common in photos downloaded from WhatsApp or web previews. Sharpening can emphasize the block pattern. Try to find the original photo before editing.</li>
        </ul>

        <h2 id="how-unsharp-mask-works" className={heading}>
          How Unsharp Masking Works
        </h2>
        <p>
          The term “unsharp mask” dates back to darkroom film photography. A blurred (unsharp) photographic negative of the original image is created and subtracted from the sharp positive. The resulting high-frequency difference map highlights only the high-contrast transitions—the edges.
        </p>
        <p className="mt-3">
          The filter increases local contrast. It cannot separate overlapping strokes in an unreadable word or bring a missed subject back into focus.
        </p>

        <h2 id="parameters" className={heading}>
          Mastering Amount, Radius, and Threshold
        </h2>
        <div className="space-y-4 my-4">
          <div className="bg-[rgba(255,255,255,0.02)] border border-white/10 rounded-xl p-4">
            <h3 className="text-base font-bold text-[#e6edf5] mb-1">Amount (0% to 250%)</h3>
            <p className="text-sm text-[#8d9aaa] m-0">
              Determines how much contrast is injected along detected borders. For portraits, 70%–110% maintains natural skin texture. For scanned text or line drawings, 150%–200% makes letters pop against paper.
            </p>
          </div>

          <div className="bg-[rgba(255,255,255,0.02)] border border-white/10 rounded-xl p-4">
            <h3 className="text-base font-bold text-[#e6edf5] mb-1">Radius (1px to 5px)</h3>
            <p className="text-sm text-[#8d9aaa] m-0">
              Radius sets the width of the contrast band. Try 1 px on fine lettering. If 2 px creates a bright outline around dark strokes, reduce it again.
            </p>
          </div>

          <div className="bg-[rgba(255,255,255,0.02)] border border-white/10 rounded-xl p-4">
            <h3 className="text-base font-bold text-[#e6edf5] mb-1">Threshold (0 to 40)</h3>
            <p className="text-sm text-[#8d9aaa] m-0">
              The noise gate. Pixels whose difference is smaller than the threshold are left untouched. Setting threshold to 3–6 prevents film grain or sky sensor noise from becoming rough and gritty.
            </p>
          </div>
        </div>

        <h2 id="step-by-step" className={heading}>
          How to Sharpen an Image Online Free
        </h2>
        <ol className="list-decimal pl-5 space-y-3 mt-3 mb-5">
          <li>
            Open the <Link href="/sharpen-image" className={link}>SquarePic Image Sharpener</Link>.
          </li>
          <li>
            Drag and drop your soft photo. It runs 100% locally in your web browser.
          </li>
          <li>
            Select a preset matching your image type:
            <ul className="list-disc pl-5 mt-1 space-y-1 text-sm">
              <li><strong>Soft Focus:</strong> Radius 2px, Amount 130%, Threshold 4.</li>
              <li><strong>Sharpen Scans:</strong> Radius 1px, Amount 95%, Threshold 3.</li>
              <li><strong>Text & Line Art:</strong> Radius 1px, Amount 180%, Threshold 1.</li>
            </ul>
          </li>
          <li>
            Toggle <strong>100% Zoom</strong> to inspect micro-details at 1:1 pixel scale.
          </li>
          <li>
            Drag the comparison divider to verify edges without haloing, then download in PNG, WebP or JPEG.
          </li>
        </ol>

        <h2 id="limits" className={heading}>
          When to stop sharpening
        </h2>
        <p>
          Compare the counters inside a small e or a on a scan at 100% zoom. If the opening fills with dark pixels, reduce Amount. If it was already closed in the original, use a higher resolution scan. On a portrait, stop if you see pale outlines along the jaw or eyelashes.
        </p>

        <WorkedExample tool="sharpen-image" tutorial />
        <RelatedGuides current={PATH} />
      </article>
    </>
  );
}
