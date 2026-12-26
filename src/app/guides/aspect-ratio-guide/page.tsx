import Link from "next/link";
import { OutputExample } from "@/components/guides/output-example";
import { RelatedGuides } from "@/components/guides/related-guides";
import { ArticleSchema, BreadcrumbSchema, FAQPageSchema } from "@/components/schema-scripts";
import { TableOfContents } from "@/components/guides/table-of-contents";
import { ShareButtons } from "@/components/guides/share-buttons";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";

const PATH = "/guides/aspect-ratio-guide";
const TITLE = "Image Aspect Ratios Explained: 1:1 to 21:9";
const DESCRIPTION =
  "Learn how image aspect ratios work (1:1, 4:5, 3:2, 16:9, 9:16, 21:9). Calculate ratios with GCD, compare crop loss, and resize without stretching.";
const PUBLISHED = "2026-12-26";
const link = "text-[var(--accent)] hover:underline";
const heading = "text-xl font-extrabold text-[var(--text-primary)] mt-8 mb-3";

const RATIO_DIAGRAM_ITEMS = [
  { label: "9:16", w: 36, h: 64, x: 10 },
  { label: "2:3", w: 43, h: 64, x: 57 },
  { label: "4:5", w: 51, h: 64, x: 111 },
  { label: "1:1", w: 64, h: 64, x: 173 },
  { label: "3:2", w: 96, h: 64, x: 248 },
  { label: "16:9", w: 114, h: 64, x: 355 },
  { label: "21:9", w: 149, h: 64, x: 480 },
];

const ASPECT_RATIO_FILES = [
  { src: "/examples/product-source.webp", label: "Original 3:2", width: 900, height: 600, size: "68.1 KiB", alt: "Overhead espresso cup surrounded by coffee granules on a deep navy background in 3:2 landscape" },
  { src: "/examples/product-fit.webp", label: "Solid fit 1:1", width: 900, height: 900, size: "43.5 KiB", alt: "Full 3:2 espresso photo fitted inside a 1:1 square with horizontal padding above and below" },
  { src: "/examples/product-crop.webp", label: "Centered crop 1:1", width: 900, height: 900, size: "55.1 KiB", alt: "Centered 1:1 square crop of the espresso photo with left and right margins trimmed" },
];

const FAQ_ITEMS = [
  {
    question: "How do I find the aspect ratio of any image?",
    answer:
      "Divide width and height by their greatest common divisor (GCD). For 1920 × 1080, the GCD is 120, which simplifies to 16:9. You can also enter the pixel dimensions in the SquarePic Image Size Calculator.",
  },
  {
    question: "Is 4:5 taller than 1:1?",
    answer:
      "Yes. A 4:5 portrait image (such as 1080 × 1350) is 25% taller than a 1:1 square of the same width (1080 × 1080), which gives it more vertical space in mobile feeds.",
  },
  {
    question: "What happens if I change an image's aspect ratio directly?",
    answer:
      "You have three options: pad the canvas to keep the whole photo, crop the overhanging edges, or stretch the image. Avoid stretching photographs because faces, circles, and text distort immediately.",
  },
  {
    question: "Does aspect ratio affect image quality?",
    answer:
      "Not by itself. Aspect ratio only describes shape. Sharpness depends on pixel dimensions (resolution) and how far the image is enlarged or compressed.",
  },
];

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  image: "/og/og-social-media-image-sizes.png",
  article: true,
  publishedTime: PUBLISHED,
  modifiedTime: PUBLISHED,
});

