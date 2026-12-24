import Image from "next/image";
import Link from "next/link";
import { GoogleFavoritesBadge } from "@/components/layout/google-favorites-badge";
import { TOOL_CATALOG } from "@/data/tool-catalog";

const NAV = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/support", label: "Support" },
  { href: "/faq", label: "FAQ" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--border-subtle)] px-6 py-10 max-md:px-4">
      <div className="mx-auto grid max-w-[1000px] grid-cols-[1fr_auto_1fr] items-start gap-8 max-md:grid-cols-1 max-md:gap-6">
        <div className="flex flex-col gap-2">
          <span className="flex items-center gap-2 text-base font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
            <Image src="/images/logo-icon.svg" alt="" width={20} height={20} aria-hidden="true" className="brand-mark size-5 shrink-0" />
            SquarePic
          </span>
          <p className="m-0 max-w-xs text-sm leading-relaxed text-[var(--text-tertiary)] max-md:max-w-none">
            Free image tools that run entirely in your browser. No uploads, no watermarks, no sign-up.
          </p>
          <p className="m-0 max-w-xs text-sm leading-relaxed text-[var(--text-tertiary)] max-md:max-w-none">
            Managed by <a href="https://www.7shivam1.blog" target="_blank" rel="noopener noreferrer" className="text-[var(--text-secondary)] underline transition-colors hover:text-[var(--text-primary)]">Shivam</a>.
          </p>
          <GoogleFavoritesBadge className="mt-1 opacity-90 transition-opacity hover:opacity-100" />
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-1 max-md:justify-start">
          {NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex min-h-10 items-center text-sm text-[var(--text-secondary)] no-underline transition-colors hover:text-[var(--text-primary)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex justify-end max-md:justify-start">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            Processed locally on your device
          </span>
        </div>
      </div>

      <div className="mx-auto mt-7 max-w-[1000px] border-t border-[var(--border-subtle)] pt-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[var(--text-tertiary)]">
          <span className="font-medium text-[var(--text-secondary)]">Tools</span>
          {TOOL_CATALOG.map((tool, idx) => (
            <span key={tool.href} className="inline-flex items-center gap-3">
              <Link href={tool.href} className="text-[var(--text-tertiary)] no-underline transition-colors hover:text-[var(--text-primary)]">
                {tool.label}
              </Link>
              {idx < TOOL_CATALOG.length - 1 && <span aria-hidden="true" className="text-[var(--border-strong)]">·</span>}
            </span>
          ))}
        </div>
      </div>

      <p className="mx-auto mt-6 flex max-w-[1000px] flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-[var(--text-tertiary)] max-md:block">
        <span>&copy; 2026 SquarePic. Free online image toolkit.</span>
        <span aria-hidden="true" className="max-md:hidden">·</span>
        <Link href="/support#contact-form" className="inline-flex min-h-10 items-center text-[var(--text-secondary)] no-underline hover:text-[var(--text-primary)]">
          Contact the SquarePic team
        </Link>
      </p>
    </footer>
  );
}
