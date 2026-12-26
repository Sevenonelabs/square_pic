import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { ContactForm } from "@/components/contact-form";
import { BreadcrumbSchema } from "@/components/schema-scripts";
import { SITE_URL as SITE } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({
  title: "Contact SquarePic",
  description: "Contact the SquarePic team about an image tool, a guide correction, a bug report or a privacy question. Use the contact form or email support@squarepic.io.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE },
          { name: "Contact", url: `${SITE}/contact` },
        ]}
      />
      <div className="max-w-[680px] w-full mx-auto px-4 py-8">
        <div className="mb-3 flex justify-center">
          <span className="grid size-11 place-items-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
            <EnvelopeSimpleIcon size={22} aria-hidden="true" />
          </span>
        </div>
        <h1 className="text-center text-[2rem] font-extrabold tracking-tight mb-3">Contact SquarePic</h1>
        <p className="text-center text-base text-[var(--text-tertiary)] mb-8">
          Questions, corrections and bug reports reach the SevenOneLabs team by email.
        </p>

        <section className="mb-8 space-y-3 text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed">
          <p>
            SquarePic is built and maintained by <Link href="/author/sevenonelabs" className="text-[var(--accent)] underline">SevenOneLabs</Link>. Use the form below to prepare an email to <strong className="text-[var(--text-primary)]">support@squarepic.io</strong>. Your email app opens a draft so you can review the subject and message before sending. No message is submitted to our servers from this page.
          </p>
          <p>
            For tool problems, include the tool name, browser, input dimensions or file type, the settings you used and what you expected to see. For a guide correction, include the page URL and a link to the current platform documentation. Please do not attach private photos, passwords or personal documents; a public sample file or a short description is enough to reproduce most issues.
          </p>
          <p>
            Looking for a quick answer? The <Link href="/support" className="text-[var(--accent)] underline">support page</Link> covers common upload, export, compression and browser questions. The <Link href="/faq" className="text-[var(--accent)] underline">FAQ</Link> explains how local image processing and privacy work. For legal and data-handling details, read our <Link href="/privacy" className="text-[var(--accent)] underline">Privacy Policy</Link> and <Link href="/terms" className="text-[var(--accent)] underline">Terms of Service</Link>.
          </p>
        </section>

        <section aria-labelledby="contact-form-heading" className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-5 sm:p-6">
          <h2 id="contact-form-heading" className="flex items-center gap-2 text-xl font-bold text-[var(--text-primary)] mb-4">
            <EnvelopeSimpleIcon size={20} className="text-[var(--accent)]" aria-hidden="true" />
            Send a message
          </h2>
          <ContactForm />
        </section>
      </div>
    </>
  );
}
