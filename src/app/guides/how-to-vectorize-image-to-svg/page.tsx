import { VectorExample } from "@/components/guides/vector-example";
import Link from "next/link";
import { RelatedGuides } from "@/components/guides/related-guides";
import { ArticleSchema, BreadcrumbSchema } from "@/components/schema-scripts";
import { TableOfContents } from "@/components/guides/table-of-contents";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";

const PATH = "/guides/how-to-vectorize-image-to-svg";
const TITLE = "How to Vectorize an Image to SVG Curves (Potrace Guide)";
const DESCRIPTION = "Turn PNGs, JPGs, and raster logos into scalable SVG paths with Potrace edge tracing, color quantization, and Bézier curve optimization.";
const link = "text-[var(--accent)] hover:underline";
const heading = "text-xl font-extrabold text-[#e6edf5] mt-8 mb-3";

export const metadata = pageMetadata({
  title: "How to Vectorize an Image to SVG With Potrace",
  description: DESCRIPTION,
  path: PATH,
  image: "/og/og-home.png",
  article: true,
  publishedTime: "2026-11-28", modifiedTime: "2026-12-12",
});

export default function VectorizeImageGuide() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Guides", url: `${SITE_URL}/guides` },
          { name: "Vectorize Image to SVG", url: `${SITE_URL}${PATH}` },
        ]}
      />
      <ArticleSchema
        title={TITLE}
        description={DESCRIPTION}
        url={`${SITE_URL}${PATH}`}
        imageUrl={`${SITE_URL}/og/og-home.png`}
        datePublished="2026-11-28"
        dateModified="2026-12-12"
        authorName="SevenOneLabs"
        authorUrl={`${SITE_URL}/author/sevenonelabs`}
      />
      <article className="max-w-[680px] w-full mx-auto px-4 py-8 text-base text-[#8d9aaa] leading-relaxed">
        <Link href="/guides" className={`inline-flex min-h-11 items-center ${link}`}>
          &larr; All guides
        </Link>
        <h1 className="text-[1.8rem] font-extrabold text-[#e6edf5] tracking-tight mt-4 mb-3">
          {TITLE}
        </h1>
        <p className="mb-6">
          Published November 28, 2026 · Updated December 12, 2026 · By <Link href="/author/sevenonelabs" className={link}>SevenOneLabs</Link>
        </p>

        <p className="mb-6">
          Have you ever needed to print a company logo on a large banner, laser-cut a custom stencil, or embed a website icon on a high-DPI retina display, only to discover the source file is a tiny, pixelated PNG?
        </p>
        <p className="mb-6">
          Vectorizing (or tracing) converts static pixel grids into <strong>mathematical Bezier curves</strong>. In this guide, you will learn how the Potrace vector engine works, which graphics vectorize best, and how to convert raster images into clean SVG vectors directly in your browser.
        </p>

        <TableOfContents
          items={[
            { id: "what-is-vectorization", label: "What Is Vectorization (Raster to Vector)?", level: 2 },
            { id: "how-potrace-works", label: "How the Potrace Algorithm Traces Curves", level: 2 },
            { id: "monochrome-vs-color", label: "Silhouette vs Multi-Color Quantization", level: 2 },
            { id: "best-image-types", label: "Which Images Vectorize Best?", level: 2 },
            { id: "fine-tuning-parameters", label: "Fine-Tuning Thresholds and Curve Smoothness", level: 2 },
            { id: "how-to-vectorize", label: "How to Vectorize an Image Free with SquarePic", level: 2 },
          ]}
        />

        <h2 id="what-is-vectorization" className={heading}>What Is Vectorization (Raster to Vector)?</h2>
        <p className="mb-4">
          A raster image (JPEG, PNG, WebP) is a grid of colored pixels. When enlarged, individual pixels become visible as jagged squares (pixelation).
        </p>
        <p className="mb-4">
          An SVG vector file contains mathematical coordinate instructions: <em>&quot;Start at point (10, 20), draw a cubic Bezier curve to (50, 80) with control handles at (30, 40), then fill with black.&quot;</em> Because the computer calculates the curves dynamically on render, an SVG looks razor-sharp whether viewed at 16×16 pixels or printed across a 50-foot billboard.
        </p>

        <h2 id="how-potrace-works" className={heading}>How the Potrace Algorithm Traces Curves</h2>
        <p className="mb-4">
          Potrace, developed by mathematician Peter Selinger, is the gold standard for bitmap vector tracing. The process occurs in four phases:
        </p>
        <ol className="list-decimal pl-5 space-y-2 mb-6">
          <li><strong>Binarization (Otsu Threshold):</strong> Converts colored pixels into pure foreground and background layers.</li>
          <li><strong>Polygon Boundary Detection:</strong> Traverses pixel edges to discover closed loop paths and interior holes.</li>
          <li><strong>Polygon Optimization:</strong> Reduces thousands of jagged pixel steps into clean polygon vertices.</li>
          <li><strong>Bezier Curve Fitting:</strong> Calculates optimal smooth cubic splines and corners with minimal anchor points.</li>
        </ol>

        <h2 id="monochrome-vs-color" className={heading}>Silhouette vs Multi-Color Quantization</h2>
        <p className="mb-4">
          Standard Potrace is binary (monochrome). However, SquarePic integrates <strong>Median-Cut Color Quantization</strong> to extend vector tracing to multi-color illustrations:
        </p>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li><strong>Silhouette / B&W Mode:</strong> Best for signatures, vinyl cutter decals, laser engraving, stamps, and high-contrast logos.</li>
          <li><strong>Multi-Color Mode:</strong> Segments the raster image into 2, 4, 8, or 16 dominant palette colors. Each color layer is independently traced into a dedicated SVG path preserving its true hue.</li>
        </ul>

        <h2 id="best-image-types" className={heading}>Which Images Vectorize Best?</h2>
        <p className="mb-4">
          Vectorization delivers extraordinary results for graphics with defined edges:
        </p>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li><strong>Logos and Brand Marks:</strong> Perfect for recreating lost vector assets from raster scans.</li>
          <li><strong>Signatures and Calligraphy:</strong> Digitize handwritten signatures for PDF contracts or document stamps.</li>
          <li><strong>Icons and Badges:</strong> Generate ultra-lightweight SVG code for website design systems.</li>
          <li><strong>Stencils and Decals:</strong> Ready for Cricut cutters, laser engravers, vinyl plotters, and CNC machines.</li>
        </ul>

        <h2 id="fine-tuning-parameters" className={heading}>Fine-Tuning Thresholds and Curve Smoothness</h2>
        <p className="mb-4">
          In SquarePic&apos;s SVG Vectorizer, you can fine-tune several key parameters:
        </p>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li><strong>Brightness Threshold:</strong> Controls where the cutoff between foreground and background lies. Lower values produce thinner lines; higher values produce bolder silhouettes.</li>
          <li><strong>Despeckle / Turdsize:</strong> Suppresses stray dust and compression artifacts smaller than the specified pixel radius.</li>
          <li><strong>Corner Smoothness (Alphamax):</strong> Controls whether sharp corners are preserved (0.1) or rounded into flowing arcs (1.3).</li>
        </ul>

        <h2 id="how-to-vectorize" className={heading}>How to Vectorize an Image Free with SquarePic</h2>
        <ol className="list-decimal pl-5 space-y-2 mb-6">
          <li>Open the free <Link href="/image-to-svg" className={link}>SVG Vectorizer</Link>.</li>
          <li>Upload your PNG, JPG, or WebP image.</li>
          <li>Select a preset like <em>Logo & Badge</em> or switch to <em>Multi-Color Palette</em>.</li>
          <li>Adjust the threshold slider while inspecting the live vector preview.</li>
          <li>Click <em>Download SVG Vector File</em>, export a <em>4K PNG</em>, or click <em>Copy SVG Code</em> / <em>React JSX</em> to paste directly into your workflow.</li>
        </ol>

        <VectorExample />
        <RelatedGuides current={PATH} />
      </article>
    </>
  );
}
