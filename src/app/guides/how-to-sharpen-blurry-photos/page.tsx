import Link from "next/link";
import { RelatedGuides } from "@/components/guides/related-guides";
import { ArticleSchema, BreadcrumbSchema } from "@/components/schema-scripts";
import { TableOfContents } from "@/components/guides/table-of-contents";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";

const PATH = "/guides/how-to-sharpen-blurry-photos";
const TITLE = "How to Sharpen Blurry Photos and Deblur Images";
const DESCRIPTION = "Step-by-step guide to fixing soft-focus photos, camera shake, and blurry text scans using precision unsharp masking and noise threshold control.";
const link = "text-[var(--accent)] hover:underline";
const heading = "text-xl font-extrabold text-[#e6edf5] mt-8 mb-3";

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  image: "/og/og-photo-enhancer.png",
  article: true,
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
        dateModified="2026-11-28"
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
          Published November 28, 2026 · By <Link href="/author/sevenonelabs" className={link}>SevenOneLabs</Link>
        </p>

        <p className="mb-6">
          Blur in digital photography generally stems from three distinct root causes: <strong>camera shake</strong> (slow shutter speed with hand movement), <strong>missed optical focus</strong> (lens focused in front of or behind the subject), and <strong>compression softness</strong> (aggressive JPG compression algorithms smoothing away fine lines).
        </p>
        <p className="mb-6">
          While generative AI upscalers often guess or redraw distorted faces when given blurry inputs, traditional unsharp masking uses local spatial convolution to recover true edge definition without altering subject identity.
        </p>

        <TableOfContents
          items={[
            { id: "types-of-blur", label: "Identifying the Type of Blur", level: 2 },
            { id: "how-unsharp-mask-works", label: "How Unsharp Masking Works", level: 2 },
            { id: "parameters", label: "Mastering Amount, Radius, and Threshold", level: 2 },
            { id: "step-by-step", label: "How to Sharpen an Image Online Free", level: 2 },
            { id: "limits", label: "When a Photo Cannot Be Saved", level: 2 },
          ]}
        />

        <h2 id="types-of-blur" className={heading}>
          Identifying the Type of Blur
        </h2>
        <ul className="list-disc pl-5 space-y-2 mt-3 mb-5">
          <li><strong>Soft Focus / Missed Focus:</strong> The image lacks crisp edges uniformly across the subject, but there is no directional ghosting. This is the easiest type of blur to fix with unsharp masking.</li>
          <li><strong>Camera Shake / Motion Blur:</strong> You will notice slight directional double-edges (e.g., light streaks tilting left or right). Using a wider kernel radius (2–3px) helps collapse these dual edges.</li>
          <li><strong>Compression Artifact Blur:</strong> Common in photos downloaded from WhatsApp or web previews. Edge sharpening followed by <Link href="/photo-enhancer" className={link}>photo dynamic range enhancement</Link> restores clean clarity.</li>
        </ul>

        <h2 id="how-unsharp-mask-works" className={heading}>
          How Unsharp Masking Works
        </h2>
        <p>
          The term “unsharp mask” dates back to darkroom film photography. A blurred (unsharp) photographic negative of the original image is created and subtracted from the sharp positive. The resulting high-frequency difference map highlights only the high-contrast transitions—the edges.
        </p>
        <p className="mt-3">
          When this edge map is amplified and blended back into the original photo, boundaries snap into crisp definition while flat areas remain smooth.
        </p>

        <h2 id="parameters" className={heading}>
          Mastering Amount, Radius, and Threshold
        </h2>
        <div className="space-y-4 my-4">
          <div className="bg-[rgba(255,255,255,0.02)] border border-white/10 rounded-xl p-4">
            <h3 className="text-base font-bold text-[#e6edf5] mb-1">Amount (60% to 250%)</h3>
            <p className="text-sm text-[#8d9aaa] m-0">
              Determines how much contrast is injected along detected borders. For portraits, 70%–110% maintains natural skin texture. For scanned text or line drawings, 150%–200% makes letters pop against paper.
            </p>
          </div>

          <div className="bg-[rgba(255,255,255,0.02)] border border-white/10 rounded-xl p-4">
            <h3 className="text-base font-bold text-[#e6edf5] mb-1">Radius (1px to 5px)</h3>
            <p className="text-sm text-[#8d9aaa] m-0">
              The width of the edge border that receives contrast. High-resolution photos require smaller radius settings (1–2px) to prevent thick halos. Soft scans or camera shake benefit from a 2–3px radius.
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
            Open the <Link href="/sharpen-image" className={link}>SquarePic Image Sharpen & Deblur Tool</Link>.
          </li>
          <li>
            Drag and drop your soft photo. It runs 100% locally in your web browser.
          </li>
          <li>
            Select a preset matching your image type:
            <ul className="list-disc pl-5 mt-1 space-y-1 text-sm">
              <li><strong>Fix Camera Blur:</strong> Radius 2px, Amount 130%, Threshold 4.</li>
              <li><strong>Sharpen Scans:</strong> Radius 1px, Amount 95%, Threshold 3.</li>
              <li><strong>Text & Line Art:</strong> Radius 1px, Amount 180%, Threshold 1.</li>
            </ul>
          </li>
          <li>
            Toggle <strong>100% Zoom</strong> to inspect micro-details at 1:1 pixel scale.
          </li>
          <li>
            Drag the comparison divider to verify edges without haloing, then download in lossless PNG, WebP, or high-res JPG.
          </li>
        </ol>

        <h2 id="limits" className={heading}>
          When a Photo Cannot Be Saved
        </h2>
        <p>
          If camera shake caused a light source to smear across 50 pixels, no algorithmic filter can determine what the original scene looked like without inventing artificial data. If unsharp masking produces harsh white halos or black fringes without recovering detail, the blur exceeds optical recovery limits.
        </p>

        <RelatedGuides current={PATH} />
      </article>
    </>
  );
}
