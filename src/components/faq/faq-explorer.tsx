"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowSquareOutIcon,
  CaretDownIcon,
  CheckIcon,
  CpuIcon,
  LinkSimpleIcon,
  MagnifyingGlassIcon,
  RocketLaunchIcon,
  ShareNetworkIcon,
  ShieldCheckIcon,
  SparkleIcon,
  XIcon,
} from "@phosphor-icons/react";
import type { FaqCategory, FaqCategoryId, FaqItem } from "@/app/faq/faq-data";

interface FaqExplorerProps {
  categories: FaqCategory[];
  items: FaqItem[];
}

const CATEGORY_ICONS: Record<FaqCategoryId, typeof RocketLaunchIcon> = {
  "getting-started": RocketLaunchIcon,
  "privacy-metadata": ShieldCheckIcon,
  "formats-limits": CpuIcon,
  "enhance-print-vector": SparkleIcon,
  "social-support": ShareNetworkIcon,
};

const DEFAULT_OPEN_IDS = new Set(["make-square-image-online", "images-uploaded-to-server"]);

export function FaqExplorer({ categories, items }: FaqExplorerProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<FaqCategoryId | "all">("all");
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set(DEFAULT_OPEN_IDS));
  const [searchCollapsedIds, setSearchCollapsedIds] = useState<Set<string>>(() => new Set());
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const openFromHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash) return;
      const target = items.find((item) => item.id === hash);
      if (!target) return;
      setSelectedCategory("all");
      setQuery("");
      setOpenIds((prev) => {
        if (prev.has(target.id)) return prev;
        const next = new Set(prev);
        next.add(target.id);
        return next;
      });
      requestAnimationFrame(() => {
        document.getElementById(target.id)?.scrollIntoView({ behavior: "auto", block: "start" });
      });
    };

    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => {
      window.removeEventListener("hashchange", openFromHash);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, [items]);

  const normalizedQuery = query.trim().toLowerCase();

  const matchingIds = useMemo(() => {
    const matches = new Set<string>();
    for (const item of items) {
      const inCategory = selectedCategory === "all" || item.category === selectedCategory;
      if (!inCategory) continue;
      if (!normalizedQuery) {
        matches.add(item.id);
        continue;
      }
      const haystack = [
        item.question,
        item.answer,
        ...(item.links?.map((l) => l.label) ?? []),
      ]
        .join(" ")
        .toLowerCase();
      if (haystack.includes(normalizedQuery)) {
        matches.add(item.id);
      }
    }
    return matches;
  }, [items, selectedCategory, normalizedQuery]);

  const countsByCategory = useMemo(() => {
    const counts = new Map<FaqCategoryId, number>();
    for (const cat of categories) counts.set(cat.id, 0);
    for (const item of items) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    return counts;
  }, [categories, items]);

  const visibleCategories = useMemo(() => {
    return categories
      .map((category) => ({
        category,
        items: items.filter((item) => item.category === category.id),
        visibleCount: items.filter(
          (item) => item.category === category.id && matchingIds.has(item.id),
        ).length,
      }))
      .filter((group) => group.visibleCount > 0);
  }, [categories, items, matchingIds]);

  const totalVisible = matchingIds.size;
  const allVisibleOpen =
    totalVisible > 0 &&
    Array.from(matchingIds).every((id) =>
      normalizedQuery ? !searchCollapsedIds.has(id) : openIds.has(id),
    );

  const updateQuery = (nextQuery: string) => {
    setQuery(nextQuery);
    setSearchCollapsedIds(new Set());
  };

  const toggleItem = (id: string) => {
    if (normalizedQuery) {
      setSearchCollapsedIds((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });
      return;
    }
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAllVisible = () => {
    if (normalizedQuery) {
      setSearchCollapsedIds(allVisibleOpen ? new Set(matchingIds) : new Set());
      return;
    }
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (allVisibleOpen) {
        for (const id of matchingIds) next.delete(id);
      } else {
        for (const id of matchingIds) next.add(id);
      }
      return next;
    });
  };

  const handleCopyLink = async (id: string) => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    try {
      await navigator.clipboard.writeText(url);
      window.history.replaceState(null, "", `#${id}`);
      setCopiedId(id);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedId(null), 1800);
    } catch {
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  const resetFilters = () => {
    updateQuery("");
    setSelectedCategory("all");
  };

  return (
    <div>
      {/* Search + filter toolbar */}
      <div className="mb-8 border border-[var(--border)] bg-[var(--bg-surface)] p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <label htmlFor="faq-search" className="sr-only">
              Search frequently asked questions
            </label>
            <MagnifyingGlassIcon
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]"
              aria-hidden="true"
            />
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => updateQuery(e.target.value)}
              placeholder="Search questions (300 DPI, ZIP, EXIF, WebP, SVG)..."
              className="h-11 w-full border border-[var(--border)] bg-[var(--bg-elevated)] pl-10 pr-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => updateQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center text-[var(--text-tertiary)] hover:bg-[var(--hover)] hover:text-[var(--text-primary)]"
              >
                <XIcon size={14} aria-hidden="true" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={toggleAllVisible}
            disabled={totalVisible === 0}
            className="inline-flex min-h-11 shrink-0 items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--hover)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {allVisibleOpen ? "Collapse all" : "Expand all"}
          </button>
        </div>

        <div
          className="mt-3 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter questions by topic"
        >
          <button
            type="button"
            aria-pressed={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`min-h-9 border px-3 text-xs font-semibold transition-colors ${
              selectedCategory === "all"
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]"
                : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            }`}
          >
            All topics ({items.length})
          </button>
          {categories.map((cat) => {
            const count = countsByCategory.get(cat.id) ?? 0;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-9 border px-3 text-xs font-semibold transition-colors ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]"
                    : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {cat.shortLabel} ({count})
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-tertiary)]">
          <p className="m-0" aria-live="polite">
            {totalVisible === items.length && !normalizedQuery
              ? `Showing all ${items.length} questions across ${categories.length} topics.`
              : totalVisible === 0
                ? `No questions matched "${query.trim()}".`
                : `Showing ${totalVisible} of ${items.length} questions${normalizedQuery ? ` for "${query.trim()}"` : ""}.`}
          </p>
          {(normalizedQuery || selectedCategory !== "all") && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-semibold text-[var(--accent)] hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Empty state */}
      {totalVisible === 0 && (
        <div className="mb-10 border border-[var(--border)] bg-[var(--bg-surface)] p-8 text-center">
          <p className="m-0 text-base font-semibold text-[var(--text-primary)]">
            No matching answers found
          </p>
          <p className="mx-auto mb-5 mt-2 max-w-[440px] text-sm text-[var(--text-tertiary)]">
            Try a shorter keyword like &ldquo;batch&rdquo;, &ldquo;DPI&rdquo;, &ldquo;transparency&rdquo;, or &ldquo;EXIF&rdquo;, or browse the tool docs.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-10 items-center bg-[var(--primary)] px-4 text-xs font-semibold text-[var(--primary-fg)] hover:bg-[var(--primary-hover)]"
            >
              Show all questions
            </button>
            <Link
              href="/docs"
              className="inline-flex min-h-10 items-center gap-1.5 border border-[var(--border-strong)] px-4 text-xs font-semibold text-[var(--text-primary)] no-underline hover:bg-[var(--hover)]"
            >
              Browse tool docs
              <ArrowRightIcon size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}

      {/* Categories and accordions: keep items in DOM with hidden attribute so SSR HTML always exposes all answers. */}
      <div className="space-y-10">
        {categories.map((category) => {
          const Icon = CATEGORY_ICONS[category.id];
          const categoryItems = items.filter((item) => item.category === category.id);
          const groupMeta = visibleCategories.find((g) => g.category.id === category.id);
          const isGroupVisible = Boolean(groupMeta);

          return (
            <section
              key={category.id}
              id={`topic-${category.id}`}
              hidden={!isGroupVisible}
              aria-labelledby={`heading-${category.id}`}
              className="scroll-mt-20"
            >
              <div className="mb-3 flex flex-wrap items-end justify-between gap-2 border-b border-[var(--border)] pb-2.5">
                <div>
                  <h2
                    id={`heading-${category.id}`}
                    className="m-0 flex items-center gap-2 text-lg font-semibold tracking-[-0.015em] text-[var(--text-primary)]"
                  >
                    <Icon size={18} className="shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    {category.label}
                  </h2>
                  <p className="m-0 mt-1 text-sm text-[var(--text-tertiary)]">
                    {category.description}
                  </p>
                </div>
                <span className="text-xs font-medium text-[var(--text-tertiary)]">
                  {groupMeta?.visibleCount ?? categoryItems.length}{" "}
                  {(groupMeta?.visibleCount ?? categoryItems.length) === 1 ? "question" : "questions"}
                </span>
              </div>

              <div className="border border-[var(--border-subtle)] bg-[var(--bg-elevated)] [&>details:not([hidden])~details:not([hidden])]:border-t [&>details:not([hidden])~details:not([hidden])]:border-[var(--border-subtle)]">
                {categoryItems.map((item) => {
                  const isVisible = matchingIds.has(item.id);
                  const isOpen = normalizedQuery
                    ? isVisible && !searchCollapsedIds.has(item.id)
                    : openIds.has(item.id);

                  return (
                    <details
                      key={item.id}
                      id={item.id}
                      hidden={!isVisible}
                      open={isOpen}
                      className="group scroll-mt-24 open:bg-[var(--bg-surface)]/70"
                    >
                      <summary
                        onClick={(e) => {
                          e.preventDefault();
                          toggleItem(item.id);
                        }}
                        className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-[var(--hover)] sm:px-5 [&::-webkit-details-marker]:hidden"
                      >
                        <h3 className="m-0 text-[0.98rem] font-semibold leading-snug text-[var(--text-primary)] group-open:text-[var(--accent)]">
                          {item.question}
                        </h3>
                        <span className="grid size-7 shrink-0 place-items-center border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-tertiary)] transition-transform duration-200 group-open:rotate-180 group-open:border-[var(--accent)]/30 group-open:text-[var(--accent)]">
                          <CaretDownIcon size={14} weight="bold" aria-hidden="true" />
                        </span>
                      </summary>

                      <div className="border-t border-[var(--border-subtle)] px-4 pb-5 pt-4 sm:px-5">
                        <p className="m-0 max-w-[74ch] text-[0.95rem] leading-relaxed text-[var(--text-secondary)]">
                          {item.answer}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                          {item.links && item.links.length > 0 ? (
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold">
                              {item.links.map((link) =>
                                link.external ? (
                                  <a
                                    key={link.href}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-[var(--accent)] no-underline hover:underline"
                                  >
                                    {link.label}
                                    <ArrowSquareOutIcon size={12} aria-hidden="true" />
                                  </a>
                                ) : (
                                  <Link
                                    key={link.href}
                                    href={link.href}
                                    className="inline-flex items-center gap-1 text-[var(--accent)] no-underline hover:underline"
                                  >
                                    {link.label}
                                    <ArrowRightIcon size={12} aria-hidden="true" />
                                  </Link>
                                ),
                              )}
                            </div>
                          ) : (
                            <span />
                          )}

                          <button
                            type="button"
                            onClick={() => handleCopyLink(item.id)}
                            aria-label={`Copy link to: ${item.question}`}
                            className="inline-flex min-h-8 items-center gap-1.5 border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 text-[11px] font-medium text-[var(--text-tertiary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                          >
                            {copiedId === item.id ? (
                              <>
                                <CheckIcon size={12} weight="bold" className="text-[var(--accent)]" aria-hidden="true" />
                                Copied link
                              </>
                            ) : (
                              <>
                                <LinkSimpleIcon size={12} aria-hidden="true" />
                                Copy link
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </details>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
