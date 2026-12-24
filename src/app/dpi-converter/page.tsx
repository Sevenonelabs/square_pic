import { WorkedExample } from "@/components/guides/worked-example";
import { pageMetadata } from "@/lib/seo";
import { DpiConverterTool } from "@/components/dpi-converter/dpi-converter-tool";
import { BreadcrumbSchema, WebAppSchema, FAQPageSchema } from "@/components/schema-scripts";
import { SITE_URL as SITE } from "@/lib/constants";
import { ToolLinks } from "@/components/layout/tool-links";
import { ToolSynergyBanner } from "@/components/layout/tool-synergy-banner";

export const metadata = pageMetadata({
  title: "300 DPI Converter: Convert Image to 300 DPI",
  description: "Convert images to 300 DPI online free. Embed print-ready DPI metadata into PNG and JPG files and calculate exact physical print sizes without cloud uploads.",
  path: "/dpi-converter",
  image: "/og/og-home.png",
});

const heading = "text-[1.25rem] font-extrabold text-[var(--text-primary)] mt-10 mb-3";

const questions = [
  {
    question: "What does DPI mean for digital images and printing?",
    answer: "DPI stands for Dots Per Inch. It measures the physical resolution or density of an image when transferred to paper. While screens display images using pixel dimensions (regardless of DPI), commercial photo printers and print labs require 300 DPI so every inch contains 300 ink dots for fine photographic detail.",
  },
  {
    question: "Does changing 72 DPI to 300 DPI make an image sharper on screen?",
    answer: "No. On digital screens, images render strictly based on pixel width and height. Converting metadata from 72 to 300 DPI does not change screen rendering, but it tells printers to condense those pixels into a sharper physical print size without blurry pixelation.",
  },
  {
    question: "How do I calculate physical print size from image pixels?",
    answer: "Divide pixel width and height by your target DPI: Print Width (inches) = Pixels / 300. For example, a 3000 × 2400 pixel image printed at 300 DPI produces an exact 10 × 8 inch print.",
  },
  {
    question: "Does SquarePic embed real DPI metadata into the file?",
    answer: "Yes. SquarePic embeds standard pHYs chunks in PNG files and JFIF APP0 density markers in JPEG files. When you open the exported file in Adobe Photoshop, GIMP, InDesign, or Windows file properties, it displays 300 DPI.",
  },
  {
    question: "What if my image doesn't have enough pixels for 300 DPI?",
    answer: "If your image has lower resolution than required for your desired frame size (e.g. attempting to print an 8×10 with a small 1080p photo), you can upscale it using our non-AI 4K Image Upscaler to multiply pixel count before printing.",
  },
  {
    question: "Are my photos uploaded to a remote server?",
    answer: "Never. All DPI metadata injection and print calculations execute 100% locally in your web browser. Your private photographs never leave your device.",
  },
];

