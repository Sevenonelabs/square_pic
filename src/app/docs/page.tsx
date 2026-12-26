import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightIcon,
  CompassIcon,
  FileImageIcon,
  GaugeIcon,
  ImagesIcon,
  LockKeyIcon,
  ShieldCheckIcon,
  SlidersHorizontalIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react/dist/ssr";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL as SITE } from "@/lib/constants";
import { BreadcrumbSchema, JsonLd } from "@/components/schema-scripts";
import { getDocsByCategory, TOOL_DOCS } from "@/data/tool-docs";
import { DocsIndexClient } from "@/components/docs/docs-index-client";
import { ToolIconByHref } from "@/components/tool-glyph";

const DESCRIPTION =
  "Complete documentation for all 14 SquarePic browser image tools: how each tool works, supported formats, controls, and step-by-step usage.";

export const metadata: Metadata = pageMetadata({
  title: "Tool Documentation",
  description: DESCRIPTION,
  path: "/docs",
});

const WORKFLOW_MATRIX = [
  {
    goal: "Make a photo 1:1 square without cropping",
    docHref: "/docs/square-image",
    toolHref: "/",
    toolName: "Square Image Maker",
    output: "PNG, JPEG, WebP",
  },
  {
    goal: "Calculate ratio, proportional size, or 300 PPI print inches",
    docHref: "/docs/image-size-calculator",
    toolHref: "/image-size-calculator",
    toolName: "Image Size Calculator",
    output: "Calculations & presets",
  },
  {
    goal: "Hit an exact KB or MB upload limit",
    docHref: "/docs/image-compressor",
    toolHref: "/compressor",
    toolName: "Image Compressor",
    output: "JPEG, WebP",
  },
  {
    goal: "Convert WebP, PNG, JPG, or build a 256×256 ICO favicon",
    docHref: "/docs/image-converter",
    toolHref: "/converter",
    toolName: "Image Converter",
    output: "PNG, JPEG, WebP, ICO",
  },
  {
    goal: "Tag 300 DPI print metadata and check print sizes",
    docHref: "/docs/300-dpi-converter",
    toolHref: "/dpi-converter",
    toolName: "300 DPI Converter",
    output: "PNG, JPEG (300 DPI)",
  },
  {
    goal: "Trace a raster logo or sketch into vector curves",
    docHref: "/docs/svg-vectorizer",
    toolHref: "/image-to-svg",
    toolName: "SVG Vectorizer",
    output: "SVG, 4K PNG, React JSX",
  },
  {
    goal: "Fix blurry scans or soft-focus photos",
    docHref: "/docs/sharpen-image",
    toolHref: "/sharpen-image",
    toolName: "Sharpen Image",
    output: "PNG, JPEG, WebP",
  },
  {
    goal: "Fit any photo to 4K, ultrawide, or phone wallpaper",
    docHref: "/docs/4k-wallpaper-resizer",
    toolHref: "/4k-wallpaper-resizer",
    toolName: "4K Wallpaper Resizer",
    output: "PNG, JPEG, WebP",
  },
  {
    goal: "Enlarge multiple photos at once into a ZIP",
    docHref: "/docs/batch-image-upscaler",
    toolHref: "/batch-upscaler",
    toolName: "Batch Image Upscaler",
    output: "ZIP (PNG, JPEG, WebP)",
  },
  {
    goal: "Scale 8-bit/16-bit pixel art without blur",
    docHref: "/docs/pixel-art-upscaler",
    toolHref: "/pixel-art-upscaler",
    toolName: "Pixel Art Upscaler",
    output: "PNG, WebP, ZIP",
  },
];

