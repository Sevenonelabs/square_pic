import Link from "next/link";
import { OutputExample } from "@/components/guides/output-example";
import { RelatedGuides } from "@/components/guides/related-guides";
import { ArticleSchema, BreadcrumbSchema } from "@/components/schema-scripts";
import { TableOfContents } from "@/components/guides/table-of-contents";
import { ShareButtons } from "@/components/guides/share-buttons";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";

const PATH = "/guides/how-to-compress-image-to-target-size";
const TITLE = "How to Compress an Image to a Target File Size";
const DESCRIPTION = "Compress a JPG, PNG or WebP image to an exact KB or MB target. Compare quality and target-size modes, pick JPEG or WebP, and check the result.";
const link = "text-[var(--accent)] hover:underline";
const heading = "text-xl font-extrabold text-[var(--text-primary)] mt-8 mb-3";

const COMPRESSION_EXAMPLE_FILES = [
  { src: "/examples/compression-photo-source.jpg", label: "Source JPEG", width: 900, height: 1350, size: "202.4 KB", alt: "Original portrait of a woman in a white shirt against a light gray background" },
  { src: "/examples/compression-photo-100kb.webp", label: "Exported WebP", width: 900, height: 1350, size: "99.4 KB", alt: "The same portrait after WebP compression to under 100 KB" },
];

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  image: "/og/og-compressor.png",
  article: true,
  publishedTime: "2026-12-24",
  modifiedTime: "2026-12-26",
});

