import Image from "next/image";
import Link from "next/link";
import { OutputExample } from "@/components/guides/output-example";
import { RelatedGuides } from "@/components/guides/related-guides";
import { ArticleSchema, BreadcrumbSchema, FAQPageSchema } from "@/components/schema-scripts";
import { TableOfContents } from "@/components/guides/table-of-contents";
import { ShareButtons } from "@/components/guides/share-buttons";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";

const PATH = "/guides/how-to-create-a-favicon-ico";
const TITLE = "How to Create a Favicon ICO From PNG or JPG";
const DESCRIPTION =
  "Create a 256x256 PNG-backed ICO favicon from a PNG or JPG logo in your browser. Copy clean HTML head tags for modern browsers and Apple Touch icons.";
const PUBLISHED = "2026-12-26";
const link = "text-[var(--accent)] hover:underline";
const heading = "text-xl font-extrabold text-[var(--text-primary)] mt-8 mb-3";
const codeBlock =
  "bg-black/50 border border-[var(--border)] rounded-xl p-3.5 font-mono text-xs text-[var(--text-secondary)] overflow-x-auto my-3";

const FAVICON_EXAMPLE_FILES = [
  { src: "/examples/guides/app-icon-source.png", label: "Square PNG (1:1)", width: 256, height: 256, size: "5.6 KiB", alt: "Blue square geometric app icon with a white frame and yellow center dot" },
  { src: "/examples/guides/app-icon.ico", label: "Square ICO (256 × 256)", width: 256, height: 256, size: "5.6 KiB", alt: "PNG-backed 256 by 256 ICO file generated from the square app icon" },
  { src: "/examples/guides/app-icon-wide.ico", label: "Uncropped ICO (3:2)", width: 256, height: 171, size: "7.5 KiB", alt: "Rectangular 256 by 171 ICO file generated from an uncropped 3:2 logo" },
];

const FAQ_ITEMS = [
  {
    question: "What size should a favicon.ico file be?",
    answer:
      "SquarePic generates a single-size 256 × 256 PNG-backed ICO file. Modern browsers scale it down cleanly for 16 × 16 and 32 × 32 tabs while keeping it sharp for high-DPI bookmarks and Windows shortcuts.",
  },
  {
    question: "Should I start from a PNG or a JPG logo?",
    answer:
      "Start from a square PNG with a transparent background whenever possible. If your logo is rectangular, fit it onto a 1:1 transparent canvas first with the Square Image Maker so it does not look squished.",
  },
  {
    question: "Do modern websites still need favicon.ico?",
    answer:
      "Yes, as a fallback. Browsers, RSS readers, and crawlers still request /favicon.ico directly even when you also provide PNG or SVG icon links.",
  },
];

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  image: "/og/og-converter.png",
  article: true,
  publishedTime: PUBLISHED,
  modifiedTime: PUBLISHED,
});

