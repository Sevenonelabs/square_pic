import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import {
  EnvelopeSimpleIcon,
  GlobeIcon,
  ListNumbersIcon,
  SquaresFourIcon,
  WrenchIcon,
} from "@phosphor-icons/react/dist/ssr";
import { ContactForm } from "@/components/contact-form";
import { PlatformIcon } from "@/components/platform-icon";
import { ToolIconByHref } from "@/components/tool-glyph";
import { BreadcrumbSchema } from "@/components/schema-scripts";
import { SITE_URL as SITE } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({
  "title": "SquarePic Help & Support",
  "description": "Get help with SquarePic image tools, supported formats, downloads, and browser issues. Find troubleshooting tips or contact support.",
  "path": "/support"
});

const SUPPORTED_BROWSERS = [
  { key: "chrome", name: "Google Chrome" },
  { key: "firefox", name: "Mozilla Firefox" },
  { key: "safari", name: "Apple Safari" },
  { key: "edge", name: "Microsoft Edge" },
];

const SUPPORT_TOOLS = [
  {
    href: "/",
    title: "Square Image Editor",
    desc: "Fit a photo with Blur, Solid or Transparent padding, or choose a centered Crop. Set an exact square size up to 4096 pixels per side. Check actual output dimensions before downloading.",
  },
  {
    href: "/compressor",
    title: "Image Compressor",
    desc: "Reduce file sizes with either a quality slider or target size mode. The binary search algorithm finds the optimal compression level. Batch compress multiple files and download them individually or as a ZIP archive.",
  },
  {
    href: "/converter",
    title: "Image Converter",
    desc: "Export JPEG, PNG, WebP or ICO with per-file format and quality settings. AVIF, BMP, GIF and TIFF output are currently unavailable. Animated inputs produce a still frame.",
  },
  {
    href: "/cropper",
    title: "Image Cropper",
    desc: "Crop images interactively with 8 drag handles. Lock aspect ratio to common social media formats including 1:1, 4:5, 16:9, and 9:16. Zoom and pan for precise positioning.",
  },
];

const sectionTitle =
  "flex items-center gap-2 text-[0.875rem] font-bold uppercase tracking-[0.06em] text-[var(--accent)] mb-3 pb-1.5 border-b border-[var(--border-subtle)]";

export default function SupportPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: SITE }, { name: "Support", url: `${SITE}/support` }]} />
      <div className="max-w-[680px] w-full mx-auto px-4 py-8">
      <h1 className="text-center text-[2rem] font-extrabold tracking-tight mb-8">Support</h1>

      <section className="mb-7">
        <h2 className={sectionTitle}>
          <ListNumbersIcon size={16} aria-hidden="true" />
          How to Use SquarePic
        </h2>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-2">
          1. Click &ldquo;Upload Your Image&rdquo; or drag and drop a photo into the editor.
        </p>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-2">
          2. Choose Blur, Solid or Transparent to keep the whole image at 100% zoom. Crop uses a centered crop and trims edges.
        </p>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-2">
          3. Choose 1080 × 1080, 1200 × 1200 or a custom square edge from 1 to 4096 pixels. Adjust padding and check the preview. Higher zoom can trim edges.
        </p>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-4">
          4. Select &ldquo;Download &amp; Share&rdquo; to preview and save PNG, JPEG or WebP. Transparent mode selects PNG to preserve empty padding.
        </p>
      </section>

      <section className="mb-7">
        <h2 className={sectionTitle}>
          <WrenchIcon size={16} aria-hidden="true" />
          Common Issues
        </h2>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-2">
          <strong className="text-[var(--text-primary)]">My image won&apos;t upload:</strong> Ensure your file is under 20 MB and is a supported image format (JPEG, PNG, WebP, GIF, BMP, or TIFF). If you are using Safari, make sure you allow image file access when prompted.
        </p>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-2">
          <strong className="text-[var(--text-primary)]">The export looks blurry:</strong> Start with the original image and avoid enlarging it beyond its source dimensions. Use PNG for text or graphics with sharp edges. A lossless export does not restore missing detail.
        </p>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-2">
          <strong className="text-[var(--text-primary)]">The compressor made my image larger:</strong> Some image formats like PNG are already well-compressed. Try using JPEG or WebP format for photos. The target size mode works best when you set a realistic size target based on the original file dimensions.
        </p>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-2">
          <strong className="text-[var(--text-primary)]">The cropper zoom is not working:</strong> Use the scroll wheel or pinch gesture on touch devices to zoom. You can also use the zoom slider in the controls panel. Drag to pan around the image when zoomed in.
        </p>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-4">
          <strong className="text-[var(--text-primary)]">The tool is not working:</strong> SquarePic requires a modern browser with HTML5 Canvas support. Try Chrome, Firefox, Safari, or Edge. Ensure JavaScript is enabled and no browser extensions are blocking script execution.
        </p>
      </section>

      <section className="mb-7">
        <h2 className={sectionTitle}>
          <GlobeIcon size={16} aria-hidden="true" />
          Browser Compatibility
        </h2>
        <div className="mb-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {SUPPORTED_BROWSERS.map((browser) => (
            <div
              key={browser.key}
              className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5 text-sm font-medium text-[var(--text-primary)]"
            >
              <PlatformIcon platform={browser.key} size={20} className="shrink-0" />
              <span className="truncate">{browser.name.split(" ")[1]}</span>
            </div>
          ))}
        </div>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-4">
          SquarePic works on any modern browser that supports HTML5 Canvas and JavaScript. This includes the latest versions of Google Chrome, Mozilla Firefox, Apple Safari, and Microsoft Edge on both desktop and mobile operating systems. Internet Explorer and very old browser versions are not supported. If you are experiencing issues, please ensure your browser is updated to the latest version for the best experience and performance.
        </p>
      </section>

      <section className="mb-7">
        <h2 className={sectionTitle}>
          <SquaresFourIcon size={16} aria-hidden="true" />
          Tools Overview
        </h2>
        <div className="space-y-3">
          {SUPPORT_TOOLS.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 no-underline transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--hover)]"
            >
              <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <ToolIconByHref href={tool.href} size={18} />
              </span>
              <p className="m-0 text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed">
                <strong className="text-[var(--text-primary)] group-hover:text-[var(--accent)]">{tool.title}:</strong>{" "}
                {tool.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section id="contact-form" className="mb-6">
        <h2 className={sectionTitle}>
          <EnvelopeSimpleIcon size={16} aria-hidden="true" />
          Contact Us
        </h2>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-2">
          If you need further assistance, please visit our <Link href="/faq" className="text-[var(--accent)] no-underline hover:underline">FAQ page</Link> for common questions, or check our <Link href="/privacy" className="text-[var(--accent)] no-underline hover:underline">Privacy Policy</Link> and <Link href="/terms" className="text-[var(--accent)] no-underline hover:underline">Terms of Service</Link>.
        </p>
        <ContactForm />
      </section>
    </div>
    </>
  );
}

