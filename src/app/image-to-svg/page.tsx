import { pageMetadata } from "@/lib/seo";
import { VectorizerTool } from "@/components/vectorizer/vectorizer-tool";
import { BreadcrumbSchema, WebAppSchema, FAQPageSchema } from "@/components/schema-scripts";
import { SITE_URL as SITE } from "@/lib/constants";
import { ToolLinks } from "@/components/layout/tool-links";
import { ToolSynergyBanner } from "@/components/layout/tool-synergy-banner";

export const metadata = pageMetadata({
  title: "SVG Vectorizer: Convert Image to SVG Vector",
  description: "Convert PNG, JPG, and raster images into clean scalable SVG vector graphics free online. Pure client-side Potrace curve tracing with zero server uploads.",
  path: "/image-to-svg",
  image: "/og/og-home.png",
});

const heading = "text-[1.25rem] font-extrabold text-[#e6edf5] mt-10 mb-3";

const questions = [
  {
    question: "What is an SVG vectorizer and how does it work?",
    answer: "An SVG vectorizer (or raster-to-vector tracer) converts bitmap pixel grids (PNG, JPG, WebP) into mathematical Bezier curve paths. Using the open-source Potrace algorithm, it detects high-contrast edges and fits optimal cubic splines so the graphic can be scaled infinitely to billboard sizes without pixelation.",
  },
  {
    question: "What types of images vectorize best?",
    answer: "Logos, black-and-white silhouettes, icons, line art, company marks, signatures, stamps, and geometric graphics vectorize with pinpoint accuracy. Complex photographic images with subtle gradients will be converted into posterized artistic shapes.",
  },
  {
    question: "What is the Potrace algorithm?",
    answer: "Potrace is the industry-standard vectorization algorithm developed by Peter Selinger. It analyzes a binary bitmap, extracts polygonal path boundaries, and optimizes them into minimal, smooth Bezier curves with adjustable corner smoothness and speckle suppression.",
  },
  {
    question: "How do I choose between Silhouette and Posterized Color modes?",
    answer: "Use Silhouette / Monochrome for single-color logos, signatures, stencils, laser engraving, and vinyl cutting. Use Posterized Color when your artwork contains multiple distinct color layers (such as 4 to 16 shade illustrations or comic art).",
  },
  {
    question: "Can I open the exported SVG in Adobe Illustrator, Figma, or Inkscape?",
    answer: "Yes. SquarePic outputs 100% standard W3C compliant SVG files containing `<path>` and `viewBox` coordinates. You can import them directly into Adobe Illustrator, Figma, CorelDRAW, Inkscape, or embed them into HTML/CSS web code.",
  },
  {
    question: "Is my artwork uploaded to any remote server or cloud?",
    answer: "Never. All edge tracing, Otsu thresholding, and Bezier curve fitting occur entirely inside your browser using client-side JavaScript. Your intellectual property, proprietary logos, and private sketches never leave your machine.",
  },
];

export default function ImageToSvgPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE },
          { name: "SVG Vectorizer", url: `${SITE}/image-to-svg` },
        ]}
      />
      <WebAppSchema
        name="SquarePic - SVG Vectorizer & Image to Vector"
        url={`${SITE}/image-to-svg`}
        description="Convert raster PNG and JPG images into scalable SVG vectors using the Potrace algorithm with customizable threshold, smoothing, and color layers."
        dateModified="2026-11-28"
      />
      <FAQPageSchema questions={questions} />

      <VectorizerTool />

      <ToolSynergyBanner current="/image-to-svg" />

      <ToolLinks current="/image-to-svg" />

      <section className="max-w-[900px] mx-auto px-4 pb-16 text-[0.9rem] text-[#8d9aaa] leading-relaxed">
        <h2 className={heading}>Why Convert Raster Images to Scalable SVG Vectors?</h2>
        <p>
          Raster images (JPEG, PNG, GIF) store graphics as a fixed rectangular grid of colored pixels. When you zoom in or print a low-resolution raster logo on a large poster or merchandise, those pixels stretch into blurry blocks and jagged edges.
        </p>
        <p className="mt-3">
          In contrast, <strong>Scalable Vector Graphics (SVG)</strong> store artwork as mathematical formulas describing points, lines, and cubic Bezier curves (`C x1 y1, x2 y2, x y`). Because vectors are calculated mathematically by the renderer, they can scale to any resolution—from a tiny 16px favicon to a 100-foot stadium billboard—without ever losing crispness, while maintaining tiny file sizes under 20 KB.
        </p>

        <h2 className={heading}>Raster vs. Vector Graphics: Key Differences</h2>
        <div className="overflow-x-auto my-4 border border-white/10 rounded-xl">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-white/5 border-b border-white/10 text-[#e6edf5]">
                <th className="p-3 font-bold">Feature</th>
                <th className="p-3 font-bold">Raster (PNG, JPG, WebP)</th>
                <th className="p-3 font-bold">Vector (SVG)</th>
                <th className="p-3 font-bold">Winner</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <tr>
                <td className="p-3 font-semibold text-[#e6edf5]">Scalability</td>
                <td className="p-3">Pixelates & blurs when enlarged</td>
                <td className="p-3 text-[var(--accent)] font-semibold">Infinite resolution at any size</td>
                <td className="p-3 font-bold text-emerald-400">Vector (SVG)</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#e6edf5]">File Size</td>
                <td className="p-3">Scales with pixel count (500 KB - 5 MB)</td>
                <td className="p-3 text-[var(--accent)] font-semibold">Based on curve count (typically 5 - 50 KB)</td>
                <td className="p-3 font-bold text-emerald-400">Vector (SVG)</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#e6edf5]">Design Tool Editability</td>
                <td className="p-3">Requires pixel repainting</td>
                <td className="p-3 text-[var(--accent)] font-semibold">Editable anchor points in Figma & Illustrator</td>
                <td className="p-3 font-bold text-emerald-400">Vector (SVG)</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#e6edf5]">Photographic Detail</td>
                <td className="p-3 text-[var(--accent)] font-semibold">Rich continuous camera color gradations</td>
                <td className="p-3">Requires heavy multi-layer posterization</td>
                <td className="p-3 font-bold text-blue-400">Raster (PNG/JPG)</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[#e6edf5]">Physical Manufacturing</td>
                <td className="p-3">Incompatible with cutters & plotters</td>
                <td className="p-3 text-[var(--accent)] font-semibold">Ready for CNC, laser engraving & vinyl cutting</td>
                <td className="p-3 font-bold text-emerald-400">Vector (SVG)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className={heading}>Step-by-Step: How to Vectorize Any Image to SVG</h2>
        <ol className="list-decimal pl-5 space-y-2 mt-3">
          <li><strong>Upload your image:</strong> Drag and drop any logo, icon, sketch, or drawing (PNG, JPG, WebP).</li>
          <li><strong>Select Tracing Mode:</strong> Choose <em>Silhouette / B&W</em> for crisp single-color vectorization, or <em>Posterized Color</em> for multi-shade artwork.</li>
          <li><strong>Tune Contrast & Smoothness:</strong> Adjust the brightness threshold and corner smoothness slider to capture fine details while filtering stray compression artifacts.</li>
          <li><strong>Download or Copy:</strong> Click <em>Download SVG Vector File</em> to save the standard SVG, or click <em>Copy SVG Code</em> to paste directly into Figma or React.</li>
        </ol>
      </section>
    </>
  );
}
