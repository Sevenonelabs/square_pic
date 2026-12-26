import Link from "next/link";
import { OutputExample } from "@/components/guides/output-example";
import { RelatedGuides } from "@/components/guides/related-guides";
import { ArticleSchema, BreadcrumbSchema, FAQPageSchema } from "@/components/schema-scripts";
import { TableOfContents } from "@/components/guides/table-of-contents";
import { ShareButtons } from "@/components/guides/share-buttons";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";

const PATH = "/guides/how-to-convert-webp-to-jpg-or-png";
const TITLE = "How to Convert WebP to JPG or PNG";
const DESCRIPTION =
  "Convert WebP images to JPG or PNG locally in your browser. Handle transparency safely, avoid quality loss, and understand animated WebP limits.";
const PUBLISHED = "2026-12-26";
const link = "text-[var(--accent)] hover:underline";
const heading = "text-xl font-extrabold text-[var(--text-primary)] mt-8 mb-3";

const WEBP_CONVERSION_FILES = [
  { src: "/examples/guides/grass-source.webp", label: "Original WebP (Q80)", width: 512, height: 512, size: "92.3 KiB", alt: "Fine grayscale grass and clover texture saved as WebP" },
  { src: "/examples/guides/grass-converted.jpg", label: "Converted JPG (Q80)", width: 512, height: 512, size: "96.3 KiB", alt: "The same grass texture converted from WebP to JPG at quality 80" },
  { src: "/examples/guides/grass-converted.png", label: "Converted PNG (lossless)", width: 512, height: 512, size: "389.3 KiB", alt: "The same grass texture converted from WebP to lossless PNG" },
];

const FAQ_ITEMS = [
  {
    question: "Should I convert WebP to JPG or PNG?",
    answer:
      "Choose PNG if the image has transparent areas, sharp text, or UI elements, or if you plan to edit it further. Choose JPG for photographs when a smaller file is required by an upload form.",
  },
  {
    question: "Does converting WebP to JPG reduce quality?",
    answer:
      "Slightly, because JPG is lossy and re-encodes the pixels. Setting a high quality (85% to 95%) keeps visible loss minimal on photos. Converting to PNG avoids adding a second lossy compression pass.",
  },
  {
    question: "Why did my transparent WebP get a white background as JPG?",
    answer:
      "JPG does not support an alpha transparency channel. SquarePic fills transparent pixels with white during JPG export. Convert to PNG instead to keep transparency intact.",
  },
  {
    question: "What happens if I convert an animated WebP?",
    answer:
      "Browser canvas conversion reads a single frame, so animated WebP files export as a still image rather than keeping animation.",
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

export default function ConvertWebpGuide() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Guides", url: `${SITE_URL}/guides` },
          { name: "Convert WebP to JPG or PNG", url: `${SITE_URL}${PATH}` },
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
          To convert a WebP file without uploading it, open{" "}
          <Link href="/converter/webp-to-jpg" className={link}>
            WebP to JPG
          </Link>{" "}
          for photographs and strict upload forms, or{" "}
          <Link href="/converter/webp-to-png" className={link}>
            WebP to PNG
          </Link>{" "}
          for transparent graphics, screenshots, and lossless re-saving.
        </p>
        <p className="mb-6">
          Many websites serve WebP because it loads faster in browsers. The trouble starts when you save an image and try to upload it to a portal, print service, or older editor that only accepts JPG or PNG.
        </p>

        <TableOfContents
          items={[
            { id: "jpg-vs-png", label: "JPG or PNG: which should you pick?", level: 2 },
            { id: "steps", label: "Step-by-step conversion in your browser", level: 2 },
            { id: "caveats", label: "Transparency, file size, and animation caveats", level: 2 },
            { id: "faq", label: "Frequently asked questions", level: 2 },
          ]}
        />

        <h2 id="jpg-vs-png" className={heading}>
          JPG or PNG: which should you pick?
        </h2>
        <div className="overflow-x-auto my-4">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="text-left mb-2 font-semibold text-[var(--text-primary)]">
              Converting WebP: JPG vs PNG trade-offs
            </caption>
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th scope="col" className="py-2 pr-3">Target</th>
                <th scope="col" className="py-2 pr-3">Transparency</th>
                <th scope="col" className="py-2 pr-3">Extra loss?</th>
                <th scope="col" className="py-2">File size change</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[var(--border-subtle)]">
                <th scope="row" className="py-2.5 pr-3 font-semibold text-[var(--text-primary)]">JPG</th>
                <td className="py-2.5 pr-3">No (filled white)</td>
                <td className="py-2.5 pr-3">Yes (lossy)</td>
                <td className="py-2.5">Often slightly larger than WebP</td>
              </tr>
              <tr>
                <th scope="row" className="py-2.5 pr-3 font-semibold text-[var(--text-primary)]">PNG</th>
                <td className="py-2.5 pr-3">Yes (preserved)</td>
                <td className="py-2.5 pr-3">No (lossless export)</td>
                <td className="py-2.5">Usually much larger for photos</td>
              </tr>
            </tbody>
          </table>
        </div>

        <OutputExample files={WEBP_CONVERSION_FILES}>
          Converting the same fine-detail 512 × 512 grass WebP (92.3 KiB) to JPG at quality 80 raises file size slightly to 96.3 KiB because WebP encodes texture more compactly. Converting to lossless PNG avoids a second lossy pass, but expands the file to 389.3 KiB (over 4× larger).
          <span className="mt-2 block">Texture by linolafett (CC0) · <Link href="/converter#sources" className={link}>Test sources</Link></span>
        </OutputExample>

        <h2 id="steps" className={heading}>
          Step-by-step conversion in your browser
        </h2>
        <ol className="list-decimal pl-5 space-y-2 mb-6">
          <li>
            Open{" "}
            <Link href="/converter/webp-to-jpg" className={link}>
              WebP to JPG
            </Link>{" "}
            or{" "}
            <Link href="/converter/webp-to-png" className={link}>
              WebP to PNG
            </Link>{" "}
            (or use the{" "}
            <Link href="/converter" className={link}>
              Image Converter
            </Link>{" "}
            for mixed batches).
          </li>
          <li>Drop one or more WebP files (up to 30 MB each). Decoding and encoding happen locally in browser memory.</li>
          <li>If exporting JPG, pick a quality setting around 85% to 92% for photos.</li>
          <li>Check the before-and-after byte size readout, then download the converted file.</li>
        </ol>

        <h2 id="caveats" className={heading}>
          Transparency, file size, and animation caveats
        </h2>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li>
            <strong>Don&apos;t just rename the extension:</strong> Changing <code>.webp</code> to <code>.jpg</code> in a file manager leaves WebP bytes inside, which upload forms will reject. Always re-encode the file.
          </li>
          <li>
            <strong>Animated WebP exports as a still image:</strong> Canvas conversion captures a single static frame rather than preserving animation timing.
          </li>
          <li>
            <strong>Strict file-size caps:</strong> If a newly converted JPG is larger than a portal&apos;s limit (such as 100 KB or 200 KB), run it through the{" "}
            <Link href="/compressor" className={link}>
              Image Compressor
            </Link>{" "}
            in Target Size mode.
          </li>
          <li>
            <strong>Print workflows:</strong> If you converted WebP to PNG or JPG for a print shop, set the density tag afterward in the{" "}
            <Link href="/dpi-converter" className={link}>
              300 DPI Converter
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
