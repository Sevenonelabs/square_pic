import Link from "next/link";
import { OutputExample } from "@/components/guides/output-example";
import { RelatedGuides } from "@/components/guides/related-guides";
import { ArticleSchema, BreadcrumbSchema, FAQPageSchema } from "@/components/schema-scripts";
import { TableOfContents } from "@/components/guides/table-of-contents";
import { ShareButtons } from "@/components/guides/share-buttons";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";

const PATH = "/guides/image-resolution-vs-dpi-vs-ppi";
const TITLE = "Resolution vs DPI vs PPI: Print & Web Guide";
const DESCRIPTION =
  "Understand pixel resolution, DPI, and PPI without guesswork. Learn why 72 DPI does not matter on screens and how many pixels 300 DPI prints need.";
const PUBLISHED = "2026-12-26";
const link = "text-[var(--accent)] hover:underline";
const heading = "text-xl font-extrabold text-[var(--text-primary)] mt-8 mb-3";

const DPI_COMPARISON_FILES = [
  { src: "/examples/guides/brick-72dpi.png", label: "72 DPI PNG (pHYs: 2,835)", width: 512, height: 512, size: "104.2 KiB", alt: "Grayscale brick wall texture tagged at 72 DPI" },
  { src: "/examples/guides/brick-300dpi.png", label: "300 DPI PNG (pHYs: 11,811)", width: 512, height: 512, size: "104.2 KiB", alt: "Identical grayscale brick wall texture tagged at 300 DPI" },
];

const FAQ_ITEMS = [
  {
    question: "Does changing 72 DPI to 300 DPI make a photo sharper?",
    answer:
      "No. Changing only the DPI metadata tag leaves the pixel grid untouched. It tells print software to print the same pixels at a smaller physical size, which increases density per inch without adding captured detail.",
  },
  {
    question: "What DPI should I use for web images?",
    answer:
      "On screens, DPI and PPI metadata are ignored. Browsers render pixel dimensions directly, so a 1200 × 800 image at 72 DPI looks identical on a website to a 1200 × 800 image at 300 DPI.",
  },
  {
    question: "What is the minimum effective PPI for a sharp print?",
    answer:
      "Photo labs generally ask for 300 PPI for hand-held prints like 4 × 6 or 8 × 10 inches. Larger posters viewed from across a room often look good at 150 to 200 PPI.",
  },
  {
    question: "Why do people say DPI when they mean PPI?",
    answer:
      "In everyday print workflows, both terms are used to describe how many image pixels fit inside one inch of paper. Technically, PPI measures digital pixels per inch and DPI measures physical ink droplets per inch.",
  },
];

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  image: "/og/og-upscaler.png",
  article: true,
  publishedTime: PUBLISHED,
  modifiedTime: PUBLISHED,
});

