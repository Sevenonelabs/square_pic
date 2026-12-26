import { OutputExample } from "@/components/guides/output-example";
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
const heading = "text-xl font-extrabold text-[var(--text-primary)] mt-8 mb-3";

const SHARPEN_FILES = [
  { src: "/examples/guides/sharpen-soft.png", label: "Soft focus source", width: 900, height: 600, size: "516.9 KiB", alt: "Ornate white clock tower against blue sky with soft focus blur" },
  { src: "/examples/guides/sharpen-balanced.png", label: "Camera Blur preset", width: 900, height: 600, size: "899.7 KiB", alt: "Clock tower sharpened with SquarePic Camera Blur preset (130%, radius 2 px, threshold 4)" },
  { src: "/examples/guides/sharpen-strong.png", label: "Over-sharpened (halos)", width: 900, height: 600, size: "1109.7 KiB", alt: "Clock tower over-sharpened at 250%, radius 4 px, threshold 0 showing bright edge halos against the sky" },
];

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  image: "/og/og-photo-enhancer.png",
  article: true,
  modifiedTime: "2026-12-26",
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
            { id: "fix-source", label: "What to do when sharpening is not enough", level: 2 },
            { id: "output-choices", label: "Choosing an export format after sharpening", level: 2 },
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
          <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-xl p-4">
            <h3 className="text-base font-bold text-[var(--text-primary)] mb-1">Amount (0% to 250%)</h3>
            <p className="text-sm text-[var(--text-tertiary)] m-0">
              Determines how much contrast is injected along detected borders. For portraits, 70%–110% maintains natural skin texture. For scanned text or line drawings, 150%–200% makes letters pop against paper.
            </p>
          </div>

          <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-xl p-4">
            <h3 className="text-base font-bold text-[var(--text-primary)] mb-1">Radius (1px to 5px)</h3>
            <p className="text-sm text-[var(--text-tertiary)] m-0">
              Radius sets the width of the contrast band. Try 1 px on fine lettering. If 2 px creates a bright outline around dark strokes, reduce it again.
            </p>
          </div>

          <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-xl p-4">
            <h3 className="text-base font-bold text-[var(--text-primary)] mb-1">Threshold (0 to 50)</h3>
            <p className="text-sm text-[var(--text-tertiary)] m-0">
              The noise gate. Pixels whose difference is smaller than the threshold stay untouched. Setting threshold to 3 to 6 prevents grain in skies or flat walls from turning rough.
            </p>
          </div>
        </div>
        <div className="overflow-x-auto my-5">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="text-left mb-2 font-semibold text-[var(--text-primary)]">SquarePic sharpening presets compared</caption>
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th scope="col" className="py-2 pr-3">Preset</th>
                <th scope="col" className="py-2 pr-3">Amount</th>
                <th scope="col" className="py-2 pr-3">Radius</th>
                <th scope="col" className="py-2">Threshold</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Camera Blur", "130%", "2 px", "4"],
                ["Soft Scans", "95%", "1 px", "3"],
                ["Text Clarity", "180%", "1 px", "1"],
                ["Subtle Pop", "60%", "1 px", "6"],
              ].map(([name, amount, radius, threshold]) => (
                <tr key={name} className="border-b border-[var(--border-subtle)]">
                  <th scope="row" className="py-2 pr-3 font-semibold text-[var(--text-primary)]">{name}</th>
                  <td className="py-2 pr-3">{amount}</td>
                  <td className="py-2 pr-3">{radius}</td>
                  <td className="py-2">{threshold}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <OutputExample files={SHARPEN_FILES}>
          Processed with SquarePic&apos;s unsharp mask engine on a softly blurred copy of the clock tower. <strong>Camera Blur</strong> (130%, radius 2 px, threshold 4) restores crisp numerals and stonework cleanly. Pushing to 250% at radius 4 px with threshold 0 creates bright halo rims against the blue sky and boosts noise.{" "}
          <Link href="/sharpen-image" className={link}>Try these settings in the Image Sharpener</Link>.
          <span className="mt-2 block text-xs text-[var(--text-tertiary)]">
            Source photo: <a href="https://commons.wikimedia.org/wiki/File:Basilica_of_Our_Lady_of_the_Angels,_Cartago_03.jpg" className="underline hover:text-[var(--accent)]">Basilica of Our Lady of the Angels, Cartago</a> by Bernard Gagnon (CC0).
          </span>
        </OutputExample>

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
              <li><strong>Camera Blur:</strong> Radius 2 px, Amount 130%, Threshold 4.</li>
              <li><strong>Soft Scans:</strong> Radius 1 px, Amount 95%, Threshold 3.</li>
              <li><strong>Text Clarity:</strong> Radius 1 px, Amount 180%, Threshold 1.</li>
              <li><strong>Subtle Pop:</strong> Radius 1 px, Amount 60%, Threshold 6.</li>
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

        <h2 id="fix-source" className={heading}>
          What to do when sharpening is not enough
        </h2>
        <p>
          Sharpening is a contrast adjustment at existing edges. When the edge itself is gone, pushing the sliders harder only turns nearby noise and compression blocks into visible artifacts. Try to identify the cause before spending time tuning. A photo taken with a slow shutter speed often shows a consistent direction of ghosting; a better frame from the same burst may be sharp, while no amount of unsharp masking will remove the double outline cleanly.
        </p>
        <p className="mt-3">
          Focus blur is harder still. If the camera locked onto the background, fine texture in the foreground cannot be reconstructed by a deterministic filter. In that situation, choose a smaller output size where the softness is less visible, or look for a higher-resolution original from the camera or cloud backup. A print viewed from across a room can tolerate more softness than a face on a phone screen held close.
        </p>
        <p className="mt-3">
          Low-resolution web images and chat downloads are another common source of softness. Before sharpening, check the file in the <Link href="/image-size-calculator" className={link}>image size calculator</Link> to confirm its width and height. If the image needs more pixels for a larger display or print, enlarge it first with the <Link href="/upscaler" className={link}>upscaler</Link> using a moderate factor, then apply a light sharpening pass. If it already has enough pixels and only looks dull, the <Link href="/photo-enhancer" className={link}>photo enhancer</Link> can adjust levels and color before you sharpen.
        </p>

        <h2 id="output-choices" className={heading}>
          Choosing an export format after sharpening
        </h2>
        <p>
          Export a lossless PNG when you want to keep the sharpened pixels intact for printing, layout work or another editing step. Once you save as JPEG, a fresh compression pass removes some high-frequency detail and can make halos more obvious if the quality setting is low. For photographs that will be uploaded to a website or shared by email, a high-quality JPEG or WebP is usually a good compromise, but inspect the downloaded file rather than only the on-screen preview.
        </p>
        <p className="mt-3">
          Keep the unsharpened source next to the finished file. If the export looks harsh, you can return to the original and try a gentler radius or higher threshold instead of trying to undo sharpening on the already processed image. Every subsequent save adds another generation of lossy compression. When the destination enforces a file-size cap, resize and sharpen first, then follow the <Link href="/guides/how-to-compress-image-to-target-size" className={link}>target-size compression guide</Link> for the final export.
        </p>

        <RelatedGuides current={PATH} />
      </article>
    </>
  );
}
