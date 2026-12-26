"use client";

import { ShieldCheckIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Ref } from "react";
import { TOOL_DOCS } from "@/data/tool-docs";

function resolveDocHref(pathname: string): string | null {
  if (pathname.startsWith("/resize/")) return "/docs/social-media-resizer";
  if (pathname.startsWith("/converter")) return "/docs/image-converter";
  const match = TOOL_DOCS.find((d) => d.toolHref === pathname);
  return match ? `/docs/${match.slug}` : null;
}

export function ToolPageHeader({
  title,
  description,
  eyebrow,
  backLink,
  headingRef,
  headingTabIndex,
  showHeading = true,
}: {
  title?: string;
  description?: string;
  eyebrow?: string;
  backLink?: { href: string; label: string };
  headingRef?: Ref<HTMLHeadingElement>;
  headingTabIndex?: number;
  showHeading?: boolean;
}) {
  const pathname = usePathname();
  const docHref = resolveDocHref(pathname);

  return (
    <header className="relative isolate mx-auto mb-7 flex max-w-[1080px] flex-col items-center pt-4 text-center">
      <div aria-hidden="true" className="hero-backdrop pointer-events-none absolute inset-x-0 top-0 -bottom-40 -z-10" />
      <span className="mb-5 inline-flex items-center gap-2 border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] shadow-[var(--shadow-sm)]">
        <ShieldCheckIcon aria-hidden="true" size={15} weight="fill" className="text-[var(--accent)]" />
        100% in your browser. No uploads. Free.
      </span>
      {backLink && (
        <Link
          href={backLink.href}
          className="mb-3 inline-flex min-h-9 items-center gap-1.5 text-[13px] font-medium text-[var(--text-secondary)] no-underline transition-colors hover:text-[var(--text-primary)]"
        >
          <span aria-hidden="true">←</span>
          {backLink.label}
        </Link>
      )}
      {eyebrow && (
        <p className="mb-3 inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-tertiary)]">
          {eyebrow}
        </p>
      )}
      {showHeading && title && (
        <h1
          ref={headingRef}
          tabIndex={headingTabIndex}
          className="m-0 max-w-[760px] text-balance text-[clamp(2rem,4.4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--text-primary)] outline-none"
        >
          {title}
        </h1>
      )}
      {description && (
        <p className="mb-0 mt-3 max-w-[620px] text-pretty text-[15px] leading-relaxed text-[var(--text-tertiary)]">
          {description}
        </p>
      )}
      {docHref && (
        <Link
          href={docHref}
          className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] no-underline hover:underline"
        >
          Read tool documentation &rarr;
        </Link>
      )}
    </header>
  );
}