const TROUBLESHOOTING = [
  {
    issue: "Output exceeds 40 million pixels or 16,384 px per side",
    cause: "HTML5 Canvas enforces browser memory and dimension caps.",
    fix: "Choose a lower scale factor (2× instead of 4×), or crop the image before upscaling.",
  },
  {
    issue: "Transparent PNG turned white after export",
    cause: "JPEG does not support an alpha transparency channel, so SquarePic fills transparent pixels with white.",
    fix: "Switch output format to PNG or WebP to keep transparency.",
  },
  {
    issue: "Image Compressor shrunk pixel dimensions automatically",
    cause: "In Target Size mode, 5% quality still exceeded the KB/MB cap, so the tool scaled dimensions by 0.8× per pass.",
    fix: "Increase the target size, choose WebP instead of JPEG, or crop away unused background first.",
  },
  {
    issue: "300 DPI tag is missing or not updated in WebP",
    cause: "WebP does not use standard PNG pHYs or JPEG JFIF APP0 density chunks.",
    fix: "Export as PNG or JPEG from the 300 DPI Converter when submitting to print labs.",
  },
  {
    issue: "4K preset shows an 8× limit error",
    cause: "Source photo's longer edge is under 480 px, which requires more than 8× scaling to reach 3840 px.",
    fix: "Use 2× or 4× instead, or start from a larger source image.",
  },
  {
    issue: "Batch tab slows down or runs out of memory on mobile",
    cause: "Large PNGs stay decoded in browser RAM while building a ZIP archive.",
    fix: "Split large jobs into batches of 10 to 20 files, or export JPEG/WebP instead of PNG.",
  },
];

const VISUAL_SHOWCASE = [
  {
    title: "1:1 Square Blur Padding",
    docHref: "/docs/square-image",
    before: "/examples/portrait-source.webp",
    after: "/examples/portrait-blur.webp",
    caption: "Keeps full portrait subject inside a 1:1 square frame.",
  },
  {
    title: "Raster to SVG Vector",
    docHref: "/docs/svg-vectorizer",
    before: "/examples/vector-mountain-source.png",
    after: "/examples/vector-mountain-traced.svg",
    caption: "Potrace traces flat artwork into clean Bezier curves.",
  },
  {
    title: "Pixel Art 8× Scaling",
    docHref: "/docs/pixel-art-upscaler",
    before: "/examples/lab/potion.png",
    after: "/examples/lab/potion-8x.png",
    caption: "Nearest-neighbor scaling keeps crisp 8-bit pixel edges.",
    pixelated: true,
  },
  {
    title: "Photo Enhancement",
    docHref: "/docs/photo-enhancer",
    before: "/examples/lab/rocket.jpg",
    after: "/examples/lab/rocket-auto.png",
    caption: "Deterministic Clarity & Contrast without AI artifacts.",
  },
];

