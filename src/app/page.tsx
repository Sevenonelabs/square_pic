import Link from "next/link";
import {
  ArrowRightIcon,
  DownloadSimpleIcon,
  FileTextIcon,
  ShareNetworkIcon,
  ShieldCheckIcon,
  SlidersHorizontalIcon,
  UploadSimpleIcon,
} from "@phosphor-icons/react/dist/ssr";
import { SquareImageTool } from "@/components/editor/square-image-tool";
import { ShareButtons } from "@/components/guides/share-buttons";
import { ToolLinks } from "@/components/layout/tool-links";
import { JsonLd } from "@/components/schema-scripts";
import { FOUNDER_NAME, SITE_URL } from "@/lib/constants";

export default function Home() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "SquarePic",
        url: SITE_URL,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "SquarePic",
        url: SITE_URL,
        description: "Free online image editing toolkit. Square image maker, 4K upscaler, photo enhancer, batch upscaler, pixel art upscaler, SVG vectorizer, compressor, and converter. Privacy-first, no uploads.",
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        dateModified: "2026-12-24",
      }} />
      <SquareImageTool />

      <ToolLinks />

      <div className="mx-auto w-full max-w-[1000px] px-4 pb-4">
        <ShareButtons path="/" title="Make an image square without cropping with SquarePic" />
      </div>

      <section className="mx-auto w-full min-w-0 max-w-[1000px] px-4 pb-16 pt-6">
        {/* How it works — concise 3-step summary */}
        <div className="mb-10 grid grid-cols-1 gap-6 border-y border-[var(--border-subtle)] py-7 md:grid-cols-3">
          {[
            { step: "1", Icon: UploadSimpleIcon, title: "Select Your Photo", desc: "Drop a JPEG, PNG, or WebP file up to 20 MB. Everything stays in your browser." },
            { step: "2", Icon: SlidersHorizontalIcon, title: "Pick Fit or Crop", desc: "Use Blur, Solid, or Transparent padding to keep the whole photo, or Crop to fill 1:1." },
            { step: "3", Icon: DownloadSimpleIcon, title: "Export Locally", desc: "Download PNG, JPEG, or WebP at your chosen square size with no watermarks." },
          ].map(({ step, Icon, title, desc }) => (
            <div key={step} className="flex items-start gap-3">
              <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <Icon size={18} aria-hidden="true" />
              </span>
              <div>
                <span className="mb-0.5 block text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">Step {step}</span>
                <h2 className="mb-1 text-[15px] font-semibold text-[var(--text-primary)]">{title}</h2>
                <p className="m-0 text-sm leading-relaxed text-[var(--text-tertiary)]">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* About & Vision section with founder image */}
        <div className="mb-10 grid items-center gap-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 md:grid-cols-[auto_1fr]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/founder-shivam.png"
            alt="Shivam, founder of SevenOneLabs and creator of SquarePic"
            width={96}
            height={96}
            className="size-24 shrink-0 rounded-2xl border border-[var(--border)] object-cover"
          />
          <div>
            <p className="m-0 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
              About SquarePic &amp; Our Vision
            </p>
            <h2 className="mb-2 mt-1 text-lg font-semibold text-[var(--text-primary)]">
              Built by {FOUNDER_NAME} at SevenOneLabs
            </h2>
            <p className="m-0 text-sm leading-relaxed text-[var(--text-tertiary)]">
              Our vision is to make everyday image preparation fast, transparent, and private—running
              100% locally in your browser via HTML5 Canvas with zero server uploads, no accounts, and
              open-source code.
            </p>
            <div className="mt-3 flex flex-wrap gap-4 text-sm font-medium">
              <Link href="/about" className="inline-flex items-center gap-1 text-[var(--accent)] no-underline hover:underline">
                Read our story &amp; vision <ArrowRightIcon size={14} aria-hidden="true" />
              </Link>
              <Link href="/docs" className="inline-flex items-center gap-1 text-[var(--text-secondary)] no-underline hover:text-[var(--text-primary)] hover:underline">
                Tool documentation <ArrowRightIcon size={14} aria-hidden="true" />
              </Link>
              <Link href="/guides/make-image-square-without-cropping" className="inline-flex items-center gap-1 text-[var(--text-secondary)] no-underline hover:text-[var(--text-primary)] hover:underline">
                Square image guide <ArrowRightIcon size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Compact quick links to docs & resources */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Link
            href="/docs"
            className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 no-underline transition-colors hover:border-[var(--border-strong)]"
          >
            <div className="mb-2.5 flex items-center gap-2.5">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                <FileTextIcon size={17} aria-hidden="true" />
              </span>
              <h3 className="m-0 text-[15px] font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">Tool Documentation</h3>
            </div>
            <p className="m-0 text-sm text-[var(--text-tertiary)]">
              Detailed guides for all 14 tools, supported formats, and controls.
            </p>
          </Link>
          <Link
            href="/guides/social-media-image-sizes-2027"
            className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 no-underline transition-colors hover:border-[var(--border-strong)]"
          >
            <div className="mb-2.5 flex items-center gap-2.5">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                <ShareNetworkIcon size={17} aria-hidden="true" />
              </span>
              <h3 className="m-0 text-[15px] font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">Social Image Sizes</h3>
            </div>
            <p className="m-0 text-sm text-[var(--text-tertiary)]">
              Checked dimensions for Instagram, LinkedIn, YouTube, and TikTok.
            </p>
          </Link>
          <Link
            href="/faq"
            className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 no-underline transition-colors hover:border-[var(--border-strong)]"
          >
            <div className="mb-2.5 flex items-center gap-2.5">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                <ShieldCheckIcon size={17} aria-hidden="true" />
              </span>
              <h3 className="m-0 text-[15px] font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">FAQ &amp; Privacy</h3>
            </div>
            <p className="m-0 text-sm text-[var(--text-tertiary)]">
              Common questions on local processing, quality, and export formats.
            </p>
          </Link>
        </div>
      </section>
    </>
  );
}
