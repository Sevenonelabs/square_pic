import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { UpscalerTool } from "@/components/upscaler/upscaler-tool";
import { BreadcrumbSchema, WebAppSchema, FAQPageSchema } from "@/components/schema-scripts";
import { SITE_URL as SITE } from "@/lib/constants";
import { ToolLinks } from "@/components/layout/tool-links";
import { ToolSynergyBanner } from "@/components/layout/tool-synergy-banner";
import { UpscaleOutputExample } from "@/components/guides/upscale-output-example";

export const metadata = pageMetadata({
  title: "4K Image Upscaler: Photo Enhancer Without AI",
  description: "Upscale and enhance images to 4K free without AI. Enlarge PNG & JPG photos to 2x, 4x, or 4K UHD with crisp sharpening and zero server uploads. No watermark.",
  path: "/upscaler",
  image: "/og/og-upscaler.png",
});

const heading = "text-[1.25rem] font-extrabold text-[#e6edf5] mt-10 mb-3";
const subHeading = "text-[1.05rem] font-bold text-[#e6edf5] mt-6 mb-2";
const linkStyle = "text-[var(--accent)] hover:underline";

const questions = [
  {
    question: "How do I convert an image to 4K resolution without AI?",
    answer: "Upload your PNG, JPG, or WebP photo and select the '4K UHD' preset. SquarePic automatically calculates the precise multiplier required so the longest edge expands to 3840 pixels (standard 4K UHD) using high-precision bicubic resampling and edge enhancement, without generating synthetic AI textures."
  },
  {
    question: "What is a non-AI image enhancer, and why choose it over AI?",
    answer: "A non-AI enhancer uses mathematical resampling algorithms and unsharp masking to increase image dimensions and edge contrast without fabricating new details. Unlike generative AI upscalers, it never hallucinates artificial facial features, garbles text, turns skin waxy, or sends your sensitive photos to third-party cloud servers."
  },
  {
    question: "Can I upscale 1080p and 720p photos to 4K Ultra HD?",
    answer: "Yes. A 1080p photo (1920 × 1080) requires exactly a 2x enlargement to reach 3840 × 2160 (8.29 MP). A 720p photo (1280 × 720) scales by 3x to reach 4K. The 4K UHD preset automatically computes the exact ratio for any aspect ratio."
  },
  {
    question: "Can I upscale a PNG with a transparent background?",
    answer: "Yes. Upload your transparent PNG, choose your magnification factor or 4K mode, and export as PNG. Transparent regions are fully preserved pixel-by-pixel with no alpha fringing or edge artifacts."
  },
  {
    question: "Is this 4K image upscaler completely free?",
    answer: "Yes, 100% free with no daily limits, signups, or watermarks. Because all processing executes client-side in your web browser via the Canvas API, there are no server compute costs, queues, or credit systems."
  },
  {
    question: "Will upscaling fix a severely blurry or degraded photo?",
    answer: "Algorithmic upscaling enlarges existing pixel data and restores edge contrast through unsharp masking. It increases clarity and sharpness along high-contrast lines, but it cannot invent fine detail that was completely lost to heavy compression or severe camera blur."
  },
  {
    question: "Does upscaling change the aspect ratio?",
    answer: "No. The scale multiplier is applied uniformly across both width and height. A 3:2 landscape or 1:1 square photo retains its exact original aspect ratio and geometry."
  },
];