export default function DocsIndexPage() {
  const categories = getDocsByCategory();

  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: SITE }, { name: "Documentation", url: `${SITE}/docs` }]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "SquarePic Tool Documentation",
          description: DESCRIPTION,
          url: `${SITE}/docs`,
          isPartOf: { "@type": "WebSite", name: "SquarePic", url: SITE },
        }}
      />

      <div className="mx-auto w-full max-w-[1000px] px-4 pb-16 pt-8">
        <header className="mb-10 border-b border-[var(--border-subtle)] pb-8">
          <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
            Documentation
          </p>
          <h1 className="mb-3 mt-2 text-[clamp(1.85rem,3.6vw,2.6rem)] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
            SquarePic Tool Documentation
          </h1>
          <p className="m-0 max-w-[680px] text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Reference manuals for all {TOOL_DOCS.length} SquarePic browser image tools. Each page covers exact controls,
            supported formats, local Canvas behavior, visual examples, and known limits. Updated December 26, 2026.
          </p>
        </header>

        <section aria-labelledby="architecture-heading" className="mb-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <div className="mb-2.5 flex items-center gap-2.5">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                <ShieldCheckIcon size={18} aria-hidden="true" />
              </span>
              <h2 id="architecture-heading" className="m-0 text-[15px] font-semibold text-[var(--text-primary)]">
                100% Client-Side Engine
              </h2>
            </div>
            <p className="m-0 text-sm leading-relaxed text-[var(--text-tertiary)]">
              Every tool decodes and encodes images locally using HTML5 Canvas, ImageData buffers, and client-side JavaScript.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <div className="mb-2.5 flex items-center gap-2.5">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                <FileImageIcon size={18} aria-hidden="true" />
              </span>
              <h2 className="m-0 text-[15px] font-semibold text-[var(--text-primary)]">
                Supported Formats
              </h2>
            </div>
            <p className="m-0 text-sm leading-relaxed text-[var(--text-tertiary)]">
              Read JPEG, PNG, WebP, GIF, AVIF, and BMP. Export as PNG, JPEG, WebP, ICO, or traced SVG depending on the tool.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <div className="mb-2.5 flex items-center gap-2.5">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                <GaugeIcon size={18} aria-hidden="true" />
              </span>
              <h2 className="m-0 text-[15px] font-semibold text-[var(--text-primary)]">
                Practical Limits
              </h2>
            </div>
            <p className="m-0 text-sm leading-relaxed text-[var(--text-tertiary)]">
              Standard tools handle files up to 20–30 MB and upscaled outputs up to 40 MP (16,384 px per side) in browser memory.
            </p>
          </div>
        </section>

        <DocsIndexClient categories={categories} />

        <section aria-labelledby="visual-showcase-heading" className="mt-14 border-t border-[var(--border-subtle)] pt-10">
          <div className="mb-5 flex items-center gap-2.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
              <ImagesIcon size={18} aria-hidden="true" />
            </span>
            <div>
              <h2 id="visual-showcase-heading" className="m-0 text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                Visual Output Examples
              </h2>
              <p className="m-0 text-sm text-[var(--text-tertiary)]">
                Real before-and-after results rendered locally in the browser.
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VISUAL_SHOWCASE.map((item) => (
              <Link
                key={item.docHref}
                href={item.docHref}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 no-underline transition-colors hover:border-[var(--border-strong)]"
              >
                <div>
                  <div className="mb-3 grid grid-cols-2 gap-2">
                    <div className="overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.before}
                        alt={`${item.title} before`}
                        loading="lazy"
                        className={`aspect-square w-full object-contain ${item.pixelated ? "[image-rendering:pixelated]" : ""}`}
                      />
                    </div>
                    <div className="overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.after}
                        alt={`${item.title} after`}
                        loading="lazy"
                        className={`aspect-square w-full object-contain ${item.pixelated ? "[image-rendering:pixelated]" : ""}`}
                      />
                    </div>
                  </div>
                  <h3 className="m-0 text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                    {item.title}
                  </h3>
                  <p className="m-0 mt-1 text-xs leading-relaxed text-[var(--text-tertiary)]">
                    {item.caption}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)]">
                  Read docs <ArrowRightIcon size={12} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section aria-labelledby="workflow-matrix-heading" className="mt-14 border-t border-[var(--border-subtle)] pt-10">
          <div className="mb-5 flex items-center gap-2.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
              <CompassIcon size={18} aria-hidden="true" />
            </span>
            <div>
              <h2 id="workflow-matrix-heading" className="m-0 text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                Which Tool Should I Use?
              </h2>
              <p className="m-0 text-sm text-[var(--text-tertiary)]">
                Quickly match your goal to the right SquarePic tool and output format.
              </p>
            </div>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] text-xs uppercase tracking-wider text-[var(--text-tertiary)]">
                  <th className="px-4 py-3 font-semibold">Goal</th>
                  <th className="px-4 py-3 font-semibold">Recommended Tool</th>
                  <th className="px-4 py-3 font-semibold">Output</th>
                  <th className="px-4 py-3 font-semibold text-right">Reference</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {WORKFLOW_MATRIX.map((row) => (
                  <tr key={row.docHref} className="hover:bg-[var(--bg-elevated)]/60">
                    <td className="px-4 py-3 text-[var(--text-secondary)]">{row.goal}</td>
                    <td className="px-4 py-3 font-medium">
                      <Link href={row.toolHref} className="inline-flex items-center gap-2 text-[var(--text-primary)] no-underline hover:text-[var(--accent)] hover:underline">
                        <ToolIconByHref href={row.toolHref} size={16} className="shrink-0 text-[var(--accent)]" />
                        <span>{row.toolName}</span>
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-xs text-[var(--text-tertiary)]">{row.output}</td>
                    <td className="px-4 py-3 text-right">
                      <Link href={row.docHref} className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] no-underline hover:underline">
                        Docs <ArrowRightIcon size={12} aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="privacy-engine-heading" className="mt-12 grid gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:grid-cols-2">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <LockKeyIcon size={18} className="text-[var(--accent)]" aria-hidden="true" />
              <h2 id="privacy-engine-heading" className="m-0 text-base font-semibold text-[var(--text-primary)]">
                Privacy &amp; EXIF Metadata Behavior
              </h2>
            </div>
            <p className="m-0 text-sm leading-relaxed text-[var(--text-tertiary)]">
              Because every SquarePic tool renders through your browser&apos;s local HTML5 Canvas or ImageData pipeline,
              your source files never leave your device. As an added privacy benefit, Canvas re-encoding naturally strips
              camera EXIF and GPS location tags from exported photos.
            </p>
          </div>
          <div>
            <div className="mb-2 flex items-center gap-2">
              <SlidersHorizontalIcon size={18} className="text-[var(--accent)]" aria-hidden="true" />
              <h2 className="m-0 text-base font-semibold text-[var(--text-primary)]">
                Deterministic vs. Print Metadata
              </h2>
            </div>
            <p className="m-0 text-sm leading-relaxed text-[var(--text-tertiary)]">
              Enhancement, sharpening, and upscaling tools use deterministic pixel math rather than generative AI, so faces and
              text are not fabricated. When you need print resolution tags, the{" "}
              <Link href="/docs/300-dpi-converter" className="text-[var(--accent)] no-underline hover:underline">
                300 DPI Converter
              </Link>{" "}
              explicitly writes PNG <code className="text-xs">pHYs</code> or JPEG <code className="text-xs">JFIF APP0</code> density headers.
            </p>
          </div>
        </section>

        <section aria-labelledby="troubleshooting-heading" className="mt-12 border-t border-[var(--border-subtle)] pt-10">
          <div className="mb-4 flex items-center gap-2.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
              <WarningCircleIcon size={18} aria-hidden="true" />
            </span>
            <div>
              <h2 id="troubleshooting-heading" className="m-0 text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                Common errors and fixes
              </h2>
              <p className="m-0 text-sm text-[var(--text-tertiary)]">
                Quick solutions for browser memory caps, transparency changes, DPI headers, and compression scaling.
              </p>
            </div>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] text-xs uppercase tracking-wider text-[var(--text-tertiary)]">
                  <th className="px-4 py-3 font-semibold">Symptom</th>
                  <th className="px-4 py-3 font-semibold">Why it happens</th>
                  <th className="px-4 py-3 font-semibold">How to fix it</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {TROUBLESHOOTING.map((row) => (
                  <tr key={row.issue}>
                    <th scope="row" className="px-4 py-3 font-semibold text-[var(--text-primary)]">{row.issue}</th>
                    <td className="px-4 py-3 text-[var(--text-tertiary)]">{row.cause}</td>
                    <td className="px-4 py-3 text-[var(--text-secondary)]">{row.fix}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 text-sm text-[var(--text-tertiary)]">
            Looking for step-by-step tutorials instead of reference specs? Browse all{" "}
            <Link href="/guides" className="text-[var(--accent)] no-underline hover:underline">
              SquarePic guides
            </Link>{" "}
            or try the{" "}
            <Link href="/image-size-calculator" className="text-[var(--accent)] no-underline hover:underline">
              Image Size Calculator
            </Link>
            .
          </p>
        </section>
      </div>
    </>
  );
}
