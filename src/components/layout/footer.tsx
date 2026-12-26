import Link from "next/link";
import { BrandMark } from "@/components/layout/brand-mark";
import { TOOL_CATALOG } from "@/data/tool-catalog";

const NAV = [
  { href: "/about", label: "About" },
  { href: "/docs", label: "Docs" },
  { href: "/contact", label: "Contact" },
  { href: "/support", label: "Support" },
  { href: "/faq", label: "FAQ" },
  { href: "/editorial-standards", label: "Editorial" },
  { href: "/updates", label: "Updates" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/disclaimer", label: "Disclaimer" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--border-subtle)] bg-[var(--bg-base)] px-6 py-4 max-md:px-4 lg:py-2">
      <div className="mx-auto grid max-w-[1000px] grid-cols-[1fr_auto_1fr] items-start gap-6 max-md:grid-cols-1 max-md:gap-4 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-x-4 lg:gap-y-1">
        <div className="flex flex-col gap-1 lg:contents">
          <span className="flex items-center gap-2 text-sm font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
            <BrandMark size={18} />
            SquarePic
          </span>
          <p className="m-0 max-w-sm text-xs leading-snug text-[var(--text-tertiary)] max-md:max-w-none lg:col-span-full lg:row-start-2 lg:max-w-none">
            Free image tools that run entirely in your browser. No uploads, no watermarks, no sign-up.{" "}
            <span>
              By <a href="/author/sevenonelabs" className="text-[var(--text-secondary)] underline transition-colors hover:text-[var(--text-primary)]">SevenOneLabs</a>
            </span>
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-4 gap-y-0.5 max-md:justify-start">
          {NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex min-h-7 items-center text-[13px] text-[var(--text-secondary)] no-underline transition-colors hover:text-[var(--text-primary)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex justify-end max-md:justify-start">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            Processed locally on your device
          </span>
        </div>
      </div>

      <div className="mx-auto mt-3 max-w-[1000px] border-t border-[var(--border-subtle)] pt-3 lg:mt-1.5 lg:pt-1.5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-[var(--text-tertiary)]">
          <span className="font-medium text-[var(--text-secondary)]">Tools</span>
          {TOOL_CATALOG.map((tool, idx) => (
            <span key={tool.href} className="inline-flex items-center gap-2.5">
              <Link href={tool.href} className="inline-flex min-h-5 items-center text-[var(--text-tertiary)] no-underline transition-colors hover:text-[var(--text-primary)]">
                {tool.label}
              </Link>
              {idx < TOOL_CATALOG.length - 1 && <span aria-hidden="true" className="text-[var(--border-strong)]">·</span>}
            </span>
          ))}
        </div>
      </div>

      <p className="mx-auto mt-2.5 flex max-w-[1000px] flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[var(--text-tertiary)] max-md:block lg:mt-1">
        <span>&copy; 2026 SquarePic. Free online image toolkit.</span>
        <span aria-hidden="true" className="max-md:hidden">·</span>
        <Link href="/support#contact-form" className="inline-flex min-h-6 items-center text-[var(--text-secondary)] no-underline hover:text-[var(--text-primary)]">
          Contact the SquarePic team
        </Link>
      </p>
    </footer>
  );
}