export default function CompressToTargetSizeGuide() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Guides", url: `${SITE_URL}/guides` },
          { name: "Compress image to target size", url: `${SITE_URL}${PATH}` },
        ]}
      />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        url={`${SITE_URL}${PATH}`}
        imageUrl={`${SITE_URL}/og/og-compressor.png`}
        datePublished="2026-12-24"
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
          Published December 24, 2026 · Updated December 26, 2026 · By <Link href="/author/sevenonelabs" className={link}>SevenOneLabs</Link>
        </p>

        <p className="mb-6">
          A form says your photo must be under 200 KB. A marketplace rejects a product image for exceeding its upload limit. An email client refuses to send a message because the attachment is too large. In each case, making the picture a little smaller is usually easier than changing the destination. The challenge is reaching the limit without turning faces, text or product edges into mush.
        </p>
        <p className="mb-6">
          This guide explains how image compression decides what to discard, when to use a quality slider instead of a fixed target, how JPEG and WebP differ, and how to compress an image to a KB or MB goal in your browser with the free <Link href="/compressor" className={link}>SquarePic Image Compressor</Link>.
        </p>

        <TableOfContents
          items={[
            { id: "size-vs-quality", label: "Why a smaller file can still look sharp", level: 2 },
            { id: "quality-vs-target", label: "Quality slider vs target-size mode", level: 2 },
            { id: "choose-format", label: "JPEG or WebP? Choose the right output", level: 2 },
            { id: "workflow", label: "Step-by-step: compress an image to a target size", level: 2 },
            { id: "worked-example", label: "A worked example: 900 x 1350 to under 100 KB", level: 2 },
            { id: "common-limits", label: "Common upload limits and how to plan for them", level: 2 },
            { id: "mistakes", label: "Common compression mistakes to avoid", level: 2 },
            { id: "faq", label: "Common questions", level: 2 },
          ]}
        />

        <h2 id="size-vs-quality" className={heading}>Why a smaller file can still look sharp</h2>
        <p>
          File size is not the same thing as resolution. Resolution describes how many pixels an image contains. File size describes how many bytes it takes to store those pixels. A 4000 x 3000 photo saved with heavy JPEG compression can be smaller than a 1080 x 1080 PNG with flat colors, even though the photo has eight times as many pixels.
        </p>
        <p className="mt-3">
          Lossy compression works by removing information that human vision is less sensitive to: tiny variations in color, fine grain in smooth areas and high-frequency detail that is already hard to see. At moderate settings the picture still looks detailed on a phone or laptop screen. Push the setting too far and smooth skin starts to look blotchy, text develops halos and gradients break into visible steps.
        </p>
        <p className="mt-3">
          That is why the useful question is not &ldquo;how small can this get?&rdquo; but &ldquo;what is the smallest file that still looks right at the size people will view it?&rdquo; If a portrait is displayed as a 400-pixel thumbnail, some detail that matters in a print is wasted in the upload. If the destination opens the image full screen, keep more quality.
        </p>

        <h2 id="quality-vs-target" className={heading}>Quality slider vs target-size mode</h2>
        <p>
          SquarePic offers two ways to reduce a file, and they solve different problems.
        </p>
        <ul className="list-disc pl-5 space-y-2 mt-3 mb-4">
          <li><strong>Quality Slider:</strong> You pick a value from 5% to 95%. Higher values keep more detail and produce a larger file; lower values shrink the file more aggressively. This mode is best when you want to compare several versions visually and choose the point where quality still looks acceptable.</li>
          <li><strong>Target Size:</strong> You enter a limit in KB or MB and choose JPEG or WebP output. The compressor searches for the highest quality setting that fits the goal. If quality alone is not enough to reach the target, it reduces the pixel dimensions as well. If the goal cannot be reached, the tool reports an error rather than pretending it succeeded.</li>
        </ul>
        <p className="mb-4">
          Use Target Size when a website, application or client has a hard limit. Use the Quality Slider when there is no fixed number and you simply want a sensible balance between sharpness and download speed. For example, a portfolio photo might look fine at 75% quality, while a scanned document with small type may need a higher setting and a larger file.
        </p>
        <div className="overflow-x-auto my-4">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="text-left mb-2 font-semibold text-[var(--text-primary)]">SquarePic compressor modes compared</caption>
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th scope="col" className="py-2 pr-3">Mode</th>
                <th scope="col" className="py-2 pr-3">What you set</th>
                <th scope="col" className="py-2 pr-3">Resizes pixels?</th>
                <th scope="col" className="py-2">Best for</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[var(--border-subtle)]">
                <th scope="row" className="py-2.5 pr-3 font-semibold text-[var(--text-primary)]">Quality Slider</th>
                <td className="py-2.5 pr-3">5% to 95% quality</td>
                <td className="py-2.5 pr-3">No</td>
                <td className="py-2.5">Manual visual tuning for web photos</td>
              </tr>
              <tr>
                <th scope="row" className="py-2.5 pr-3 font-semibold text-[var(--text-primary)]">Target Size</th>
                <td className="py-2.5 pr-3">Exact KB or MB cap</td>
                <td className="py-2.5 pr-3">Only if 5% quality exceeds cap (0.8× steps)</td>
                <td className="py-2.5">Strict portal, form, and email limits</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 id="choose-format" className={heading}>JPEG or WebP? Choose the right output</h2>
        <p>
          SquarePic accepts PNG, JPG and WebP inputs up to 30 MB per file and exports JPEG or WebP. Both are lossy formats, but they behave differently.
        </p>
        <ul className="list-disc pl-5 space-y-2 mt-3 mb-4">
          <li><strong>JPEG</strong> is the safest choice when a form, printer or older application specifically asks for a JPG. It handles photographs well and is understood almost everywhere. It does not keep transparency; transparent areas are flattened. Text and sharp logo edges can show faint fringing at low quality settings.</li>
          <li><strong>WebP</strong> usually produces a smaller file than JPEG at a similar visual quality, which is helpful for web pages and strict size limits. It can also preserve transparency, making it suitable for graphics with clear backgrounds. Check that the destination accepts WebP before choosing it; some upload forms still reject the format.</li>
        </ul>
        <p>
          PNG input does not mean lossless output here: the compressor converts the pixels into a lossy JPEG or WebP file. If you need a lossless PNG, keep the original before compressing. If you need transparency, export WebP and confirm that the recipient supports it. For a broader comparison, read{" "}
          <Link href="/guides/png-vs-jpg-vs-webp-vs-svg" className={link}>PNG vs JPG vs WebP vs SVG</Link>.
        </p>

        <h2 id="workflow" className={heading}>Step-by-step: compress an image to a target size</h2>
        <ol className="list-decimal pl-5 space-y-2 mt-3 mb-4">
          <li>Open the <Link href="/compressor" className={link}>Image Compressor</Link>. Processing runs in your browser, so the image is not uploaded to a server.</li>
          <li>Select one or more PNG, JPG or WebP files. Each file can be up to 30 MB. Batch mode is convenient when several images share the same limit.</li>
          <li>Choose <strong>Target Size</strong> if you have a hard limit, or stay on <strong>Quality Slider</strong> if you want manual control.</li>
          <li>Enter the limit and unit (KB or MB) when using Target Size, then select JPEG or WebP as the output format.</li>
          <li>Run the compression and read the result size for each file. Make sure it is below the limit you entered.</li>
          <li>Download individual images or use <strong>Download ZIP</strong> for a batch.</li>
          <li>Open the downloaded file at its final display size. Check faces, small text, product edges and smooth backgrounds before uploading.</li>
        </ol>

        <h2 id="worked-example" className={heading}>A worked example: 900 x 1350 to under 100 KB</h2>
        <p>
          The <Link href="/compressor#example" className={link}>compressor page&apos;s comparison example</Link> starts with a 900 x 1350 portrait stored as a 202.4 KB JPEG. Setting Target Size to 100 KB with WebP output produced a 99.4 KB WebP file while keeping the same 900 x 1350 pixel dimensions. The image stayed below the limit without resizing because WebP found enough compression headroom at the kept dimensions.
        </p>
        <OutputExample files={COMPRESSION_EXAMPLE_FILES}>
          Target Size set to <strong>100 KB</strong> with <strong>WebP</strong> output reduced this JPEG by more than half while preserving its full 900 × 1350 px resolution. Download both files to inspect hair, shirt fabric, and background gradients at 100% zoom.
          <span className="mt-2 block">Photo by <a href="https://unsplash.com/photos/IF9TK5Uy-KI" className="underline hover:text-[var(--accent)]">Jake Nackos on Unsplash</a>.</span>
        </OutputExample>
        <p className="mt-3">
          That result is specific to the sample and your browser encoder. A noisy photo with leaves, fabric or grass may need a lower quality setting or reduced dimensions to meet the same 100 KB goal. A clean illustration may reach it easily. Always compare the downloaded file rather than relying on the preview thumbnail.
        </p>

        <h2 id="common-limits" className={heading}>Common upload limits and how to plan for them</h2>
        <p>
          Different destinations publish different rules, and the numbers change. Treat these as planning reminders and check the actual form or help page before you prepare a file:
        </p>
        <ul className="list-disc pl-5 space-y-2 mt-3 mb-4">
          <li><strong>Profile pictures and account forms:</strong> often ask for a square image under a small cap such as 100 KB, 200 KB or 1 MB. Crop to a square first with the <Link href="/cropper" className={link}>cropper</Link> or the <Link href="/" className={link}>square image maker</Link>, then compress.</li>
          <li><strong>Social platforms:</strong> upload limits are usually generous for a single photo, but smaller exports load faster and may avoid extra recompression. Match the platform&apos;s recommended dimensions using the <Link href="/guides/social-media-image-sizes-2027" className={link}>social media image sizes guide</Link>.</li>
          <li><strong>Email attachments:</strong> many mail servers reject messages above roughly 20 to 25 MB once encoding overhead is included. Compress several photos separately or use smaller dimensions instead of sending one huge batch.</li>
          <li><strong>Web pages:</strong> a lower target such as 100 KB to 300 KB for hero and product images improves loading on slower connections. Compare JPEG and WebP on ten photos in the <Link href="/converter#benchmark" className={link}>format benchmark</Link> to see how the formats behave.</li>
          <li><strong>Print or print-on-demand:</strong> do not compress away the pixels needed for the physical size. Check the required dimensions first with the <Link href="/guides/how-to-convert-image-to-300-dpi" className={link}>300 DPI guide</Link> and keep a high-quality master.</li>
        </ul>

        <h2 id="mistakes" className={heading}>Common compression mistakes to avoid</h2>
        <ul className="list-disc pl-5 space-y-2 mt-3 mb-4">
          <li><strong>Repeatedly recompressing the same export:</strong> each lossy save discards more information. Keep the original and compress once from it for each destination.</li>
          <li><strong>Starting from a screenshot or chat download:</strong> messaging apps often shrink and recompress photos before you receive them. Use the camera original or the highest-quality copy available.</li>
          <li><strong>Lowering quality when the image needs fewer pixels:</strong> if a 6000-pixel photo only needs to be 1080 pixels wide, resize it first with the <Link href="/upscaler" className={link}>image resizer or upscaler</Link> tools, then compress. That usually looks cleaner than forcing extreme compression at full resolution.</li>
          <li><strong>Ignoring the destination format:</strong> a 90 KB WebP is useless if the upload form only accepts JPG. Switch output to JPEG and recheck the size.</li>
          <li><strong>Trusting the on-page preview alone:</strong> open the download on your phone or at 100% zoom. Artifacts that disappear in a small preview become obvious when the image is viewed larger.</li>
        </ul>

        <h2 id="faq" className={heading}>Common questions</h2>
        <p className="font-bold text-[var(--text-primary)] mt-4 mb-1">Can I compress several images to the same target size?</p>
        <p>
          Yes. Add multiple files to the <Link href="/compressor" className={link}>compressor</Link>, set one target and format, then run the batch. Each image is compressed individually so one large photo does not use up another photo&apos;s budget. Download them as a ZIP when finished.
        </p>
        <p className="font-bold text-[var(--text-primary)] mt-4 mb-1">Why did the tool reduce the image dimensions?</p>
        <p>
          In Target Size mode, quality is tried first. If even a low quality setting cannot meet the limit, the compressor reduces pixel dimensions so the file can fit. This is useful for strict caps, but check the output dimensions to make sure the image is still large enough for its intended use.
        </p>
        <p className="font-bold text-[var(--text-primary)] mt-4 mb-1">Does compressing remove EXIF location data?</p>
        <p>
          The export is redrawn through a canvas and encoded again, so it does not keep the original file&apos;s metadata block. If location privacy matters, removing metadata is helpful, but check the downloaded file with your own tools if a specific workflow depends on embedded copyright or camera fields.
        </p>
        <p className="font-bold text-[var(--text-primary)] mt-4 mb-1">Will compression make a blurry photo sharp?</p>
        <p>
          No. Compression only reduces file size; it cannot create detail. If the source is soft because it was enlarged or missed focus, read <Link href="/guides/how-to-sharpen-blurry-photos" className={link}>how to sharpen photos without halos</Link> and check whether a better source is available.
        </p>

        <ShareButtons path={PATH} title={TITLE} />
        <RelatedGuides current={PATH} />
      </article>
    </>
  );
}
