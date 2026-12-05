import { pageMetadata } from "@/lib/seo";
import { VectorizerTool } from "@/components/vectorizer/vectorizer-tool";
import { BreadcrumbSchema, WebAppSchema, FAQPageSchema } from "@/components/schema-scripts";
import { SITE_URL as SITE } from "@/lib/constants";
import { ToolLinks } from "@/components/layout/tool-links";
import { ToolSynergyBanner } from "@/components/layout/tool-synergy-banner";
import { OutputExample } from "@/components/guides/output-example";

export const metadata = pageMetadata({
  title: "SVG Vectorizer: Convert Images to SVG Online",
  description: "Convert PNG, JPG, and other raster images to scalable SVGs with Potrace curve tracing and multicolor layers. Files stay in your browser.",
  path: "/image-to-svg",
  image: "/og/og-home.png",
});

const heading = "text-[1.25rem] font-extrabold text-[#e6edf5] mt-10 mb-3";
const codeBlock = "bg-black/50 border border-white/10 rounded-xl p-3.5 font-mono text-xs text-[#c4cfdb] overflow-x-auto my-3";

const exampleFiles = [
  { src: "/examples/vector-mountain-source.png", label: "Source PNG", width: 512, height: 512, size: "34.1 KB", alt: "Original black-and-white mountain logo made of raster pixels" },
  { src: "/examples/vector-mountain-traced.svg", label: "Traced SVG", width: 512, height: 512, size: "4.3 KB", alt: "The same mountain logo traced as an SVG path" },
];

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
    question: "How does multi-color vectorization work?",
    answer: "SquarePic applies Median-Cut color quantization to segment the image into 2, 4, 8, or 16 dominant palette colors. Each color layer is traced independently into smooth SVG paths with its true hexadecimal color, producing multi-layered vector graphics.",
  },
  {
    question: "Can I open the exported SVG in Adobe Illustrator, Figma, or Inkscape?",
    answer: "Yes. SquarePic outputs 100% standard W3C compliant SVG files containing `<path>` and `viewBox` coordinates. You can import them directly into Adobe Illustrator, Figma, CorelDRAW, Inkscape, or embed them into HTML/CSS web code.",
  },
  {
    question: "Can I export high-res PNG rasters from the vector?",
    answer: "Yes. In addition to downloading standard SVG files, you can export a 4K (3840px) high-resolution PNG rasterized directly from the clean vector curves for print and presentation needs.",
  },
  {
    question: "Is my artwork uploaded to any remote server or cloud?",
    answer: "Never. All edge tracing, Otsu thresholding, color quantization, and Bezier curve fitting occur entirely inside your browser using client-side JavaScript. Your intellectual property, proprietary logos, and private sketches never leave your machine.",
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
        description="Convert raster PNG and JPG images into scalable SVG vectors using the Potrace algorithm with customizable threshold, smoothing, and multi-color palette layers."
        dateModified="2026-12-05"
      />
      <FAQPageSchema questions={questions} />

      <VectorizerTool />

      <ToolSynergyBanner current="/image-to-svg" />

      <ToolLinks current="/image-to-svg" />

      <section className="w-full min-w-0 max-w-[900px] mx-auto px-4 pb-16 text-[0.9rem] text-[#8d9aaa] leading-relaxed">
        <h2 className={heading}>Compare a PNG logo and its traced SVG</h2>
        <OutputExample files={exampleFiles} showTransparency>
          Select <strong>Mountain (B&amp;W)</strong> in the tool to reproduce this export with <strong>Monochrome</strong> and the default <strong>Auto</strong> threshold.
          The export represents the logo with one editable SVG path. The checkerboard shows where the trace left the background transparent. Zoom in on the ridgeline in both files to compare the edges.
          Use this approach for high-contrast logos and line art. Keep photos as raster images to preserve smooth gradients and fine texture.
        </OutputExample>

        <h2 className={heading}>Why Convert Raster Images to Scalable SVG Vectors?</h2>
        <p>
          Raster images (JPEG, PNG, WebP) store graphics as a fixed rectangular grid of colored pixels. When you zoom in or print a low-resolution raster logo on a large poster or merchandise, those pixels stretch into blurry blocks and jagged edges.
        </p>
        <p className="mt-3">
          In contrast, <strong>Scalable Vector Graphics (SVG)</strong> store artwork as mathematical formulas describing points, lines, and cubic Bezier curves (`C x1 y1, x2 y2, x y`). Because vectors are calculated mathematically by the renderer, they can scale to any resolution—from a tiny 16px favicon to a 100-foot stadium billboard—without ever losing crispness, while maintaining tiny file sizes under 20 KB.
        </p>

        {/* Raster vs Vector Table */}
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

        {/* Integration Code Snippets */}
        <h2 className={heading}>How to Use Exported SVGs in Modern Tech Stacks</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          <div className="bg-white/[0.02] border border-white/10 rounded-xl p-4">
            <h3 className="font-bold text-[#e6edf5] text-sm mb-1">⚛️ React & Next.js Component</h3>
            <p className="text-xs text-[#8d9aaa] mb-2">Use the Copy React JSX button to paste directly into your icon library:</p>
            <div className={codeBlock}>
              export function LogoIcon(props) &#123;<br />
              &nbsp;&nbsp;return (<br />
              &nbsp;&nbsp;&nbsp;&nbsp;&lt;svg viewBox=&quot;0 0 512 512&quot; &#123;...props&#125;&gt;<br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;path fill=&quot;currentColor&quot; d=&quot;...&quot; /&gt;<br />
              &nbsp;&nbsp;&nbsp;&nbsp;&lt;/svg&gt;<br />
              &nbsp;&nbsp;);<br />
              &#125;
            </div>
          </div>

          <div className="bg-white/[0.02] border border-white/10 rounded-xl p-4">
            <h3 className="font-bold text-[#e6edf5] text-sm mb-1">🎨 Figma & Adobe Illustrator</h3>
            <p className="text-xs text-[#8d9aaa] mb-2">Seamless vector import into design systems:</p>
            <div className={codeBlock}>
              1. Download .svg or click &apos;Copy SVG Code&apos;<br />
              2. Open Figma or Illustrator canvas<br />
              3. Press Cmd+V / Ctrl+V to paste vector paths<br />
              4. Edit individual Bezier anchor handles
            </div>
          </div>
        </div>

        <h2 className={heading}>Step-by-Step: How to Vectorize Any Image to SVG</h2>
        <ol className="list-decimal pl-5 space-y-2 mt-3">
          <li><strong>Upload your image:</strong> Drag and drop any logo, icon, sketch, or drawing (PNG, JPG, WebP).</li>
          <li><strong>Select a Tracing Preset:</strong> Choose <em>Logo & Badge</em> for standard marks, <em>Clean Silhouette</em> for vinyl cutting, or <em>Vibrant Illustration</em> for multi-color layers.</li>
          <li><strong>Tune Contrast & Smoothness:</strong> Adjust the brightness threshold and corner smoothness slider to capture fine details while filtering stray compression artifacts.</li>
          <li><strong>Inspect Paths & Layers:</strong> Review the path node counts and individual color layers in the specs bar.</li>
          <li><strong>Download or Copy:</strong> Click <em>Download SVG Vector File</em>, export a <em>4K High-Res PNG</em>, or click <em>Copy SVG Code</em> / <em>React JSX</em> to paste directly into your workflow.</li>
        </ol>
      </section>
    </>
  );
}
