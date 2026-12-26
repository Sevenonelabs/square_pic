import { pageMetadata } from "@/lib/seo";
import { VectorizerTool } from "@/components/vectorizer/vectorizer-tool";
import { BreadcrumbSchema, WebAppSchema } from "@/components/schema-scripts";
import { SITE_URL as SITE } from "@/lib/constants";
import { ToolLinks } from "@/components/layout/tool-links";
import { ToolSynergyBanner } from "@/components/layout/tool-synergy-banner";
import { VectorExample } from "@/components/guides/vector-example";

export const metadata = pageMetadata({
  title: "SVG Vectorizer: Convert Images to SVG Online",
  description: "Convert PNG, JPG, and other raster images to scalable SVGs with Potrace curve tracing and multicolor layers. Files stay in your browser.",
  path: "/image-to-svg",
  image: "/og/og-home.png",
});

const heading = "text-[1.25rem] font-extrabold text-[var(--text-primary)] mt-10 mb-3";
const codeBlock = "bg-black/50 border border-[var(--border)] rounded-xl p-3.5 font-mono text-xs text-[var(--text-secondary)] overflow-x-auto my-3";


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
        dateModified="2026-12-12"
      />

      <VectorizerTool />

      <ToolSynergyBanner current="/image-to-svg" />

      <ToolLinks current="/image-to-svg" />

      <section className="w-full min-w-0 max-w-[900px] mx-auto px-4 pb-16 text-[0.9rem] text-[var(--text-tertiary)] leading-relaxed">
        <h2 className={heading}>Compare a PNG logo and its traced SVG</h2>
        <VectorExample />

        <h2 className={heading}>Why Convert Raster Images to Scalable SVG Vectors?</h2>
        <p>
          Raster images (JPEG, PNG, WebP) store graphics as a fixed rectangular grid of colored pixels. When you zoom in or print a low-resolution raster logo on a large poster or merchandise, those pixels stretch into blurry blocks and jagged edges.
        </p>
        <p className="mt-3">
          In contrast, <strong>Scalable Vector Graphics (SVG)</strong> store artwork as mathematical formulas describing points, lines, and cubic Bezier curves (`C x1 y1, x2 y2, x y`). Because vectors are calculated mathematically by the renderer, they can scale to any resolution—from a tiny 16px favicon to a 100-foot stadium billboard—without ever losing crispness, while maintaining tiny file sizes under 20 KB.
        </p>

        {/* Raster vs Vector Table */}
        <h2 className={heading}>Raster vs. Vector Graphics: Key Differences</h2>
        <div className="overflow-x-auto my-4 border border-[var(--border)] rounded-xl">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[var(--hover)] border-b border-[var(--border)] text-[var(--text-primary)]">
                <th className="p-3 font-bold">Feature</th>
                <th className="p-3 font-bold">Raster (PNG, JPG, WebP)</th>
                <th className="p-3 font-bold">Vector (SVG)</th>
                <th className="p-3 font-bold">Winner</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              <tr>
                <td className="p-3 font-semibold text-[var(--text-primary)]">Scalability</td>
                <td className="p-3">Pixelates & blurs when enlarged</td>
                <td className="p-3 text-[var(--accent)] font-semibold">Infinite resolution at any size</td>
                <td className="p-3 font-bold text-[var(--success)]">Vector (SVG)</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[var(--text-primary)]">File Size</td>
                <td className="p-3">Scales with pixel count (500 KB - 5 MB)</td>
                <td className="p-3 text-[var(--accent)] font-semibold">Based on curve count (typically 5 - 50 KB)</td>
                <td className="p-3 font-bold text-[var(--success)]">Vector (SVG)</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[var(--text-primary)]">Design Tool Editability</td>
                <td className="p-3">Requires pixel repainting</td>
                <td className="p-3 text-[var(--accent)] font-semibold">Editable anchor points in Figma & Illustrator</td>
                <td className="p-3 font-bold text-[var(--success)]">Vector (SVG)</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[var(--text-primary)]">Photographic Detail</td>
                <td className="p-3 text-[var(--accent)] font-semibold">Rich continuous camera color gradations</td>
                <td className="p-3">Requires heavy multi-layer posterization</td>
                <td className="p-3 font-bold text-blue-400">Raster (PNG/JPG)</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[var(--text-primary)]">Physical Manufacturing</td>
                <td className="p-3">Incompatible with cutters & plotters</td>
                <td className="p-3 text-[var(--accent)] font-semibold">Ready for CNC, laser engraving & vinyl cutting</td>
                <td className="p-3 font-bold text-[var(--success)]">Vector (SVG)</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Integration Code Snippets */}
        <h2 className={heading}>How to Use Exported SVGs in Modern Tech Stacks</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-xl p-4">
            <h3 className="font-bold text-[var(--text-primary)] text-sm mb-1">⚛️ React & Next.js Component</h3>
            <p className="text-xs text-[var(--text-tertiary)] mb-2">Use the Copy React JSX button to paste directly into your icon library:</p>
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

          <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-xl p-4">
            <h3 className="font-bold text-[var(--text-primary)] text-sm mb-1">🎨 Figma & Adobe Illustrator</h3>
            <p className="text-xs text-[var(--text-tertiary)] mb-2">Seamless vector import into design systems:</p>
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
