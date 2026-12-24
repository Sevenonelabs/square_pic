"use client";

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
    <header className="mx-auto mb-7 flex max-w-[720px] flex-col items-center text-center">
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
          className="m-0 text-balance text-[clamp(1.75rem,3.2vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)] outline-none"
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