export default function DpiConverterPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE },
          { name: "300 DPI Converter", url: `${SITE}/dpi-converter` },
        ]}
      />
      <WebAppSchema
        name="SquarePic - 300 DPI Converter & Print Size Calculator"
        url={`${SITE}/dpi-converter`}
        description="Convert 72 DPI images to 300 DPI print-ready metadata. Calculate exact print dimensions for standard photo frames and posters."
        dateModified="2026-12-12"
      />
      <FAQPageSchema questions={questions} />

      <DpiConverterTool />
      <WorkedExample tool="dpi-converter" />

      <ToolSynergyBanner current="/dpi-converter" />

      <ToolLinks current="/dpi-converter" />

      <section className="max-w-[900px] mx-auto px-4 pb-16 text-[0.9rem] text-[var(--text-tertiary)] leading-relaxed">
        <h2 className={heading}>What a 300 DPI tag tells a printer</h2>
        <p>
          Most images saved from the internet, smartphones, or digital cameras default to 72 or 96 DPI metadata. While 72 DPI looks crisp on phone and laptop displays, submitting a 72 DPI file to professional print labs (such as Shutterfly, Printful, Walgreens, or art galleries) often triggers low-resolution warnings or unexpected formatting issues.
        </p>
        <p className="mt-3">
          A 300 DPI density tag suggests a print width of one inch for every 300 image pixels. Some applications ignore this tag or prefer an existing Exif value. Check the final print dimensions and scaling in your print dialog.
        </p>

        <h2 className={heading}>Pixel Requirements for Standard Print Sizes at 300 DPI</h2>
        <div className="overflow-x-auto my-4 border border-[var(--border)] rounded-xl">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[var(--hover)] border-b border-[var(--border)] text-[var(--text-primary)]">
                <th className="p-3 font-bold">Print Size</th>
                <th className="p-3 font-bold">Dimensions (Inches)</th>
                <th className="p-3 font-bold">Dimensions (cm)</th>
                <th className="p-3 font-bold">Required Pixels (300 DPI)</th>
                <th className="p-3 font-bold">Common Use</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              <tr>
                <td className="p-3 font-semibold text-[var(--text-primary)]">4 × 6</td>
                <td className="p-3">4&quot; × 6&quot;</td>
                <td className="p-3">10.2 × 15.2 cm</td>
                <td className="p-3 text-[var(--accent)] font-semibold">1200 × 1800 px</td>
                <td className="p-3">Standard photo prints & postcards</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[var(--text-primary)]">5 × 7</td>
                <td className="p-3">5&quot; × 7&quot;</td>
                <td className="p-3">12.7 × 17.8 cm</td>
                <td className="p-3 text-[var(--accent)] font-semibold">1500 × 2100 px</td>
                <td className="p-3">Greeting cards & tabletop frames</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[var(--text-primary)]">8 × 10</td>
                <td className="p-3">8&quot; × 10&quot;</td>
                <td className="p-3">20.3 × 25.4 cm</td>
                <td className="p-3 text-[var(--accent)] font-semibold">2400 × 3000 px</td>
                <td className="p-3">Classic portraits & wall galleries</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[var(--text-primary)]">A4 Paper</td>
                <td className="p-3">8.27&quot; × 11.69&quot;</td>
                <td className="p-3">21.0 × 29.7 cm</td>
                <td className="p-3 text-[var(--accent)] font-semibold">2480 × 3508 px</td>
                <td className="p-3">Certificates, flyers & art portfolios</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[var(--text-primary)]">11 × 14</td>
                <td className="p-3">11&quot; × 14&quot;</td>
                <td className="p-3">27.9 × 35.6 cm</td>
                <td className="p-3 text-[var(--accent)] font-semibold">3300 × 4200 px</td>
                <td className="p-3">Medium wall art & framed photos</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[var(--text-primary)]">16 × 20</td>
                <td className="p-3">16&quot; × 20&quot;</td>
                <td className="p-3">40.6 × 50.8 cm</td>
                <td className="p-3 text-[var(--accent)] font-semibold">4800 × 6000 px</td>
                <td className="p-3">Exhibition posters & living room frames</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className={heading}>Step-by-Step: How to Convert Any Image to 300 DPI</h2>
        <ol className="list-decimal pl-5 space-y-2 mt-3">
          <li><strong>Upload your image:</strong> Drag and drop any JPG, PNG, or WebP photo into the converter box.</li>
          <li><strong>Select 300 DPI:</strong> Keep 300 DPI selected (or enter 600 DPI for archival fine-art prints).</li>
          <li><strong>Inspect Calculated Print Sizes:</strong> Review the print size evaluation grid to verify your image&apos;s effective resolution across standard picture frames.</li>
          <li><strong>Download:</strong> Click <em>Download 300 DPI Print Image</em>. SquarePic writes the pHYs or JFIF density chunk into the file header without uploading your photo anywhere.</li>
        </ol>
      </section>
    </>
  );
}
