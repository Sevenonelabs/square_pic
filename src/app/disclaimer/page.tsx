import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { PlatformIcon } from "@/components/platform-icon";
import { BreadcrumbSchema } from "@/components/schema-scripts";
import { SITE_URL as SITE } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({
  title: "Disclaimer",
  description:
    "Read the SquarePic disclaimer covering local browser processing, image backups, social platform presets, and liability limits.",
  path: "/disclaimer",
});

const sectionTitle =
  "text-[0.875rem] font-bold uppercase tracking-[0.06em] text-[var(--accent)] mb-2.5 pb-1.5 border-b border-[var(--border-subtle)] flex items-center gap-2";
const badge =
  "bg-[var(--primary)] text-[var(--primary-fg)] text-[0.75rem] font-extrabold w-5 h-5 inline-flex items-center justify-center rounded-sm shrink-0";
const body = "text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-4";

export default function DisclaimerPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: SITE }, { name: "Disclaimer", url: `${SITE}/disclaimer` }]} />
      <div className="mx-auto w-full max-w-[740px] px-4 py-8">
        <h1 className="mb-2 text-center text-[2rem] font-extrabold tracking-tight text-[var(--text-primary)]">
          Disclaimer
        </h1>
        <p className="mb-8 text-center text-sm text-[var(--text-tertiary)]">
          Last updated: December 24, 2026 · SquarePic by SevenOneLabs
        </p>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>1</span>
            General Information
          </h2>
          <p className={body}>
            The tools, documentation, and guides published on SquarePic (<span className="text-[var(--text-primary)]">www.squarepic.io</span>)
            are provided for general informational and utility purposes only. While we test our tools and document our
            methodology carefully, all services are provided &ldquo;as is&rdquo; without any guarantee of completeness,
            accuracy, or suitability for a specific commercial or print workflow.
          </p>
        </section>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>2</span>
            Client-Side Processing &amp; File Backups
          </h2>
          <p className={body}>
            SquarePic processes images locally in your browser using HTML5 Canvas and JavaScript. Because processing
            depends on your device&apos;s available RAM, browser engine, and GPU/CPU limits, very large images or large
            batch exports may fail or cause a browser tab to reload. Always keep an unmodified backup copy of your
            original photos before editing or exporting.
          </p>
        </section>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>3</span>
            Third-Party Platform Presets &amp; Guides
          </h2>
          <p className={body}>
            Our social media resizer presets and image size guides reference specifications from third-party platforms
            such as Instagram, LinkedIn, YouTube, TikTok, Facebook, X, Pinterest, and Discord. SquarePic is an independent
            toolset and is not affiliated with, sponsored by, or endorsed by any of those companies. Social platforms
            frequently update their display ratios, safe zones, and compression behavior without notice; always preview
            your final upload inside the destination platform before publishing.
          </p>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            {["instagram", "linkedin", "youtube", "tiktok", "facebook", "twitter", "pinterest", "discord"].map((key) => (
              <PlatformIcon key={key} platform={key} size={20} />
            ))}
          </div>
        </section>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>4</span>
            Print, DPI &amp; Copyright Responsibility
          </h2>
          <p className={body}>
            Setting 300 DPI metadata in our DPI Converter updates file headers and calculates physical print dimensions,
            but does not guarantee print-shop acceptance if your source image lacks sufficient pixel resolution or color
            profile calibration (e.g., CMYK). Additionally, you are solely responsible for verifying that you hold the
            copyright or usage license for any image you edit.
          </p>
        </section>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>5</span>
            External Links &amp; Limitation of Liability
          </h2>
          <p className={body}>
            Pages on SquarePic may link to external documentation, GitHub repositories, or reference resources. We do not
            control and are not responsible for the content or privacy practices of third-party websites. Under no
            circumstances shall SquarePic or SevenOneLabs be liable for any loss or damage resulting from reliance on
            information or exports generated on this site.
          </p>
        </section>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>6</span>
            Contact &amp; Related Policies
          </h2>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-sm text-[var(--text-tertiary)]">
            <p className="m-0 mb-1.5">
              Questions or corrections? Reach us at{" "}
              <a href="mailto:support@squarepic.io" className="text-[var(--accent)] hover:underline">support@squarepic.io</a>{" "}
              or via the <Link href="/support#contact-form" className="text-[var(--accent)] hover:underline">support contact form</Link>.
            </p>
            <p className="m-0">
              <Link href="/privacy" className="text-[var(--accent)] hover:underline">Privacy Policy</Link> ·{" "}
              <Link href="/terms" className="text-[var(--accent)] hover:underline">Terms and Conditions</Link> ·{" "}
              <Link href="/editorial-standards" className="text-[var(--accent)] hover:underline">Editorial Standards</Link>
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
