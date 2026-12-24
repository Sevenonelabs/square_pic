import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbSchema } from "@/components/schema-scripts";
import { AdChoicesButton } from "@/components/ads/ad-choices-button";
import { getAdSettings } from "@/lib/adsense";
import { SITE_URL as SITE } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({
  "title": "Privacy Policy",
  "description": "Read how SquarePic processes images in your browser and how analytics, advertising, and cookies relate to your privacy choices.",
  "path": "/privacy"
});

export default function PrivacyPage() {
  const adsEnabled = getAdSettings() !== null;
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: SITE }, { name: "Privacy Policy", url: `${SITE}/privacy` }]} />
      <div className="max-w-[680px] w-full mx-auto px-4 py-8">
      <h1 className="text-center text-[2rem] font-extrabold tracking-tight mb-2">Privacy Policy</h1>
      <p className="text-center text-base text-[var(--text-tertiary)] mb-6">Last updated: December 24, 2026</p>

      <section className="mb-6">
        <h2 className="text-[0.875rem] font-bold uppercase tracking-[0.06em] text-[var(--accent)] mb-2 pb-1.5 border-b border-[var(--border-subtle)] flex items-center gap-2">
          <span className="bg-[var(--primary)] text-[var(--primary-fg)] text-[0.875rem] font-extrabold w-4 h-4 inline-flex items-center justify-center rounded-sm shrink-0">1</span>
          Local image processing
        </h2>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-4">
          SquarePic does not collect, store, or transmit your images. All image processing happens entirely within your web browser using the HTML5 Canvas API. Your photos never leave your device.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-[0.875rem] font-bold uppercase tracking-[0.06em] text-[var(--accent)] mb-2 pb-1.5 border-b border-[var(--border-subtle)] flex items-center gap-2">
          <span className="bg-[var(--primary)] text-[var(--primary-fg)] text-[0.875rem] font-extrabold w-4 h-4 inline-flex items-center justify-center rounded-sm shrink-0">2</span>
          Local Storage
        </h2>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-4">
          We use localStorage to remember your accent color preference (theme). This data stays on your device and is never sent to our servers. Analytics services may use cookies and their own browser storage. These are separate from local image processing.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-[0.875rem] font-bold uppercase tracking-[0.06em] text-[var(--accent)] mb-2 pb-1.5 border-b border-[var(--border-subtle)] flex items-center gap-2">
          <span className="bg-[var(--primary)] text-[var(--primary-fg)] text-[0.875rem] font-extrabold w-4 h-4 inline-flex items-center justify-center rounded-sm shrink-0">3</span>
          Analytics
        </h2>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-4">
          We use Google Analytics 4, Vercel Analytics and Vercel Speed Insights to measure page visits, device and browser information, performance, and tool events such as successful processing or a download. Google Analytics loads after you interact with the page and may use cookies and identifiers. We disable Google signals and ad personalization in Google Analytics. Tool events send the tool name and output format, never your image content or file name.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-[0.875rem] font-bold uppercase tracking-[0.06em] text-[var(--accent)] mb-2 pb-1.5 border-b border-[var(--border-subtle)] flex items-center gap-2">
          <span className="bg-[var(--primary)] text-[var(--primary-fg)] text-[0.875rem] font-extrabold w-4 h-4 inline-flex items-center justify-center rounded-sm shrink-0">4</span>
          Advertising and Google AdSense
        </h2>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-2">
          If SquarePic serves ads through Google AdSense, your browser may share the page URL, IP address, and browser or device identifiers with Google and its advertising partners. These third parties may set or read cookies and use web beacons, IP addresses, or other identifiers to collect information. They may use it to serve ads, measure ad performance, prevent fraud, and personalize ads where your settings and consent allow it.
        </p>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed">
          You can manage personalized Google ads in <a href="https://myadcenter.google.com/" className="text-[var(--accent)] underline">My Ad Center</a> and manage cookies in your browser settings. Visitors in the EEA, UK and Switzerland choose whether to accept ad cookies before any ad loads; declining keeps ads off. Learn more about <a href="https://policies.google.com/technologies/partner-sites" className="text-[var(--accent)] underline">how Google uses data from sites that use its services</a>.
        </p>
        {adsEnabled ? (
          <p className="mt-2">
            <AdChoicesButton />
          </p>
        ) : null}
      </section>

      <section className="mb-6">
        <h2 className="text-[0.875rem] font-bold uppercase tracking-[0.06em] text-[var(--accent)] mb-2 pb-1.5 border-b border-[var(--border-subtle)] flex items-center gap-2">
          <span className="bg-[var(--primary)] text-[var(--primary-fg)] text-[0.875rem] font-extrabold w-4 h-4 inline-flex items-center justify-center rounded-sm shrink-0">5</span>
          Data Retention
        </h2>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-4">
          We do not store or retain any images you process through SquarePic. All image data exists only in your browser&apos;s memory during the editing session and is permanently deleted when you close the page. Your images are never transmitted over the network.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-[0.875rem] font-bold uppercase tracking-[0.06em] text-[var(--accent)] mb-2 pb-1.5 border-b border-[var(--border-subtle)] flex items-center gap-2">
          <span className="bg-[var(--primary)] text-[var(--primary-fg)] text-[0.875rem] font-extrabold w-4 h-4 inline-flex items-center justify-center rounded-sm shrink-0">6</span>
          Contact
        </h2>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-2">
          If you have questions about this privacy policy, please visit our <Link href="/faq" className="text-[var(--accent)] no-underline hover:underline">FAQ page</Link> or <Link href="/support" className="text-[var(--accent)] no-underline hover:underline">contact support</Link>. We are committed to protecting your privacy and being transparent about how SquarePic works.
        </p>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-2">
          <strong className="text-[var(--text-primary)]">Contact:</strong> <Link href="/support#contact-form" className="text-[var(--accent)] no-underline hover:underline">Support contact form</Link>
        </p>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-2">
          <strong className="text-[var(--text-primary)]">Project:</strong> <a href="https://github.com/Sevenonelabs/square_pic" target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] no-underline hover:underline">github.com/Sevenonelabs/square_pic</a>
        </p>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed">
          <strong className="text-[var(--text-primary)]">Organization:</strong> SevenOneLabs
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-[0.875rem] font-bold uppercase tracking-[0.06em] text-[var(--accent)] mb-2 pb-1.5 border-b border-[var(--border-subtle)] flex items-center gap-2">
          <span className="bg-[var(--primary)] text-[var(--primary-fg)] text-[0.875rem] font-extrabold w-4 h-4 inline-flex items-center justify-center rounded-sm shrink-0">✓</span>
          Privacy Guarantees
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
          {[
            { label: "HTTPS Everywhere", desc: "All connections are encrypted. No image data is transmitted." },
            { label: "Usage statistics", desc: "Analytics measure visits, performance, and tool use. Image processing runs in your browser." },
            { label: "Open Source Code", desc: "Our entire codebase is public and auditable on GitHub." },
            { label: "Image data stays local", desc: "Tool events contain fixed tool and format labels. Image content and file names are not sent with these events." },
          ].map((item) => (
            <div key={item.label} className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-4">
              <h3 className="text-[0.875rem] font-extrabold text-[var(--text-primary)] mb-1">{item.label}</h3>
              <p className="text-base text-[var(--text-tertiary)] leading-relaxed m-0">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
    </>
  );
}