export default function AspectRatioGuide() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Guides", url: `${SITE_URL}/guides` },
          { name: "Aspect ratio guide", url: `${SITE_URL}${PATH}` },
        ]}
      />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        url={`${SITE_URL}${PATH}`}
        imageUrl={`${SITE_URL}/og/og-social-media-image-sizes.png`}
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
          An <strong>aspect ratio</strong> is the proportional relationship between an image&apos;s width and height, written as <code>W:H</code>. A 1080 × 1080 photo and a 2400 × 2400 photo both have a <strong>1:1</strong> ratio because their width equals their height.
        </p>
        <p className="mb-6">
          Matching your aspect ratio to each screen, social post, or paper print prevents unexpected cropping and stretched subjects. Use the{" "}
          <Link href="/image-size-calculator" className={link}>
            Image Size Calculator
          </Link>{" "}
          to check any pixel pair instantly.
        </p>

        <TableOfContents
          items={[
            { id: "reference-table", label: "Common image aspect ratios", level: 2 },
            { id: "gcd-formula", label: "How to calculate aspect ratio with GCD", level: 2 },
            { id: "crop-loss", label: "Crop loss when changing ratios", level: 2 },
            { id: "convert-without-stretching", label: "Three ways to change ratio safely", level: 2 },
            { id: "faq", label: "Frequently asked questions", level: 2 },
          ]}
        />

        <h2 id="reference-table" className={heading}>
          Common image aspect ratios
        </h2>
        <div className="overflow-x-auto my-4">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="text-left mb-2 font-semibold text-[var(--text-primary)]">
              Standard aspect ratios and matching pixel dimensions
            </caption>
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th scope="col" className="py-2 pr-3">Ratio</th>
                <th scope="col" className="py-2 pr-3">Decimal</th>
                <th scope="col" className="py-2 pr-3">Example sizes</th>
                <th scope="col" className="py-2">Where it is used</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["1:1", "1.00", "1080 × 1080, 1200 × 1200", "Avatars, square posts, product tiles"],
                ["4:5", "0.80", "1080 × 1350, 2400 × 3000", "Vertical feed posts, 8 × 10 prints"],
                ["2:3", "0.67", "1000 × 1500, 1200 × 1800", "Pinterest Pins, 4 × 6 vertical prints"],
                ["3:4", "0.75", "1500 × 2000, 2048 × 2732", "iPad screens, 18 × 24 posters"],
                ["4:3", "1.33", "1600 × 1200, 4000 × 3000", "Phone camera sensors, slides"],
                ["3:2", "1.50", "1200 × 800, 6000 × 4000", "DSLR/mirrorless cameras, 6 × 4 prints"],
                ["16:9", "1.78", "1280 × 720, 1920 × 1080, 3840 × 2160", "YouTube thumbnails, HD and 4K displays"],
                ["9:16", "0.56", "1080 × 1920, 720 × 1280", "Stories, Reels, TikTok, phone wallpapers"],
                ["21:9", "2.37*", "2560 × 1080, 3440 × 1440", "Ultrawide monitors (*3440:1440 is 43:18)"],
              ].map(([ratio, dec, px, use]) => (
                <tr key={ratio} className="border-b border-[var(--border-subtle)]">
                  <th scope="row" className="py-2 pr-3 font-semibold text-[var(--text-primary)]">{ratio}</th>
                  <td className="py-2 pr-3">{dec}</td>
                  <td className="py-2 pr-3">{px}</td>
                  <td className="py-2">{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <figure className="my-6 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4">
          <svg
            viewBox="0 0 640 124"
            role="img"
            aria-label="Proportional comparison of common image aspect ratios from 9:16 portrait to 21:9 ultrawide"
            className="w-full h-auto"
          >
            {RATIO_DIAGRAM_ITEMS.map(({ label, w, h, x }) => (
              <g key={label}>
                <rect
                  x={x}
                  y={16}
                  width={w}
                  height={h}
                  rx={5}
                  fill="var(--accent-soft)"
                  stroke="var(--accent)"
                  strokeWidth={2}
                />
                <text
                  x={x + w / 2}
                  y={16 + h / 2 + 4}
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize="11"
                  fontWeight="700"
                >
                  {label}
                </text>
                <text
                  x={x + w / 2}
                  y={104}
                  textAnchor="middle"
                  fill="var(--text-tertiary)"
                  fontSize="10.5"
                >
                  {(w / h).toFixed(2)}
                </text>
              </g>
            ))}
          </svg>
          <figcaption className="mt-2 border-t border-[var(--border-subtle)] pt-3 text-xs md:text-sm leading-relaxed text-[var(--text-secondary)]">
            Seven common aspect ratios drawn at the same height (64 units) with their decimal width-to-height multiplier below each frame. A wider ratio gives more horizontal room; a taller ratio fills more of a phone screen.
          </figcaption>
        </figure>

        <h2 id="gcd-formula" className={heading}>
          How to calculate aspect ratio with GCD
        </h2>
        <p className="mb-3">
          To simplify any pixel width and height to its lowest whole-number ratio, divide both numbers by their greatest common divisor (GCD).
        </p>
        <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--hover)] font-mono text-sm text-[var(--text-primary)] mb-4">
          1920 ÷ 120 = 16<br />
          1080 ÷ 120 = 9<br />
          Result: 16:9 (1.778:1)
        </div>
        <p className="mb-6">
          Some screen sizes do not simplify to tidy single-digit pairs. For example, <code>3440 × 1440</code> simplifies mathematically to <code>43:18</code> (about 2.39:1), even though monitor makers market it as 21:9. Comparing decimal ratios helps spot close matches quickly.
        </p>

        <h2 id="crop-loss" className={heading}>
          Crop loss when changing ratios
        </h2>
        <p className="mb-3">
          If you crop a photo to fit a different ratio, calculate how much of the original frame disappears:
        </p>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li><strong>3:2 landscape (1200 × 800) to 1:1 square:</strong> Keeps 800 × 800 px and trims 200 px from each side (33% removed).</li>
          <li><strong>16:9 photo (1920 × 1080) to 4:5 (8 × 10 print):</strong> Keeps 864 × 1080 px and trims 528 px from each side (55% removed).</li>
          <li><strong>9:16 portrait (1080 × 1920) to 16:9 desktop:</strong> Keeps 1080 × 608 px and trims 656 px from top and bottom (68% removed).</li>
        </ul>

        <OutputExample files={ASPECT_RATIO_FILES}>
          Changing a 3:2 landscape photo (900 × 600) to a 1:1 square (900 × 900). <strong>Solid fit</strong> preserves the full original frame by adding top and bottom padding. <strong>Centered crop</strong> fills the entire square by trimming 150 pixels from each side (33% of the frame width removed).
        </OutputExample>

        <h2 id="convert-without-stretching" className={heading}>
          Three ways to change ratio safely
        </h2>
        <ol className="list-decimal pl-5 space-y-2 mb-6">
          <li>
            <strong>Proportional resize (same ratio only):</strong> Lock either width or height in the{" "}
            <Link href="/image-size-calculator" className={link}>
              Image Size Calculator
            </Link>{" "}
            to scale both edges evenly.
          </li>
          <li>
            <strong>Add padding (zero crop loss):</strong> Place the full photo inside the target shape with blur, solid color, or transparent space. Use the{" "}
            <Link href="/" className={link}>
              Square Image Maker
            </Link>{" "}
            for 1:1 or the{" "}
            <Link href="/4k-wallpaper-resizer" className={link}>
              4K Wallpaper Resizer
            </Link>{" "}
            for 16:9 and 21:9 displays.
          </li>
          <li>
            <strong>Crop deliberately:</strong> Trim empty background edges yourself in the{" "}
            <Link href="/cropper" className={link}>
              Image Cropper
            </Link>{" "}
            with locked aspect-ratio presets so important faces or labels stay centered.
          </li>
        </ol>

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
