import Link from "next/link";
import { OutputExample } from "@/components/guides/output-example";
import { sample } from "@/components/guides/worked-example";
import { RelatedGuides } from "@/components/guides/related-guides";
import { ArticleSchema, BreadcrumbSchema, FAQPageSchema } from "@/components/schema-scripts";
import { TableOfContents } from "@/components/guides/table-of-contents";
import { ShareButtons } from "@/components/guides/share-buttons";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";

const PATH = "/guides/png-vs-jpg-vs-webp-vs-svg";
const TITLE = "PNG vs JPG vs WebP vs SVG: Image Format Guide";
const DESCRIPTION =
  "Compare PNG, JPG, WebP, and SVG by compression, transparency, file size, and best use. Pick the right format for web, print, and logos.";
const PUBLISHED = "2026-12-26";
const link = "text-[var(--accent)] hover:underline";
const heading = "text-xl font-extrabold text-[var(--text-primary)] mt-8 mb-3";

const RASTER_COMPARISON_FILES = [
  sample("astronaut-export.png", "PNG (exact)", "NASA portrait of astronaut Eileen Collins in an orange suit"),
  sample("astronaut-export.jpg", "JPEG · Q80 (34.69 dB)", "NASA portrait of astronaut Eileen Collins in an orange suit"),
  sample("astronaut-export.webp", "WebP · Q80 (35.59 dB)", "NASA portrait of astronaut Eileen Collins in an orange suit"),
];

const VECTOR_BADGE_FILES = [
  { src: "/examples/guides/format-badge-source.png", label: "Raster PNG", width: 512, height: 512, size: "16.3 KiB", alt: "Square geometric checkmark badge exported as a 512 by 512 transparent PNG" },
  { src: "/examples/guides/format-badge.svg", label: "Vector SVG", width: 512, height: 512, size: "0.4 KiB", alt: "The same geometric checkmark badge stored as clean SVG shapes" },
];