export default function CreateFaviconIcoGuide() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Guides", url: `${SITE_URL}/guides` },
          { name: "Create a favicon ICO", url: `${SITE_URL}${PATH}` },
        ]}
      />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        url={`${SITE_URL}${PATH}`}
        imageUrl={`${SITE_URL}/og/og-converter.png`}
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
          To create a <code>favicon.ico</code> from a logo, start with a square PNG (ideally transparent and at least 256 × 256 px), convert it with the{" "}
          <Link href="/converter/png-to-ico" className={link}>
            PNG to ICO converter
          </Link>{" "}
          (or{" "}
          <Link href="/converter/jpg-to-ico" className={link}>
            JPG to ICO
          </Link>
          ), and place the downloaded file at your site root as <code>/favicon.ico</code>.
        </p>
        <p className="mb-6">
          SquarePic builds a single-size, 256 × 256 PNG-backed ICO container directly inside your browser. No upload, no watermark, and no account required.
        </p>

        <TableOfContents
          items={[
            { id: "prepare-logo", label: "Prepare a clean square source", level: 2 },
            { id: "convert-steps", label: "Convert PNG or JPG to ICO", level: 2 },
            { id: "html-tags", label: "Add the favicon HTML tags", level: 2 },
            { id: "single-vs-multi", label: "Single-size vs multi-size ICO trade-offs", level: 2 },
            { id: "faq", label: "Frequently asked questions", level: 2 },
          ]}
        />

        <h2 id="prepare-logo" className={heading}>
          Prepare a clean square source
        </h2>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li>
            <strong>Make it 1:1 first:</strong> Rectangular logos can lose detail when squeezed into a square tab icon. Place yours onto a square transparent canvas in the{" "}
            <Link href="/" className={link}>
              Square Image Maker
            </Link>
            .
          </li>
          <li>
            <strong>Keep detail simple:</strong> Thin text disappears at 16 × 16 px in a browser tab. Use a bold mark, monogram, or single glyph.
          </li>
          <li>
            <strong>Check dark and light tabs:</strong> Add a subtle background shape or contrasting stroke if your logo is pure black or pure white.
          </li>
        </ul>

        <h2 id="convert-steps" className={heading}>
          Convert PNG or JPG to ICO
        </h2>
        <OutputExample files={FAVICON_EXAMPLE_FILES} showTransparency>
          Both ICO containers are PNG-backed using SquarePic&apos;s encoder. Starting from a 1:1 square PNG keeps the favicon centered and crisp in tabs, while converting a wide 3:2 logo directly produces a shorter 256 × 171 icon.
          <div className="mt-3 flex flex-wrap items-center gap-5 pt-3 border-t border-[var(--border-subtle)]">
            <div className="flex items-center gap-2.5">
              <Image unoptimized src="/examples/guides/app-icon.ico" alt="Square favicon ICO at 16 pixel tab size" width={16} height={16} />
              <Image unoptimized src="/examples/guides/app-icon.ico" alt="Square favicon ICO at 32 pixels" width={32} height={32} />
              <span className="text-xs text-[var(--text-tertiary)]">Square 1:1 ICO at 16 &amp; 32 px</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Image unoptimized src="/examples/guides/app-icon-wide.ico" alt="Uncropped 3:2 favicon ICO at 16 pixel tab size" width={16} height={11} />
              <Image unoptimized src="/examples/guides/app-icon-wide.ico" alt="Uncropped 3:2 favicon ICO at 32 pixels" width={32} height={21} />
              <span className="text-xs text-[var(--text-tertiary)]">Uncropped 3:2 ICO at 16 &amp; 32 px</span>
            </div>
          </div>
        </OutputExample>
        <ol className="list-decimal pl-5 space-y-2 mb-6">
          <li>
            Open{" "}
            <Link href="/converter/png-to-ico" className={link}>
              PNG to ICO
            </Link>{" "}
            (or{" "}
            <Link href="/converter/jpg-to-ico" className={link}>
              JPG to ICO
            </Link>
            ).
          </li>
          <li>Upload your square logo file.</li>
          <li>Download the generated <code>.ico</code> file (256 × 256 PNG-backed container).</li>
          <li>Rename it to <code>favicon.ico</code> and save it in your public root folder.</li>
        </ol>

        <h2 id="html-tags" className={heading}>
          Add the favicon HTML tags
        </h2>
        <p className="mb-3">
          Browsers look for <code>/favicon.ico</code> automatically, and adding explicit link tags helps iOS, Android, and modern desktop browsers pick the right icon:
        </p>
        <div className={codeBlock}>
          &lt;link rel=&quot;icon&quot; href=&quot;/favicon.ico&quot; sizes=&quot;any&quot; /&gt;<br />
          &lt;link rel=&quot;icon&quot; type=&quot;image/svg+xml&quot; href=&quot;/icon.svg&quot; /&gt;<br />
          &lt;link rel=&quot;apple-touch-icon&quot; href=&quot;/apple-touch-icon.png&quot; /&gt;
        </div>
        <p className="mb-6">
          If your original mark is a flat logo, you can also generate the optional <code>icon.svg</code> with the{" "}
          <Link href="/image-to-svg" className={link}>
            SVG Vectorizer
          </Link>
          .
        </p>

        <h2 id="single-vs-multi" className={heading}>
          Single-size vs multi-size ICO trade-offs
        </h2>
        <p className="mb-6">
          Some legacy Windows tools package separate 16, 32, 48, and 256 px bitmaps into one ICO file. Modern web browsers read a PNG-backed 256 × 256 ICO cleanly and handle downscaling automatically. Use a dedicated desktop icon editor only if you need hand-tuned pixel artwork specifically for 16 × 16 Windows XP or legacy taskbar shortcuts.
        </p>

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
