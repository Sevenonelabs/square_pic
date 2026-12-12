import { WorkedExample } from "@/components/guides/worked-example";
import Link from "next/link";
import { RelatedGuides } from "@/components/guides/related-guides";
import { ArticleSchema, BreadcrumbSchema } from "@/components/schema-scripts";
import { TableOfContents } from "@/components/guides/table-of-contents";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";

const PATH = "/guides/how-to-convert-image-to-300-dpi";
const TITLE = "How to Convert Image to 300 DPI for Printing";
const DESCRIPTION = "Learn how to convert any 72 DPI image to 300 DPI for physical printing. Calculate exact pixels and print dimensions without Photoshop or cloud uploads.";
const link = "text-[var(--accent)] hover:underline";
const heading = "text-xl font-extrabold text-[#e6edf5] mt-8 mb-3";

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  image: "/og/og-home.png",
  article: true,
  publishedTime: "2026-11-28", modifiedTime: "2026-12-12",
});

export default function ConvertTo300DpiGuide() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Guides", url: `${SITE_URL}/guides` },
          { name: "Convert Image to 300 DPI", url: `${SITE_URL}${PATH}` },
        ]}
      />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        url={`${SITE_URL}${PATH}`}
        imageUrl={`${SITE_URL}/og/og-home.png`}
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
          Whenever you order physical prints from a lab, print a poster, or upload designs to print-on-demand services like Printful or Shutterfly, you are almost always asked to submit your file at <strong>300 DPI</strong>.
        </p>
        <p className="mb-6">
          Yet when saving photos from smartphones or websites, their files typically report <strong>72 DPI</strong> or <strong>96 DPI</strong>. In this guide, you will learn what DPI actually means, how to calculate required pixels, and how to convert your image to 300 DPI directly in your browser.
        </p>

        <TableOfContents
          items={[
            { id: "dpi-vs-ppi", label: "DPI vs PPI: What Is the Difference?", level: 2 },
            { id: "the-math", label: "The 300 DPI Print Size Formula", level: 2 },
            { id: "how-to-convert", label: "How to Convert Images to 300 DPI Free", level: 2 },
            { id: "what-if-too-small", label: "What if My Image Doesn't Have Enough Pixels?", level: 2 },
          ]}
        />

        <h2 id="dpi-vs-ppi" className={heading}>DPI vs PPI: What Is the Difference?</h2>
        <p className="mb-4">
          <strong>PPI (Pixels Per Inch)</strong> refers to digital display density—how many digital pixels fit into one inch of your computer or phone screen.
        </p>
        <p className="mb-4">
          <strong>DPI (Dots Per Inch)</strong> refers to physical printing density—how many microscopic droplets of ink a printing press or inkjet puts onto one inch of physical paper.
        </p>
        <p className="mb-4">
          Commercial photo labs standardize on <strong>300 DPI</strong> because at 300 dots per inch, human eyesight at standard viewing distance cannot distinguish individual dots of ink, creating seamless photographic tones.
        </p>

        <h2 id="the-math" className={heading}>The 300 DPI Print Size Formula</h2>
        <p className="mb-4">
          To find out how large your image can be printed at 300 DPI without pixelation, use this formula:
        </p>
        <div className="p-4 rounded-xl border border-white/10 bg-white/5 font-mono text-sm text-[#e6edf5] mb-6">
          Print Width (Inches) = Width in Pixels ÷ 300<br />
          Print Height (Inches) = Height in Pixels ÷ 300
        </div>
        <p className="mb-4">
          For example:
        </p>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li><strong>4 × 6 inch photo:</strong> Requires 1200 × 1800 pixels.</li>
          <li><strong>8 × 10 inch photo:</strong> Requires 2400 × 3000 pixels.</li>
          <li><strong>16 × 20 inch poster:</strong> Requires 4800 × 6000 pixels.</li>
        </ul>

        <h2 id="how-to-convert" className={heading}>How to Convert Images to 300 DPI Free</h2>
        <p className="mb-4">
          You do not need expensive software like Adobe Photoshop to change an image&apos;s DPI metadata:
        </p>
        <ol className="list-decimal pl-5 space-y-2 mb-6">
          <li>
            Open the free <Link href="/dpi-converter" className={link}>SquarePic 300 DPI Converter</Link>.
          </li>
          <li>Upload your photo (JPG, PNG, or WebP).</li>
          <li>Keep <strong>300 DPI</strong> selected.</li>
          <li>SquarePic writes the real physical DPI metadata into the file (standard <code>pHYs</code> chunk for PNG and <code>JFIF APP0</code> for JPEG).</li>
          <li>Click <strong>Download 300 DPI Print Image</strong> to save your print-ready file.</li>
        </ol>

        <h2 id="what-if-too-small" className={heading}>What if My Image Doesn&apos;t Have Enough Pixels?</h2>
        <p className="mb-6">
          If your original photo is only 1920 × 1080 pixels, printing it at 8 × 10 inches gives an effective resolution of only 192 DPI, which may look soft.
          Before converting the DPI, use our free <Link href="/upscaler" className={link}>4K Image Upscaler</Link> to enlarge your photo to 2x or 4x resolution using optical bicubic sampling.
        </p>

        <WorkedExample tool="dpi-converter" tutorial />
        <RelatedGuides current={PATH} />
      </article>
    </>
  );
}