const FAQ_ITEMS = [
  {
    question: "Is WebP better than JPG for websites?",
    answer:
      "Usually yes. At similar visual quality, WebP files are smaller than JPEG files and can also keep transparency. Keep JPEG as a fallback for email forms, print labs, and older software that rejects WebP.",
  },
  {
    question: "When should I use PNG instead of JPG?",
    answer:
      "Use PNG for screenshots, UI graphics, text overlays, pixel art, and any image that needs a transparent background. Use JPG for photographs where smaller file size matters more than pixel-exact compression.",
  },
  {
    question: "Can I convert a photo into an SVG?",
    answer:
      "Technically yes, but it is rarely useful. SVG stores mathematical curves rather than pixel grids, so tracing a detailed photograph produces posterized shapes and often creates a larger file than the original JPEG.",
  },
  {
    question: "Which image format keeps transparency?",
    answer:
      "PNG, WebP, and SVG support transparency. JPEG does not have an alpha channel, so transparent pixels get filled with a solid background (white in SquarePic exports).",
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

export default function ImageFormatsGuide() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Guides", url: `${SITE_URL}/guides` },
          { name: "PNG vs JPG vs WebP vs SVG", url: `${SITE_URL}${PATH}` },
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
          Use <strong>WebP</strong> for most website images, <strong>JPG</strong> for photos uploaded to strict forms or print labs, <strong>PNG</strong> for crisp text, screenshots, pixel art, and transparent graphics, and <strong>SVG</strong> for logos and icons that need to scale to any size.
        </p>
        <p className="mb-6">
          Picking the wrong format wastes bandwidth, turns transparent backgrounds white, or blurs sharp lettering. This guide compares all four formats side by side and links directly to browser-based converters you can run without uploading files.
        </p>

        <TableOfContents
          items={[
            { id: "comparison", label: "PNG vs JPG vs WebP vs SVG at a glance", level: 2 },
            { id: "when-to-use-each", label: "When to use each format", level: 2 },
            { id: "transparency-and-print", label: "Transparency, metadata, and print rules", level: 2 },
            { id: "convert-safely", label: "How to convert between formats cleanly", level: 2 },
            { id: "faq", label: "Frequently asked questions", level: 2 },
          ]}
        />

        <h2 id="comparison" className={heading}>
          PNG vs JPG vs WebP vs SVG at a glance
        </h2>
        <div className="overflow-x-auto my-4">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="text-left mb-2 font-semibold text-[var(--text-primary)]">
              Technical differences between common image formats
            </caption>
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th scope="col" className="py-2 pr-3">Format</th>
                <th scope="col" className="py-2 pr-3">Type</th>
                <th scope="col" className="py-2 pr-3">Compression</th>
                <th scope="col" className="py-2 pr-3">Transparency</th>
                <th scope="col" className="py-2">Best use</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["PNG", "Raster", "Lossless", "Yes (alpha)", "Screenshots, text, pixel art, transparent logos"],
                ["JPG", "Raster", "Lossy", "No", "Photos for forms, email, and print labs"],
                ["WebP", "Raster", "Lossy or lossless", "Yes (alpha)", "Fast web photos and graphics"],
                ["SVG", "Vector", "Path instructions", "Yes", "Logos, icons, badges, crisp illustrations"],
              ].map(([fmt, kind, comp, alpha, use]) => (
                <tr key={fmt} className="border-b border-[var(--border-subtle)]">
                  <th scope="row" className="py-2.5 pr-3 font-semibold text-[var(--text-primary)]">
                    {fmt}
                  </th>
                  <td className="py-2.5 pr-3">{kind}</td>
                  <td className="py-2.5 pr-3">{comp}</td>
                  <td className="py-2.5 pr-3">{alpha}</td>
                  <td className="py-2.5">{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <OutputExample files={RASTER_COMPARISON_FILES}>
          Same 512 × 512 astronaut portrait exported from <Link href="/converter#benchmark" className={link}>SquarePic&apos;s format benchmark</Link>. WebP used the fewest bytes (31.4 KiB) and stayed closer to the source pixels than JPEG (higher PSNR means lower error). PNG preserved every pixel exactly at 562.2 KiB — nearly 18× larger than WebP.
          <span className="mt-2 block"><Link href="/converter#sources" className={link}>Photo credits and test method</Link></span>
        </OutputExample>
        <OutputExample files={VECTOR_BADGE_FILES} showTransparency>
          For flat icons and logos, vector SVG stores four shape instructions in 0.4 KiB (452 bytes) — roughly 37× smaller than the matching 512 × 512 PNG — and stays sharp at any display size. The checkerboard represents transparency.
        </OutputExample>

        <h2 id="when-to-use-each" className={heading}>
          When to use each format
        </h2>
        <h3 className="text-lg font-bold text-[var(--text-primary)] mt-4 mb-2">JPG (JPEG)</h3>
        <p className="mb-3">
          JPG discards subtle color variation that human eyes rarely notice in photographs. That makes camera files small, though sharp edges on text or logos can develop faint ringing at low quality. Every upload portal, email client, and photo lab accepts JPG.
        </p>
        <h3 className="text-lg font-bold text-[var(--text-primary)] mt-4 mb-2">PNG</h3>
        <p className="mb-3">
          PNG stores every pixel accurately without compression blur, and it supports full alpha transparency. It is great for UI screenshots, diagrams, pixel art, and graphics you plan to edit again. It is a poor choice for large camera photos on a website because files grow much larger than JPG or WebP.
        </p>
        <h3 className="text-lg font-bold text-[var(--text-primary)] mt-4 mb-2">WebP</h3>
        <p className="mb-3">
          WebP handles both lossy photos and alpha transparency, and it typically delivers smaller files than JPG or PNG on web pages. Modern browsers display it natively. The only drawback is compatibility with older desktop apps, print shops, and government portals that still require JPG or PNG.
        </p>
        <h3 className="text-lg font-bold text-[var(--text-primary)] mt-4 mb-2">SVG</h3>
        <p className="mb-3">
          SVG is XML code describing lines, polygons, and Bezier curves. An SVG logo stays sharp at 24 pixels in a navigation bar and on a wide printed banner. Use it for flat logos, icons, and line art rather than realistic photographs.
        </p>

        <h2 id="transparency-and-print" className={heading}>
          Transparency, metadata, and print rules
        </h2>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li>
            <strong>Transparent backgrounds:</strong> Exporting a transparent PNG to JPG replaces empty space with a solid background (white in SquarePic). Use PNG or WebP to keep alpha transparency.
          </li>
          <li>
            <strong>Print DPI headers:</strong> Print labs commonly request JPG or PNG files with embedded density tags. WebP does not use standard PNG <code>pHYs</code> or JPEG <code>JFIF APP0</code> headers, so export PNG or JPG from the{" "}
            <Link href="/dpi-converter" className={link}>
              300 DPI Converter
            </Link>
            .
          </li>
          <li>
            <strong>Repeated saves:</strong> Every lossy JPG save removes a little more detail. Keep one lossless original and export once per destination.
          </li>
          <li>
            <strong>Favicons:</strong> Some legacy tools still expect an <code>.ico</code> file. You can generate a 256 × 256 PNG-backed favicon in the{" "}
            <Link href="/converter/png-to-ico" className={link}>
              PNG to ICO converter
            </Link>
            .
          </li>
        </ul>

        <h2 id="convert-safely" className={heading}>
          How to convert between formats cleanly
        </h2>
        <p className="mb-3">
          SquarePic converts files locally in your browser using HTML5 Canvas, so images are never uploaded to a server. Pick the exact pair you need:
        </p>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li>
            <Link href="/converter/png-to-webp" className={link}>
              PNG to WebP
            </Link>{" "}
            or{" "}
            <Link href="/converter/jpg-to-webp" className={link}>
              JPG to WebP
            </Link>{" "}
            to shrink web assets while comparing exact before-and-after byte sizes.
          </li>
          <li>
            <Link href="/converter/webp-to-jpg" className={link}>
              WebP to JPG
            </Link>{" "}
            or{" "}
            <Link href="/converter/webp-to-png" className={link}>
              WebP to PNG
            </Link>{" "}
            when a form or desktop app rejects WebP.
          </li>
          <li>
            <Link href="/converter/png-to-jpg" className={link}>
              PNG to JPG
            </Link>{" "}
            to flatten screenshots or graphics for smaller email attachments.
          </li>
          <li>
            <Link href="/image-to-svg" className={link}>
              SVG Vectorizer
            </Link>{" "}
            to trace high-contrast logos and icons into scalable vector curves.
          </li>
        </ul>
        <p className="mb-6">
          If your destination sets a strict KB or MB upload limit, switch to the{" "}
          <Link href="/compressor" className={link}>
            Image Compressor
          </Link>{" "}
          after picking JPEG or WebP output.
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
