import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbSchema } from "@/components/schema-scripts";
import { SITE_URL as SITE } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How SquarePic handles local image processing, analytics, cookies, user data rights, and privacy protections.",
  path: "/privacy",
});

const sectionTitle =
  "text-[0.875rem] font-bold uppercase tracking-[0.06em] text-[var(--accent)] mb-2.5 pb-1.5 border-b border-[var(--border-subtle)] flex items-center gap-2";
const badge =
  "bg-[var(--primary)] text-[var(--primary-fg)] text-[0.75rem] font-extrabold w-5 h-5 inline-flex items-center justify-center rounded-sm shrink-0";
const body = "text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-4";

export default function PrivacyPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: SITE }, { name: "Privacy Policy", url: `${SITE}/privacy` }]} />
      <div className="mx-auto w-full max-w-[740px] px-4 py-8">
        <h1 className="mb-2 text-center text-[2rem] font-extrabold tracking-tight text-[var(--text-primary)]">
          Privacy Policy
        </h1>
        <p className="mb-8 text-center text-sm text-[var(--text-tertiary)]">
          Last updated: December 24, 2026 · Operated by SevenOneLabs
        </p>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>1</span>
            Overview &amp; Local Image Processing
          </h2>
          <p className={body}>
            SquarePic (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is committed to protecting your privacy.
            All image editing, cropping, resizing, upscaling, compression, vectorization, and format conversion tools on
            SquarePic run 100% locally inside your web browser using HTML5 Canvas, ImageData buffers, and client-side JavaScript.
          </p>
          <p className={body}>
            Your image files, image contents, EXIF metadata, and original file names are never uploaded to, transmitted to,
            or stored on our servers. Processing occurs strictly in your device&apos;s temporary browser memory and is cleared
            when you close or refresh the tab.
          </p>
        </section>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>2</span>
            Information We Collect &amp; How It Is Used
          </h2>
          <p className={body}>
            Although we do not collect your images, visiting any website involves standard technical and operational data:
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-5 text-[0.95rem] leading-relaxed text-[var(--text-tertiary)]">
            <li>
              <strong className="text-[var(--text-primary)]">Usage &amp; Performance Analytics:</strong> We collect aggregated
              page-view, referrer, browser/device type, approximate country/region, and Core Web Vitals performance metrics
              to understand site reliability and which tools are most helpful.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Non-Personal Tool Events:</strong> When a tool finishes an export,
              an event may record the fixed tool category and output format (for example, &ldquo;PNG&rdquo; or &ldquo;JPEG&rdquo;).
              It never includes your file name, image dimensions, or pixel data.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Voluntary Support &amp; Contact Messages:</strong> If you email{" "}
              <a href="mailto:support@squarepic.io" className="text-[var(--accent)] hover:underline">support@squarepic.io</a> or
              submit the <Link href="/support#contact-form" className="text-[var(--accent)] hover:underline">support contact form</Link>,
              we receive the name, email address, and message you choose to provide solely to reply to your inquiry or fix a reported issue.
            </li>
          </ul>
        </section>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>3</span>
            Cookies &amp; Browser Local Storage
          </h2>
          <p className={body}>
            SquarePic uses browser <code className="text-xs">localStorage</code> strictly for essential interface preferences,
            such as remembering your light/dark theme (<code className="text-xs">squarepic-theme</code>) and sidebar state
            (<code className="text-xs">squarepic-sidebar-hidden</code>). This preference data never leaves your device.
          </p>
          <p className={body}>
            Third-party analytics providers (such as Google Analytics) may set or read cookies or browser identifiers to
            distinguish sessions and measure traffic trends. You can block or delete cookies at any time through your
            browser settings or use private/incognito browsing.
          </p>
        </section>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>4</span>
            Third-Party Services &amp; Data Processors
          </h2>
          <p className={body}>
            We use a limited set of infrastructure and measurement services to host and monitor SquarePic:
          </p>
          <ul className="mb-4 list-disc space-y-2 pl-5 text-[0.95rem] leading-relaxed text-[var(--text-tertiary)]">
            <li>
              <strong className="text-[var(--text-primary)]">Google Analytics 4:</strong> Configured with{" "}
              <code className="text-xs">allow_google_signals: false</code> and{" "}
              <code className="text-xs">allow_ad_personalization_signals: false</code>, and loaded after page interaction.
              You can opt out using the{" "}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent)] hover:underline"
              >
                Google Analytics Opt-out Browser Add-on
              </a>.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Vercel Analytics &amp; Speed Insights:</strong> Privacy-focused
              hosting and performance telemetry used to monitor page load speed and uptime.
            </li>
          </ul>
        </section>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>5</span>
            Advertising &amp; Future Consent
          </h2>
          <p className={body}>
            SquarePic currently does not serve third-party display advertisements. If advertising (such as Google AdSense)
            is enabled in the future, third-party vendors may use cookies to serve ads based on prior visits. Before any
            advertising scripts go live, this policy will be updated and visitors in applicable regions (including the EEA,
            UK, and Switzerland) will be presented with a consent banner to manage ad cookie preferences.
          </p>
        </section>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>6</span>
            Data Retention &amp; Security
          </h2>
          <p className={body}>
            Because your images are never uploaded, we retain zero copies of your files. All traffic to SquarePic is
            encrypted in transit via HTTPS/TLS. Support messages sent to us are retained only as long as necessary to
            resolve your request and maintain a record of bug fixes or corrections.
          </p>
        </section>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>7</span>
            Your Privacy Rights (GDPR &amp; CCPA)
          </h2>
          <p className={body}>
            We do not sell, rent, or trade your personal information. Depending on your jurisdiction (such as the European
            Economic Area, UK, or California), you have the right to request access to, correction of, or deletion of any
            personal contact information you have shared with us, as well as the right to restrict or opt out of analytics
            cookies via your browser controls.
          </p>
        </section>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>8</span>
            Children&apos;s Privacy
          </h2>
          <p className={body}>
            SquarePic is a general-audience utility and is not directed to children under the age of 13 (or 16 where
            required by local law). We do not knowingly collect personal information from children.
          </p>
        </section>

        <section className="mb-7">
          <h2 className={sectionTitle}>
            <span className={badge}>9</span>
            Policy Updates &amp; Contact
          </h2>
          <p className={body}>
            We may update this Privacy Policy from time to time to reflect changes in our tools, legal requirements, or
            service providers. The &ldquo;Last updated&rdquo; date at the top indicates the latest revision.
          </p>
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
              <Link href="/terms" className="text-[var(--accent)] hover:underline">Terms and Conditions</Link> ·{" "}
              <Link href="/disclaimer" className="text-[var(--accent)] hover:underline">Disclaimer</Link>
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
