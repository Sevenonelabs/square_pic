import { OutputExample } from "@/components/guides/output-example";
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
const heading = "text-xl font-extrabold text-[var(--text-primary)] mt-8 mb-3";

const VECTOR_EAGLE_FILES = [
  { src: "/examples/guides/vector-eagle-source.png", label: "Raster PNG (512 × 512)", width: 512, height: 512, size: "45.6 KiB", alt: "Black-and-white eagle emblem stored as a 512 by 512 raster PNG" },
  { src: "/examples/guides/vector-eagle-traced.svg", label: "Traced SVG (Potrace)", width: 512, height: 512, size: "4.0 KiB", alt: "Same eagle emblem traced into smooth scalable SVG Bézier paths by Potrace" },
];

export const metadata = pageMetadata({
  title: "How to Vectorize an Image to SVG With Potrace",
  description: DESCRIPTION,
  path: PATH,
  image: "/og/og-home.png",
  article: true,
  publishedTime: "2026-11-28", modifiedTime: "2026-12-26",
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
            { id: "prepare-source", label: "Preparing a raster image before tracing", level: 2 },
            { id: "checking-output", label: "Checking the SVG output and its limits", level: 2 },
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
          Potrace, created by Peter Selinger, traces raster bitmaps into smooth vector outlines in four steps:
        </p>
        <ol className="list-decimal pl-5 space-y-2 mb-6">
          <li><strong>Binarization (Otsu Threshold):</strong> Converts colored pixels into pure foreground and background layers.</li>
          <li><strong>Polygon Boundary Detection:</strong> Traverses pixel edges to discover closed loop paths and interior holes.</li>
          <li><strong>Polygon Optimization:</strong> Reduces thousands of jagged pixel steps into clean polygon vertices.</li>
          <li><strong>Bezier Curve Fitting:</strong> Calculates optimal smooth cubic splines and corners with minimal anchor points.</li>
        </ol>
        <OutputExample files={VECTOR_EAGLE_FILES} showTransparency>
          SquarePic&apos;s built-in <strong>Eagle</strong> sample traced with <strong>Monochrome</strong> mode, Auto Otsu threshold, despeckle <code>2</code>, and alphamax <code>1.0</code>. The resulting SVG cuts file size from <strong>45.6 KiB</strong> to <strong>4.0 KiB</strong> (over 11× smaller) and scales crisply to any print size.{" "}
          <Link href="/image-to-svg" className={link}>Try tracing it in the SVG Vectorizer</Link>.
        </OutputExample>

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
          Tracing works best on graphics with clear edges and flat colors:
        </p>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li><strong>Logos and Brand Marks:</strong> Perfect for recreating lost vector assets from raster scans.</li>
          <li><strong>Signatures and Calligraphy:</strong> Digitize handwritten signatures for PDF contracts or document stamps.</li>
          <li><strong>Icons and Badges:</strong> Generate ultra-lightweight SVG code for website design systems.</li>
          <li><strong>Stencils and Decals:</strong> Ready for Cricut cutters, laser engravers, vinyl plotters, and CNC machines.</li>
        </ul>

        <h2 id="fine-tuning-parameters" className={heading}>Presets and tracing parameters</h2>
        <p className="mb-4">
          Start with one of the five built-in presets in SquarePic&apos;s SVG Vectorizer, then adjust individual sliders if needed:
        </p>
        <div className="overflow-x-auto mb-5">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="text-left mb-2 font-semibold text-[var(--text-primary)]">SquarePic SVG Vectorizer preset profiles</caption>
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th scope="col" className="py-2 pr-3">Preset</th>
                <th scope="col" className="py-2 pr-3">Mode</th>
                <th scope="col" className="py-2 pr-3">Threshold</th>
                <th scope="col" className="py-2 pr-3">Despeckle</th>
                <th scope="col" className="py-2">Alphamax</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Logo & Badge", "Monochrome", "Auto (Otsu)", "2", "1.0"],
                ["Clean Silhouette", "Monochrome", "Auto (Otsu)", "5", "1.25"],
                ["Detailed Line Art", "Monochrome", "120", "1", "0.5"],
                ["4-Tone Poster", "Color (4)", "Auto (Otsu)", "2", "1.0"],
                ["Vibrant Illustration", "Color (8)", "Auto (Otsu)", "3", "1.1"],
              ].map(([name, mode, thr, turd, alpha]) => (
                <tr key={name} className="border-b border-[var(--border-subtle)]">
                  <th scope="row" className="py-2 pr-3 font-semibold text-[var(--text-primary)]">{name}</th>
                  <td className="py-2 pr-3">{mode}</td>
                  <td className="py-2 pr-3">{thr}</td>
                  <td className="py-2 pr-3">{turd}</td>
                  <td className="py-2">{alpha}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="list-disc pl-5 space-y-2 mb-6">
          <li><strong>Brightness threshold (0 to 255 or Auto Otsu):</strong> Lower values produce thinner lines; higher values make silhouettes bolder.</li>
          <li><strong>Despeckle / Turdsize (0 to 100):</strong> Filters out dust specks and compression noise smaller than the chosen radius.</li>
          <li><strong>Corner smoothness / Alphamax (0.0 to 1.34):</strong> Lower values keep sharp corners; higher values round corners into smooth arcs.</li>
        </ul>

        <h2 id="how-to-vectorize" className={heading}>How to Vectorize an Image Free with SquarePic</h2>
        <ol className="list-decimal pl-5 space-y-2 mb-6">
          <li>Open the free <Link href="/image-to-svg" className={link}>SVG Vectorizer</Link>.</li>
          <li>Upload your PNG, JPG, or WebP image.</li>
          <li>Select a preset like <em>Logo & Badge</em> or switch to <em>Multi-Color Palette</em>.</li>
          <li>Adjust the threshold slider while inspecting the live vector preview.</li>
          <li>Click <em>Download SVG Vector File</em>, export a <em>4K PNG</em>, or click <em>Copy SVG Code</em> / <em>React JSX</em> to paste directly into your workflow.</li>
        </ol>

        <h2 id="prepare-source" className={heading}>Preparing a raster image before tracing</h2>
        <p className="mb-4">
          Tracing quality depends heavily on the source. Start with the largest and cleanest version of the graphic you have. A small 200-pixel logo that looks acceptable on a web page can produce wobbly outlines once enlarged, because Potrace follows the jaggies around each pixel. If you only have a small file, consider extracting just the relevant region with the <Link href="/cropper" className={link}>cropper</Link> so the tracer spends its detail on the mark itself.
        </p>
        <p className="mb-4">
          Backgrounds cause trouble. A logo photographed or screenshotted from a colored slide should be isolated first, ideally on a plain white background with clear contrast. For monochrome tracing, remove shadows and gradients if possible; soft shadows become blobs of thresholded black unless you raise the brightness threshold carefully. For photographs with continuous tones, automatic tracing rarely produces a useful SVG: it creates hundreds of tiny shapes that look like a paint-by-numbers poster and the file can end up larger than the original JPEG. Vectorization works best for flat artwork, lettering, silhouettes and simple geometric marks.
        </p>
        <p className="mb-4">
          Upscaling a source before tracing is not always the fix, but a carefully enlarged image with smooth edges can give Potrace a cleaner boundary to follow. Keep in mind that enlarging cannot invent missing corners or restore a blurred logo. If the original artwork was sharp but small, a modest enlargement using the <Link href="/upscaler" className={link}>upscaler</Link> or pixel-perfect scaling for pixel art may help. For noisy scanned signatures, apply the <Link href="/guides/how-to-sharpen-blurry-photos" className={link}>sharpening guide</Link> or check for a higher-resolution scan first.
        </p>

        <h2 id="checking-output" className={heading}>Checking the SVG output and its limits</h2>
        <p className="mb-4">
          After exporting, open the SVG in a browser and zoom in to several hundred percent. Check curves for unwanted bumps, straight edges for extra anchor points and closed letters for holes that should stay transparent. Compare the traced preview with the original side by side. In multi-color mode, inspect each palette color separately: reducing a photo or gradient to 8 or 16 colors will band smooth transitions, and increasing the palette raises path count and file size.
        </p>
        <p className="mb-4">
          The SVG is made of paths, not a live filter, so stray specks, merged counter shapes and rounded corners are difficult to repair afterward with simple sliders. Try a smaller despeckle value to keep small details, or a larger one to remove noise, and re-trace rather than editing dozens of nodes by hand. For a clean logo, a low node count is a good sign; a very large path count usually means the source contains texture or noise that the tracer is treating as detail.
        </p>
        <p className="mb-4">
          Test the SVG at the sizes you actually plan to use: a 24-pixel navigation icon, a 512-pixel app icon and a large print. Thin strokes that disappear at tiny sizes or heavy shapes that close up at small sizes need design adjustments in the source artwork. Before publishing, confirm your usage rights for the original image and any logo or character it contains. A vector copy does not change copyright. If the graphic is a pixel-art sprite that should keep crisp square pixels rather than smooth curves, the <Link href="/guides/how-to-upscale-pixel-art" className={link}>pixel art scaling guide</Link> is the better route.
        </p>

        <RelatedGuides current={PATH} />
      </article>
    </>
  );
}
