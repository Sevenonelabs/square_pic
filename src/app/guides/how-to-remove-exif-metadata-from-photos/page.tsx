import Link from "next/link";
import { OutputExample } from "@/components/guides/output-example";
import { RelatedGuides } from "@/components/guides/related-guides";
import { ArticleSchema, BreadcrumbSchema, FAQPageSchema } from "@/components/schema-scripts";
import { TableOfContents } from "@/components/guides/table-of-contents";
import { ShareButtons } from "@/components/guides/share-buttons";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";

const PATH = "/guides/how-to-remove-exif-metadata-from-photos";
const TITLE = "How to Remove EXIF Metadata From Photos";
const DESCRIPTION =
  "Strip EXIF camera tags and GPS coordinates from photos locally using browser canvas re-encoding. Check trade-offs for DPI, color profiles, and quality.";
const PUBLISHED = "2026-12-26";
const link = "text-[var(--accent)] hover:underline";
const heading = "text-xl font-extrabold text-[var(--text-primary)] mt-8 mb-3";

const EXIF_STRIP_FILES = [
  { src: "/examples/guides/gravel-with-exif.jpg", label: "With EXIF + GPS", width: 512, height: 512, size: "90.4 KiB", alt: "Grayscale gravel texture JPEG containing sample EXIF camera and GPS metadata" },
  { src: "/examples/guides/gravel-clean.jpg", label: "Stripped JPEG · Q80", width: 512, height: 512, size: "82.1 KiB", alt: "The same gravel texture re-encoded to JPEG with EXIF and GPS removed" },
  { src: "/examples/guides/gravel-clean.png", label: "Stripped PNG (lossless)", width: 512, height: 512, size: "397.3 KiB", alt: "The same gravel texture re-encoded to PNG with EXIF and GPS removed" },
];

const FAQ_ITEMS = [
  {
    question: "Does SquarePic remove GPS and EXIF data from exported images?",
    answer:
      "Yes. SquarePic redraws photos through the browser HTML5 Canvas pipeline and encodes a fresh file, which drops camera EXIF, GPS location tags, and original header blocks. Check the downloaded file with a metadata viewer before sharing sensitive images.",
  },
  {
    question: "Is removing EXIF in a browser safer than using an upload tool?",
    answer:
      "Yes, because the original file containing your GPS location and camera details never leaves your device. Processing stays inside your browser tab.",
  },
  {
    question: "Does stripping EXIF reduce photo quality?",
    answer:
      "If you export as PNG, the pixels stay lossless (though file size grows for photographs). Exporting as JPEG or WebP runs a fresh lossy encode, so use a high quality setting if you want to preserve fine detail.",
  },
  {
    question: "Will this also remove copyright or DPI metadata?",
    answer:
      "Yes. Canvas re-encoding strips all original metadata chunks, including camera settings, IPTC copyright fields, and print DPI headers. If you need a 300 DPI tag for printing, apply it afterward with the 300 DPI Converter.",
  },
];

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  image: "/og/og-home.png",
  article: true,
  publishedTime: PUBLISHED,
  modifiedTime: PUBLISHED,
});

