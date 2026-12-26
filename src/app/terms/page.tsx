import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { PlatformIcon } from "@/components/platform-icon";
import { BreadcrumbSchema } from "@/components/schema-scripts";
import { SITE_URL as SITE } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({
  title: "Terms and Conditions",
  description:
    "Terms and Conditions for using SquarePic image tools, including acceptable use, intellectual property, warranties, and liability.",
  path: "/terms",
});

const sectionTitle =
  "text-[0.875rem] font-bold uppercase tracking-[0.06em] text-[var(--accent)] mb-2.5 pb-1.5 border-b border-[var(--border-subtle)] flex items-center gap-2";
const badge =
  "bg-[var(--primary)] text-[var(--primary-fg)] text-[0.75rem] font-extrabold w-5 h-5 inline-flex items-center justify-center rounded-sm shrink-0";
const body = "text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-4";

export default function TermsPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: SITE }, { name: "Terms and Conditions", url: `${SITE}/terms` }]} />
      <div className="mx-auto w-full max-w-[740px] px-4 py-8">
        <h1 className="mb-2 text-center text-[2rem] font-extrabold tracking-tight text-[var(--text-primary)]">
          Terms and Conditions
        </h1>
        <p className="mb-8 text-center text-sm text-[var(--text-tertiary)]">
          Last updated: December 24, 2026 · Operated by SevenOneLabs
        </p>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>1</span>
            Acceptance of Terms
          </h2>
          <p className={body}>
            By accessing or using SquarePic (the &ldquo;Service&rdquo;), you agree to be bound by these Terms and Conditions,
            our <Link href="/privacy" className="text-[var(--accent)] hover:underline">Privacy Policy</Link>, and our{" "}
            <Link href="/disclaimer" className="text-[var(--accent)] hover:underline">Disclaimer</Link>. If you do not
            agree with any part of these terms, please discontinue use of the website.
          </p>
        </section>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>2</span>
            Description of Service
          </h2>
          <p className={body}>
            SquarePic provides free, browser-based image editing and conversion utilities—including square image framing,
            cropping, resizing, compression, upscaling, DPI metadata updates, and SVG tracing—built and maintained by
            SevenOneLabs. All image processing runs locally on your device.
          </p>
        </section>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>3</span>
            Acceptable Use &amp; User Responsibilities
          </h2>
          <p className={body}>
            You may use SquarePic for lawful personal, educational, and commercial projects. You agree that you will not:
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-5 text-[0.95rem] leading-relaxed text-[var(--text-tertiary)]">
            <li>Use the Service in any way that violates applicable local, national, or international laws.</li>
            <li>Process, distribute, or create unlawful, infringing, or harmful material.</li>
            <li>Attempt to disrupt, scrape, overload, or reverse-engineer our hosting infrastructure or bypass security controls.</li>
          </ul>
          <p className={body}>
            You are solely responsible for ensuring you own or hold valid permissions and licenses for any images you edit
            or export using SquarePic.
          </p>
        </section>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>4</span>
            Intellectual Property Rights
          </h2>
          <p className={body}>
            <strong className="text-[var(--text-primary)]">Your Content:</strong> You retain 100% ownership and all
            intellectual property rights to the images you open, edit, and export with SquarePic. We never claim any rights
            or license over your files.
          </p>
          <p className={body}>
            <strong className="text-[var(--text-primary)]">Our Platform:</strong> The SquarePic name, logo, brand assets,
            documentation, and site design are the property of SevenOneLabs. Source code published on{" "}
            <a
              href="https://github.com/Sevenonelabs/square_pic"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
            >
              <PlatformIcon platform="github" className="size-3.5 shrink-0" />
              GitHub
            </a>{" "}
            is governed by its repository license.
          </p>
        </section>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>5</span>
            Disclaimer of Warranties
          </h2>
          <p className={body}>
            SquarePic is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any
            kind, express or implied, including merchantability, fitness for a particular purpose, accuracy, or
            uninterrupted availability. Always keep backups of your original image files before editing or overwriting them.
          </p>
        </section>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>6</span>
            Limitation of Liability
          </h2>
          <p className={body}>
            To the maximum extent permitted by law, SevenOneLabs and SquarePic shall not be liable for any direct,
            indirect, incidental, consequential, or special damages—including data loss, browser crashes on large files,
            or business interruption—arising from your use of or inability to use the Service.
          </p>
        </section>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>7</span>
            Third-Party Links &amp; Platform Specifications
          </h2>
          <p className={body}>
            Our guides and tools reference third-party platforms (such as Instagram, LinkedIn, YouTube, and GitHub).
            We are not affiliated with or endorsed by those platforms, and we are not responsible for external websites
            or changes they make to their image requirements.
          </p>
          <div className="mb-4 flex flex-wrap items-center gap-3 text-[var(--text-secondary)]">
            {["instagram", "linkedin", "youtube", "github"].map((key) => (
              <PlatformIcon key={key} platform={key} size={20} />
            ))}
          </div>
        </section>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>8</span>
            Changes to Service &amp; Terms
          </h2>
          <p className={body}>
            We may modify, update, or discontinue features of SquarePic or revise these Terms and Conditions at any time.
            Continued use of the Service after updates are published constitutes acceptance of the revised terms.
          </p>
        </section>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>9</span>
            Contact Information
          </h2>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-sm text-[var(--text-tertiary)]">
            <p className="m-0 mb-1.5">
              <strong className="text-[var(--text-primary)]">Email:</strong>{" "}
              <a href="mailto:support@squarepic.io" className="text-[var(--accent)] hover:underline">support@squarepic.io</a>
            </p>
            <p className="m-0 mb-1.5">
              <strong className="text-[var(--text-primary)]">Support Form:</strong>{" "}
              <Link href="/support#contact-form" className="text-[var(--accent)] hover:underline">squarepic.io/support</Link>
            </p>
            <p className="m-0">
              <strong className="text-[var(--text-primary)]">Related Legal Pages:</strong>{" "}
              <Link href="/privacy" className="text-[var(--accent)] hover:underline">Privacy Policy</Link> ·{" "}
              <Link href="/disclaimer" className="text-[var(--accent)] hover:underline">Disclaimer</Link>
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