export default function ResolutionDpiPpiGuide() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Guides", url: `${SITE_URL}/guides` },
          { name: "Resolution vs DPI vs PPI", url: `${SITE_URL}${PATH}` },
        ]}
      />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        url={`${SITE_URL}${PATH}`}
        imageUrl={`${SITE_URL}/og/og-upscaler.png`}
        datePublished={PUBLISHED}
        dateModified={PUBLISHED}
        authorName="SevenOneLabs"
        authorUrl={`${SITE_URL}/author/sevenonelabs`}
      />
      <FAQPageSchema questions={FAQ_ITEMS} />
      <article className="max-w-[680px] w-full mx-auto px-4 py-8 text-base text-[var(--text-tertiary)] leading-relaxed">
        <Link href="/guides" className={`inline-flex min-h-11 items-center ${link}`}>
          &larr; All guides
        </Link>
        <h1 className="text-[1.8rem] font-extrabold text-[var(--text-primary)] tracking-tight mt-4 mb-3">
          {TITLE}
        </h1>
        <p className="mb-6">
          Published December 26, 2026 · Updated December 26, 2026 · By{" "}
          <Link href="/author/sevenonelabs" className={link}>
            SevenOneLabs
          </Link>
        </p>

        <p className="mb-4">
          <strong>Resolution</strong> is the total pixel grid of an image (for example, <code>2400 × 3000 px</code>). <strong>PPI</strong> (pixels per inch) sets how densely those pixels map onto a physical inch. <strong>DPI</strong> (dots per inch) describes how many ink droplets a printer puts on paper.
        </p>
        <p className="mb-6">
          Most confusion comes from treating DPI as a quality switch for web images. On a screen, only pixel dimensions matter. For paper prints, pixel count divided by inches determines whether the print looks crisp or blocky.
        </p>

        <TableOfContents
          items={[
            { id: "definitions", label: "Resolution, PPI, and DPI compared", level: 2 },
            { id: "72-dpi-myth", label: "The 72 DPI web myth", level: 2 },
            { id: "viewing-distance", label: "Recommended PPI by print distance", level: 2 },
            { id: "worked-examples", label: "Worked examples for real photos", level: 2 },
            { id: "tools", label: "Which tool to use next", level: 2 },
            { id: "faq", label: "Frequently asked questions", level: 2 },
          ]}
        />

        <h2 id="definitions" className={heading}>
          Resolution, PPI, and DPI compared
        </h2>
        <div className="overflow-x-auto my-4">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="text-left mb-2 font-semibold text-[var(--text-primary)]">
              What each measurement controls
            </caption>
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th scope="col" className="py-2 pr-3">Term</th>
                <th scope="col" className="py-2 pr-3">Unit</th>
                <th scope="col" className="py-2 pr-3">Matters on web?</th>
                <th scope="col" className="py-2">Matters in print?</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Pixel resolution", "Width × Height px", "Yes", "Yes"],
                ["PPI", "Pixels per inch", "No (except physical display specs)", "Yes (effective sharpness)"],
                ["DPI", "Ink dots per inch", "No", "Yes (printer hardware and file tag)"],
              ].map(([term, unit, web, prt]) => (
                <tr key={term} className="border-b border-[var(--border-subtle)]">
                  <th scope="row" className="py-2.5 pr-3 font-semibold text-[var(--text-primary)]">{term}</th>
                  <td className="py-2.5 pr-3">{unit}</td>
                  <td className="py-2.5 pr-3">{web}</td>
                  <td className="py-2.5">{prt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 id="72-dpi-myth" className={heading}>
          The 72 DPI web myth
        </h2>
        <p className="mb-4">
          Cameras and export dialogs often write <code>72 DPI</code> or <code>96 DPI</code> into image headers as a default placeholder. Modern phone and laptop screens pack anywhere from 110 to 460+ pixels per inch, and browsers ignore the DPI tag completely when sizing an <code>&lt;img&gt;</code> element.
        </p>
        <p className="mb-6">
          That means saving a website banner at 300 DPI does not make it sharper online, and it does not make the download larger if the pixel dimensions stayed the same. Focus on pixel width and height for screens, and save DPI tagging for print labs.
        </p>

        <OutputExample files={DPI_COMPARISON_FILES}>
          Both files contain the exact same 512 × 512 pixel grid and identical 104.2 KiB (106,655 byte) size. Updating only the PNG <code>pHYs</code> density header from 2,835 px/m (72 DPI) to 11,811 px/m (300 DPI) changes the physical print size from 7.11 × 7.11 in to 1.71 × 1.71 in without altering a single screen pixel.
          <span className="mt-2 block">Texture by CC0Textures (CC0) · <Link href="/converter#sources" className={link}>Test sources</Link></span>
        </OutputExample>

        <h2 id="viewing-distance" className={heading}>
          Recommended PPI by print distance
        </h2>
        <p className="mb-3">
          Closer viewing distances demand higher pixel density because your eye can spot individual edges more easily:
        </p>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li><strong>Hand-held prints (4 × 6, 8 × 10, books, business cards):</strong> Target 300 PPI.</li>
          <li><strong>Framed wall art (11 × 14 to 16 × 20):</strong> 240 to 300 PPI looks sharp at arm&apos;s length.</li>
          <li><strong>Large posters (20 × 30, 24 × 36):</strong> 150 to 200 PPI is often enough when viewed from several feet away.</li>
          <li><strong>Banners and billboards:</strong> Can drop well below 100 PPI because viewers stand far away.</li>
        </ul>

        <h2 id="worked-examples" className={heading}>
          Worked examples for real photos
        </h2>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li>
            <strong>1200 × 1800 px image:</strong> Prints cleanly at 4 × 6 in (300 PPI). Stretched to 8 × 12 in, density drops to 150 PPI.
          </li>
          <li>
            <strong>2400 × 3000 px image:</strong> Prints cleanly at 8 × 10 in (300 PPI). At 16 × 20 in, density is 150 PPI.
          </li>
          <li>
            <strong>1920 × 1080 px screenshot:</strong> Fits a Full HD display at 1:1. On an 8 × 4.5 in print, effective density is 240 PPI.
          </li>
        </ul>

        <h2 id="tools" className={heading}>
          Which tool to use next
        </h2>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li>
            Check physical print dimensions from pixel counts in the{" "}
            <Link href="/image-size-calculator" className={link}>
              Image Size Calculator
            </Link>
            .
          </li>
          <li>
            Embed real 300 DPI metadata (PNG <code>pHYs</code> or JPEG <code>JFIF APP0</code>) or resample to exact inches/cm with the{" "}
            <Link href="/dpi-converter" className={link}>
              300 DPI Converter
            </Link>
            .
          </li>
          <li>
            Enlarge a small original 2×, 3×, or 4× before printing with the{" "}
            <Link href="/upscaler" className={link}>
              4K Image Upscaler
            </Link>
            .
          </li>
        </ul>

        <h2 id="faq" className={heading}>
          Frequently asked questions
        </h2>
        <div className="space-y-4">
          {FAQ_ITEMS.map((item) => (
            <div key={item.question}>
              <h3 className="font-bold text-[var(--text-primary)] mb-1">{item.question}</h3>
              <p className="m-0">{item.answer}</p>
            </div>
          ))}
        </div>

        <ShareButtons path={PATH} title={TITLE} />
        <RelatedGuides current={PATH} />
      </article>
    </>
  );
}
