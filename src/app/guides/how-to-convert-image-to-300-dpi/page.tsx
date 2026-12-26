import { OutputExample } from "@/components/guides/output-example";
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
const heading = "text-xl font-extrabold text-[var(--text-primary)] mt-8 mb-3";

const DPI_EXAMPLE_FILES = [
  { src: "/examples/guides/dpi-roses-72.png", label: "72 DPI PNG (8.33 × 6.25 in)", width: 600, height: 450, size: "464.4 KiB", alt: "Soft pink garden roses stored as a 600 by 450 PNG tagged at 72 DPI" },
  { src: "/examples/guides/dpi-roses-300.png", label: "300 DPI PNG (2.00 × 1.50 in)", width: 600, height: 450, size: "464.4 KiB", alt: "Identical 600 by 450 roses PNG updated with a 300 DPI pHYs density header" },
];

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  image: "/og/og-home.png",
  article: true,
  publishedTime: "2026-11-28", modifiedTime: "2026-12-26",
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
            { id: "metadata-vs-resampling", label: "Changing DPI metadata vs resampling pixels", level: 2 },
            { id: "what-if-too-small", label: "What if My Image Doesn't Have Enough Pixels?", level: 2 },
            { id: "check-before-printing", label: "Check a print file before ordering", level: 2 },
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
        <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--hover)] font-mono text-sm text-[var(--text-primary)] mb-6">
          Print Width (Inches) = Width in Pixels ÷ 300<br />
          Print Height (Inches) = Height in Pixels ÷ 300
        </div>
        <p className="mb-4">
          For example, here are the pixel dimensions needed for standard photo and ISO paper prints at 300 PPI:
        </p>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="text-left mb-2 font-semibold text-[var(--text-primary)]">Required pixels at 300 DPI (before bleed or margins)</caption>
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th scope="col" className="py-2 pr-3">Print size</th>
                <th scope="col" className="py-2 pr-3">Metric</th>
                <th scope="col" className="py-2 pr-3">Pixels at 300 DPI</th>
                <th scope="col" className="py-2">Ratio</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["4 × 6 in", "10.2 × 15.2 cm", "1200 × 1800 px", "2:3"],
                ["5 × 7 in", "12.7 × 17.8 cm", "1500 × 2100 px", "5:7"],
                ["8 × 10 in", "20.3 × 25.4 cm", "2400 × 3000 px", "4:5"],
                ["8.5 × 11 in (Letter)", "21.6 × 27.9 cm", "2550 × 3300 px", "17:22"],
                ["A4 (ISO)", "21.0 × 29.7 cm", "2480 × 3508 px", "1:1.414"],
                ["A3 (ISO)", "29.7 × 42.0 cm", "3508 × 4961 px", "1:1.414"],
                ["16 × 20 in", "40.6 × 50.8 cm", "4800 × 6000 px", "4:5"],
                ["24 × 36 in", "61.0 × 91.4 cm", "7200 × 10800 px", "2:3"],
              ].map(([size, cm, px, ratio]) => (
                <tr key={size} className="border-b border-[var(--border-subtle)]">
                  <th scope="row" className="py-2 pr-3 font-semibold text-[var(--text-primary)]">{size}</th>
                  <td className="py-2 pr-3">{cm}</td>
                  <td className="py-2 pr-3">{px}</td>
                  <td className="py-2">{ratio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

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

        <h2 id="metadata-vs-resampling" className={heading}>Changing DPI metadata vs resampling pixels</h2>
        <p className="mb-4">
          There are two different operations people both call &ldquo;converting to 300 DPI,&rdquo; and confusing them causes most print problems. Changing the density tag rewrites the number stored inside the file header. The pixel grid stays exactly the same: a 1200 x 1800 image is still 1200 x 1800 pixels. Print software that reads the tag now treats the file as 4 x 6 inches at 300 DPI instead of 16.7 x 25 inches at 72 DPI. This is the correct fix when your image already contains enough pixels for the desired print size.
        </p>
        <p className="mb-4">
          Resampling, by contrast, changes the pixel count. It adds or removes pixels so the image holds more or fewer samples. Enlarging a 600 x 900 photo to 1200 x 1800 doubles its dimensions, but the new pixels are calculated from the old ones; the file contains more pixels, not more captured detail. Shrinking a huge photo reduces the pixel count and can make it sharper per inch, though fine detail is discarded.
        </p>
        <p className="mb-6">
          SquarePic&apos;s <Link href="/dpi-converter" className={link}>300 DPI Converter</Link> supports both modes. Choose <strong>Metadata-only</strong> to rewrite the PNG <code>pHYs</code> or JPEG <code>JFIF APP0</code> density header (1 to 2400 DPI) without altering pixels. Choose <strong>Resample</strong> when you want to scale pixel dimensions to match a physical print size in inches or centimeters. Note that WebP does not use standard PNG or JPEG DPI chunks, so export as PNG or JPEG for print labs. For more detail, read <Link href="/guides/image-resolution-vs-dpi-vs-ppi" className={link}>resolution vs DPI vs PPI</Link>.
        </p>
        <OutputExample files={DPI_EXAMPLE_FILES}>
          Both downloads are byte-for-byte identical in file size (475,590 bytes) and pixel count (600 × 450). Only the PNG <code>pHYs</code> chunk changed—from <strong>2,835</strong> pixels/m (72 DPI) to <strong>11,811</strong> pixels/m (300 DPI)—which changes the print size from 8.33 × 6.25 in to 2.00 × 1.50 in in print apps that honor the tag.{" "}
          <Link href="/dpi-converter" className={link}>Convert your image in the 300 DPI tool</Link>.
          <span className="mt-2 block text-xs text-[var(--text-tertiary)]">
            Photo: <a href="https://commons.wikimedia.org/wiki/File:At_rose_garden_in_Flower_festival_commemorative_park._%E8%8A%B1%E3%83%95%E3%82%A7%E3%82%B9%E3%82%BF%E8%A8%98%E5%BF%B5%E5%85%AC%E5%9C%92%E3%81%AE%E3%83%90%E3%83%A9_(6774573542).jpg" className="underline hover:text-[var(--accent)]">Pink roses garden</a> by T.Kiya (CC BY-SA 2.0).
          </span>
        </OutputExample>

        <h2 id="what-if-too-small" className={heading}>What if My Image Doesn&apos;t Have Enough Pixels?</h2>
        <p className="mb-6">
          If your original photo is only 1920 x 1080 pixels, printing it at 8 x 10 inches gives an effective resolution of only about 192 DPI, which may look soft.
          Start by deciding how the print will be viewed. A poster on a wall is seen from several feet away, so a lower effective PPI can still look acceptable. A small photo held in the hand needs a higher density. Use the <Link href="/image-size-calculator" className={link}>image size calculator</Link> to compare the source ratio with the print shape, because cropping a 16:9 file into an 8 x 10 frame throws away pixels along the sides and lowers the effective resolution further.
          If the gap is modest, enlarge the photo with the free <Link href="/upscaler" className={link}>image upscaler</Link> at 2x and inspect faces, lettering and high-contrast edges at 100%. If the source is very small or the enlargement required is large, order a small proof first or look for a higher-resolution original. Extra pixels calculated by interpolation cannot recover detail the camera never recorded.
        </p>

        <h2 id="check-before-printing" className={heading}>Check a print file before ordering</h2>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li>Confirm the pixel dimensions match the print width and height multiplied by the lab&apos;s requested PPI. For a 6 x 4 inch print at 300 PPI that means at least 1800 x 1200 pixels in the correct orientation.</li>
          <li>Check the aspect ratio. A file that does not match the paper shape will be cropped or given white borders by the lab unless you prepare the crop yourself with the <Link href="/cropper" className={link}>cropper</Link>.</li>
          <li>Export in the format the printer accepts. JPEG is common for photo labs; PNG is useful for graphics with sharp text. Repeatedly saving a JPEG lowers quality each time, so export once from the edited original.</li>
          <li>Inspect the final file in a print preview that reads the DPI tag. Turn off automatic scaling to confirm the intended physical size appears without a warning.</li>
          <li>Keep a copy of the master file at full resolution. If you later need a larger print, you can start again from the best source rather than from a compressed upload.</li>
        </ul>

        <RelatedGuides current={PATH} />
      </article>
    </>
  );
}
