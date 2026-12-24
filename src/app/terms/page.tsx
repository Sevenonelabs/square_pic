import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbSchema } from "@/components/schema-scripts";
import { SITE_URL as SITE } from "@/lib/constants";

export const metadata: Metadata = pageMetadata({
  "title": "Terms of Service",
  "description": "Review the terms for using SquarePic image tools, including acceptable use, intellectual property, service availability, and limitations.",
  "path": "/terms"
});

export default function TermsPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: SITE }, { name: "Terms of Service", url: `${SITE}/terms` }]} />
      <div className="max-w-[680px] w-full mx-auto px-4 py-8">
      <h1 className="text-center text-[2rem] font-extrabold tracking-tight mb-2">Terms of Service</h1>
      <p className="text-center text-base text-[var(--text-tertiary)] mb-6">Last updated: October 9, 2026</p>

      <section className="mb-6">
        <h2 className="text-[0.875rem] font-bold uppercase tracking-[0.06em] text-[var(--accent)] mb-2 pb-1.5 border-b border-[var(--border-subtle)] flex items-center gap-2">
          <span className="bg-[var(--primary)] text-[var(--primary-fg)] text-[0.875rem] font-extrabold w-4 h-4 inline-flex items-center justify-center rounded-sm shrink-0">1</span>
          Acceptance of Terms
        </h2>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-4">
          By using SquarePic, you agree to these terms of service. If you do not agree, please do not use our tools.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-[0.875rem] font-bold uppercase tracking-[0.06em] text-[var(--accent)] mb-2 pb-1.5 border-b border-[var(--border-subtle)] flex items-center gap-2">
          <span className="bg-[var(--primary)] text-[var(--primary-fg)] text-[0.875rem] font-extrabold w-4 h-4 inline-flex items-center justify-center rounded-sm shrink-0">2</span>
          Use of Service
        </h2>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-4">
          SquarePic provides free online image editing tools for personal and commercial use. You may use our tools to edit, resize, crop, and convert images. You are responsible for ensuring you have the rights to edit and use any images you upload.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-[0.875rem] font-bold uppercase tracking-[0.06em] text-[var(--accent)] mb-2 pb-1.5 border-b border-[var(--border-subtle)] flex items-center gap-2">
          <span className="bg-[var(--primary)] text-[var(--primary-fg)] text-[0.875rem] font-extrabold w-4 h-4 inline-flex items-center justify-center rounded-sm shrink-0">3</span>
          No Warranty
        </h2>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-4">
          SquarePic is provided &ldquo;as is&rdquo; without warranty of any kind. While we strive to keep the tools available and functional, we do not guarantee uninterrupted service.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-[0.875rem] font-bold uppercase tracking-[0.06em] text-[var(--accent)] mb-2 pb-1.5 border-b border-[var(--border-subtle)] flex items-center gap-2">
          <span className="bg-[var(--primary)] text-[var(--primary-fg)] text-[0.875rem] font-extrabold w-4 h-4 inline-flex items-center justify-center rounded-sm shrink-0">4</span>
          Limitation of Liability
        </h2>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-4">
          SquarePic shall not be liable for any damages arising from the use or inability to use our tools. All image processing is client-side, and we are not responsible for any data loss.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-[0.875rem] font-bold uppercase tracking-[0.06em] text-[var(--accent)] mb-2 pb-1.5 border-b border-[var(--border-subtle)] flex items-center gap-2">
          <span className="bg-[var(--primary)] text-[var(--primary-fg)] text-[0.875rem] font-extrabold w-4 h-4 inline-flex items-center justify-center rounded-sm shrink-0">5</span>
          Intellectual Property
        </h2>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-4">
          SquarePic and its tools are provided for free use. You retain all rights to the images you process using our tools. We do not claim any ownership over your content. The SquarePic brand name, logo, and website design are our intellectual property and may not be reproduced without permission.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-[0.875rem] font-bold uppercase tracking-[0.06em] text-[var(--accent)] mb-2 pb-1.5 border-b border-[var(--border-subtle)] flex items-center gap-2">
          <span className="bg-[var(--primary)] text-[var(--primary-fg)] text-[0.875rem] font-extrabold w-4 h-4 inline-flex items-center justify-center rounded-sm shrink-0">6</span>
          Changes to Terms
        </h2>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-4">
          We reserve the right to update these terms at any time. Continued use of SquarePic after changes constitutes acceptance of the new terms. We encourage you to review this page periodically for any updates.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-[0.875rem] font-bold uppercase tracking-[0.06em] text-[var(--accent)] mb-2 pb-1.5 border-b border-[var(--border-subtle)] flex items-center gap-2">
          <span className="bg-[var(--primary)] text-[var(--primary-fg)] text-[0.875rem] font-extrabold w-4 h-4 inline-flex items-center justify-center rounded-sm shrink-0">7</span>
          Contact
        </h2>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-2">
          If you have any questions about these terms, please reach out through our <Link href="/support" className="text-[var(--accent)] no-underline hover:underline">support page</Link> or email us directly.
        </p>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed mb-2">
          <strong className="text-[var(--text-primary)]">Contact:</strong> <Link href="/support#contact-form" className="text-[var(--accent)] no-underline hover:underline">Support contact form</Link>
        </p>
        <p className="text-[0.95rem] text-[var(--text-tertiary)] leading-relaxed">
          <strong className="text-[var(--text-primary)]">Project:</strong> <a href="https://github.com/Sevenonelabs/square_pic" target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] no-underline hover:underline">github.com/Sevenonelabs/square_pic</a>
        </p>
      </section>
    </div>
    </>
  );
}