export default function RemoveExifGuide() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Guides", url: `${SITE_URL}/guides` },
          { name: "Remove EXIF metadata", url: `${SITE_URL}${PATH}` },
        ]}
      />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        url={`${SITE_URL}${PATH}`}
        imageUrl={`${SITE_URL}/og/og-home.png`}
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
          To remove EXIF and GPS metadata without uploading private photos, run the image through a local browser tool that redraws pixels onto an HTML5 Canvas and exports a new file. SquarePic&apos;s{" "}
          <Link href="/converter" className={link}>
            Image Converter
          </Link>
          ,{" "}
          <Link href="/compressor" className={link}>
            Image Compressor
          </Link>
          , and{" "}
          <Link href="/cropper" className={link}>
            Image Cropper
          </Link>{" "}
          all do this locally on your device.
        </p>
        <p className="mb-6">
          Smartphones and cameras quietly attach hidden details to every photo you take. Sharing those originals directly in forums, classifieds, or email attachments can reveal where and when the photo was captured.
        </p>

        <TableOfContents
          items={[
            { id: "what-exif-stores", label: "What hidden metadata lives inside photos", level: 2 },
            { id: "how-canvas-strips", label: "How browser re-encoding removes metadata", level: 2 },
            { id: "steps", label: "Step-by-step: strip EXIF locally", level: 2 },
            { id: "tradeoffs", label: "Trade-offs to check first", level: 2 },
            { id: "faq", label: "Frequently asked questions", level: 2 },
          ]}
        />

        <h2 id="what-exif-stores" className={heading}>
          What hidden metadata lives inside photos
        </h2>
        <div className="overflow-x-auto my-4">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="text-left mb-2 font-semibold text-[var(--text-primary)]">
              Common metadata blocks embedded in camera files
            </caption>
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th scope="col" className="py-2 pr-3">Metadata type</th>
                <th scope="col" className="py-2 pr-3">Examples</th>
                <th scope="col" className="py-2">Privacy risk</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["GPS coordinates", "Latitude, longitude, altitude", "High (reveals home, school, or workplace)"],
                ["Capture timestamp", "Exact date, time, time zone", "Medium (tracks routine or travel)"],
                ["Device details", "Phone model, lens, serial number", "Low to medium"],
                ["Editing / IPTC tags", "Software name, author, copyright notes", "Depends on workflow"],
              ].map(([kind, examples, risk]) => (
                <tr key={kind} className="border-b border-[var(--border-subtle)]">
                  <th scope="row" className="py-2.5 pr-3 font-semibold text-[var(--text-primary)]">{kind}</th>
                  <td className="py-2.5 pr-3">{examples}</td>
                  <td className="py-2.5">{risk}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 id="how-canvas-strips" className={heading}>
          How browser re-encoding removes metadata
        </h2>
        <p className="mb-4">
          When a SquarePic tool opens your file, the browser decodes only the visible pixel grid onto an HTML5 Canvas element. When you click Download, the browser encodes a brand-new PNG, JPEG, or WebP file directly from those pixels. Original EXIF, GPS, XMP, and thumbnail header blocks are not copied over.
        </p>
        <OutputExample files={EXIF_STRIP_FILES}>
          The sample source JPEG embeds synthetic EXIF tags (<code>Make: ExampleCam</code>, <code>Model: Demo-X100</code>, <code>DateTime: 2026:12:01 14:32:08</code>) and GPS coordinates (<code>37°46&apos;29.6&quot;N, 122°25&apos;9.8&quot;W</code>). Download all three files and check them in your OS file inspector: both re-encoded outputs contain zero EXIF or GPS blocks.
          <span className="mt-2 block">Texture by CC0Textures (CC0) · <Link href="/converter#sources" className={link}>Test sources</Link></span>
        </OutputExample>

        <h2 id="steps" className={heading}>
          Step-by-step: strip EXIF locally
        </h2>
        <ol className="list-decimal pl-5 space-y-2 mb-6">
          <li>
            Open the{" "}
            <Link href="/converter" className={link}>
              Image Converter
            </Link>{" "}
            (for lossless PNG output or mixed batches) or the{" "}
            <Link href="/compressor" className={link}>
              Image Compressor
            </Link>{" "}
            (for compact JPEG or WebP exports).
          </li>
          <li>Select your photo or batch of photos. Your files stay inside your browser.</li>
          <li>Pick your output format: PNG for lossless pixel retention, or JPEG/WebP at 85% to 92% quality for smaller uploads.</li>
          <li>Download the newly encoded copy and keep it separate from your camera original.</li>
          <li>If the image is sensitive, inspect the downloaded file&apos;s Properties (Windows) or Get Info / Preview Inspector (macOS) to confirm GPS and camera fields are gone.</li>
        </ol>

        <h2 id="tradeoffs" className={heading}>
          Trade-offs to check first
        </h2>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li>
            <strong>Print DPI headers:</strong> Canvas export clears embedded DPI tags. Re-apply 300 DPI afterward with the{" "}
            <Link href="/dpi-converter" className={link}>
              300 DPI Converter
            </Link>{" "}
            if you are submitting to a print lab.
          </li>
          <li>
            <strong>Color profiles and HDR:</strong> Wide-gamut images (such as Display P3) may shift slightly when re-encoded through standard browser canvas defaults. Check skin tones before deleting originals.
          </li>
          <li>
            <strong>Lossy re-encoding:</strong> Re-saving a JPEG as JPEG applies another lossy pass. Export as PNG if you plan to edit further.
          </li>
          <li>
            <strong>Visual privacy too:</strong> Metadata removal does not hide street signs, badges, or reflections inside the photo itself. Crop those areas out in the{" "}
            <Link href="/cropper" className={link}>
              Image Cropper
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