export default function UpscalerPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: SITE }, { name: "Image Upscaler", url: `${SITE}/upscaler` }]} />
      <WebAppSchema
        name="SquarePic - 4K Image Upscaler & Non-AI Enhancer"
        url={`${SITE}/upscaler`}
        description="Upscale PNG and JPG images to 4K resolution online free without AI. Enlarge 2x, 3x, 4x with bicubic smoothing and unsharp mask clarity."
        dateModified="2026-12-05"
      />
      <FAQPageSchema questions={questions} />
      <UpscalerTool />
      <ToolSynergyBanner current="/upscaler" />
      <ToolLinks current="/upscaler" />

      <section className="max-w-[900px] mx-auto px-4 pb-16 text-[0.9rem] text-[#8d9aaa] leading-relaxed">
        <h2 className={heading}>Compare actual 2× and 4× downloads</h2>
        <UpscaleOutputExample />

        <h2 className={heading}>How to convert an image to 4K resolution without AI</h2>
        <p>
          SquarePic lets you enlarge photos, illustrations, screenshots, and logos to 2x, 3x, 4x, or standard 4K Ultra HD (3840px) directly inside your web browser. Unlike cloud AI upscalers that send your private photos to remote GPU farms and generate artificial, waxy textures, SquarePic preserves your original photographic truth using deterministic bicubic interpolation and smart unsharp masking.
        </p>

        <ol className="list-decimal pl-5 space-y-2 mt-4">
          <li><strong>Upload your source image:</strong> Choose a clean PNG, JPEG, or WebP photo up to 30 MB.</li>
          <li><strong>Select your target scale or 4K UHD:</strong> Pick 2x, 3x, 4x, or tap <strong>4K UHD</strong> to scale the longest dimension to 3840px.</li>
          <li><strong>Tune the Non-AI Detail Enhancer:</strong> Choose between <em>Subtle</em> (natural photographic sharpness), <em>Crisp</em> (balanced edge clarity), or <em>Ultra</em> (maximum contrast for text and diagrams).</li>
          <li><strong>Preview & Export:</strong> Compare the before-and-after with the interactive split slider, then download as lossless PNG, high-res JPEG, or lightweight WebP.</li>
        </ol>
        <p className="mt-4">
          To sharpen details or adjust contrast at the original dimensions, use the{" "}
          <Link href="/photo-enhancer" className={linkStyle}>non-AI photo enhancer</Link>.
        </p>

        <h2 className={heading}>Non-AI photo enhancer vs generative AI upscalers</h2>
        <p>
          Generative AI upscalers use diffusion models to invent hallucinated details. While this can look superficially sharp on stock photos, it frequently produces unwanted side effects:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          <div className="bg-[rgba(255,255,255,0.02)] border border-[var(--accent)]/20 rounded-xl p-4">
            <h3 className="text-base font-bold text-[var(--accent)] mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
              SquarePic Non-AI Enhancer
            </h3>
            <ul className="space-y-1.5 text-[0.85rem] text-[#c4cfdb]">
              <li>✓ <strong>100% Faithful:</strong> Preserves original faces, logos, and lettering.</li>
              <li>✓ <strong>Complete Privacy:</strong> Photos never leave your device or browser.</li>
              <li>✓ <strong>Zero Waxy Artifacts:</strong> No weird plastic skin smoothing or fake teeth.</li>
              <li>✓ <strong>Unlimited & Free:</strong> No waitlists, tokens, subscriptions, or credits.</li>
              <li>✓ <strong>Alpha Transparency:</strong> PNG transparent cutouts remain 100% intact.</li>
            </ul>
          </div>

          <div className="bg-[rgba(255,255,255,0.02)] border border-white/10 rounded-xl p-4">
            <h3 className="text-base font-bold text-[#f43f5e] mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#f43f5e]" />
              Generative AI Upscalers
            </h3>
            <ul className="space-y-1.5 text-[0.85rem] text-[#8d9aaa]">
              <li>✗ <strong>Hallucinates Details:</strong> Invents fake facial hair, eyes, and background objects.</li>
              <li>✗ <strong>Scrambles Text:</strong> Distorts lettering, typography, and vector logos into gibberish.</li>
              <li>✗ <strong>Privacy Concerns:</strong> Requires uploading sensitive personal photos to third-party servers.</li>
              <li>✗ <strong>Paywalls & Queues:</strong> Requires expensive monthly subscriptions or credit packs.</li>
              <li>✗ <strong>Alters Original Art:</strong> Modifies color profiles and artistic intent.</li>
            </ul>
          </div>
        </div>

        <h2 className={heading}>4K resolution conversion & scale reference table</h2>
        <p>
          Standard 4K Ultra HD corresponds to a resolution of <strong>3840 &times; 2160 pixels</strong> (8.29 Megapixels) for 16:9 media, or 3840px on the longest dimension for other aspect ratios. Here is how common source resolutions scale into 4K:
        </p>

        <div className="overflow-x-auto mt-4">
          <table className="w-full text-[0.875rem] border-collapse">
            <caption className="text-left mb-2 text-xs text-[#8d9aaa]">Calculated output dimensions and multipliers for 4K conversion</caption>
            <thead>
              <tr className="border-b border-white/10 text-[#e6edf5]">
                <th scope="col" className="text-left py-2.5">Source Format</th>
                <th scope="col" className="text-left py-2.5">Input Dimensions</th>
                <th scope="col" className="text-left py-2.5">Multiplier</th>
                <th scope="col" className="text-left py-2.5">4K Output Dimensions</th>
                <th scope="col" className="text-left py-2.5">Output MP</th>
              </tr>
            </thead>
            <tbody>
              {[
                { source: "1080p Full HD", in: "1920 × 1080", mult: "2.0×", out: "3840 × 2160", mp: "8.29 MP (4K UHD)" },
                { source: "720p HD", in: "1280 × 720", mult: "3.0×", out: "3840 × 2160", mp: "8.29 MP (4K UHD)" },
                { source: "1440p 2K QHD", in: "2560 × 1440", mult: "1.5×", out: "3840 × 2160", mp: "8.29 MP (4K UHD)" },
                { source: "Classic 4:3 Photo", in: "1600 × 1200", mult: "2.4×", out: "3840 × 2880", mp: "11.06 MP (4K+)" },
                { source: "Square Profile / Post", in: "1000 × 1000", mult: "3.84×", out: "3840 × 3840", mp: "14.75 MP (4K)" },
                { source: "Website Banner", in: "1200 × 630", mult: "3.2×", out: "3840 × 2016", mp: "7.74 MP (4K)" },
              ].map((row) => (
                <tr key={row.source} className="border-b border-white/10">
                  <th scope="row" className="text-left py-3 font-semibold text-[#e6edf5]">{row.source}</th>
                  <td>{row.in}</td>
                  <td className="text-[var(--accent)] font-medium">{row.mult}</td>
                  <td className="text-[#e6edf5] font-semibold">{row.out}</td>
                  <td>{row.mp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4">
          Need a specific proportional size for social media or print? Use the{" "}
          <Link href="/image-size-calculator" className={linkStyle}>image size and aspect ratio calculator</Link>.
          To fit photos without unwanted letterboxing, check our{" "}
          <Link href="/guides/make-image-square-without-cropping" className={linkStyle}>square photo guide</Link>.
        </p>

        <h2 className={heading}>How the Non-AI Detail Enhancer works</h2>
        <p>
          Enlarging an image requires two distinct operations: <strong>resampling</strong> and <strong>edge sharpening</strong>.
        </p>

        <h3 className={subHeading}>1. High-Precision Bicubic Resampling</h3>
        <p>
          When you request 2x, 4x, or 4K magnification, the browser&apos;s 2D canvas context renders the source onto an enlarged coordinate matrix with high-quality bicubic interpolation. Instead of duplicating blocky pixels (nearest-neighbor), bicubic interpolation samples a 4&times;4 neighborhood of surrounding pixels to compute smooth color gradients.
        </p>

        <h3 className={subHeading}>2. Unsharp Mask Contrast Enhancement</h3>
        <p>
          Interpolation naturally softens high-frequency transitions (such as hair strands, text edges, and architectural lines). SquarePic&apos;s Non-AI Detail Enhancer applies a 3&times;3 convolution kernel to calculate the difference between the pixel and its local average, amplifying edge contrast without creating digital noise or synthetic textures.
        </p>

        <h2 className={heading}>Supported file types and browser limits</h2>
        <p>
          SquarePic accepts browser-decodable PNG, JPEG, and WebP files up to 30 MB. Output is safe up to 40 million pixels and 16,384 pixels per side. Because all operations execute locally inside client RAM, modern smartphones and laptops easily process 4K and 8K output in milliseconds.
        </p>
        <p className="mt-2">
          PNG and WebP exports preserve full transparency. When exporting to JPEG, transparent regions are filled with a clean white background.
        </p>

        <h2 className={heading}>Frequently asked questions about non-AI image upscaling</h2>
        <div className="space-y-5 mt-4">
          {questions.map((item) => (
            <div key={item.question}>
              <h3 className="font-bold text-[#e6edf5] mb-1">{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </div>

        <h2 className={heading}>Prepare your enlarged image for print or social media</h2>
        <p className="mb-3">
          Printing an enlarged photo? Read our guide on{" "}
          <Link href="/guides/how-to-enlarge-a-photo" className={linkStyle}>how to enlarge a photo for screens and printing</Link>{" "}
          to verify required DPI and viewing distance.
        </p>
        <p>
          Need to format for platforms? Check the{" "}
          <Link href="/resize/linkedin" className={linkStyle}>LinkedIn dimensions</Link> or{" "}
          <Link href="/resize/instagram" className={linkStyle}>Instagram presets</Link> before posting.
          If your upscaled file exceeds email or web upload limits, use the{" "}
          <Link href="/compressor" className={linkStyle}>free image compressor</Link> to reduce file size without losing dimensions.
        </p>

        <p className="text-base mt-8">Last updated: November 28, 2026</p>
      </section>
    </>
  );
}
