"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, MagnifyingGlassIcon, StackIcon } from "@phosphor-icons/react";
import type { ToolDoc } from "@/data/tool-docs";
import type { ToolCategoryId } from "@/data/tool-catalog";
import { ToolGlyph } from "@/components/tool-glyph";

interface DocCategoryGroup {
  id: ToolCategoryId;
  label: string;
  heading: string;
  docs: ToolDoc[];
}

interface DocsIndexClientProps {
  categories: DocCategoryGroup[];
  iconMap: Record<string, string>;
}

export function DocsIndexClient({ categories, iconMap }: DocsIndexClientProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ToolCategoryId | "all">("all");

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    return categories
      .filter((cat) => selectedCategory === "all" || cat.id === selectedCategory)
      .map((cat) => {
        if (!normalizedQuery) return cat;
        const matchingDocs = cat.docs.filter((doc) => {
          const haystack = [
            doc.title,
            doc.summary,
            doc.formats.input,
            doc.formats.output,
            ...doc.controls.map((c) => `${c.name} ${c.description}`),
          ]
            .join(" ")
            .toLowerCase();
          return haystack.includes(normalizedQuery);
        });
        return { ...cat, docs: matchingDocs };
      })
      .filter((cat) => cat.docs.length > 0);
  }, [categories, selectedCategory, normalizedQuery]);

  const totalVisible = filteredCategories.reduce((sum, cat) => sum + cat.docs.length, 0);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter documentation by category">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`min-h-9 rounded-full border px-3.5 text-xs font-semibold transition-colors ${
              selectedCategory === "all"
                ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
            }`}
          >
            All Tools
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`min-h-9 rounded-full border px-3.5 text-xs font-semibold transition-colors ${
                selectedCategory === cat.id
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
              }`}
            >
              {cat.heading}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <label htmlFor="docs-search" className="sr-only">
            Search tool documentation
          </label>
          <MagnifyingGlassIcon
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]"
            aria-hidden="true"
          />
          <input
            id="docs-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools, formats (ICO, 300 DPI)..."
            className="h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-9 pr-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>
      </div>

      {filteredCategories.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center">
          <p className="m-0 text-sm font-medium text-[var(--text-primary)]">
            No documentation matched &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("all");
            }}
            className="mt-3 text-xs font-semibold text-[var(--accent)] hover:underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="space-y-12">
          {filteredCategories.map((cat) => (
            <section key={cat.id} aria-labelledby={`docs-cat-${cat.id}`}>
              <div className="mb-4 flex items-baseline justify-between">
                <h2
                  id={`docs-cat-${cat.id}`}
                  className="m-0 text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)]"
                >
                  {cat.heading}
                </h2>
                <span className="text-xs text-[var(--text-tertiary)]">
                  {cat.docs.length} {cat.docs.length === 1 ? "tool" : "tools"}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cat.docs.map((doc) => (
                  <div
                    key={doc.slug}
                    className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 transition-colors hover:border-[var(--border-strong)]"
                  >
                    <div>
                      <div className="mb-3 flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                            <ToolGlyph path={iconMap[doc.toolHref] ?? ""} size={18} />
                          </span>
                          <h3 className="m-0 text-[15px] font-semibold text-[var(--text-primary)]">
                            {doc.title}
                          </h3>
                        </div>
                        {doc.batchSupported && (
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                            <StackIcon size={12} aria-hidden="true" />
                            Batch
                          </span>
                        )}
                      </div>
                      <p className="m-0 mb-3 text-sm leading-relaxed text-[var(--text-tertiary)]">
                        {doc.summary}
                      </p>
                      <p className="m-0 mb-4 text-xs text-[var(--text-tertiary)]">
                        <span className="font-medium text-[var(--text-secondary)]">Out:</span>{" "}
                        {doc.formats.output}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 border-t border-[var(--border-subtle)] pt-3 text-xs font-medium">
                      <Link
                        href={`/docs/${doc.slug}`}
                        className="inline-flex items-center gap-1 text-[var(--accent)] no-underline hover:underline"
                      >
                        Read docs
                        <ArrowRightIcon size={12} aria-hidden="true" />
                      </Link>
                      <span aria-hidden="true" className="text-[var(--border-strong)]">
                        ·
                      </span>
                      <Link
                        href={doc.toolHref}
                        className="text-[var(--text-secondary)] no-underline hover:text-[var(--text-primary)] hover:underline"
                      >
                        Open tool
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {normalizedQuery && totalVisible > 0 && (
        <p className="mt-6 text-xs text-[var(--text-tertiary)]">
          Showing {totalVisible} matching {totalVisible === 1 ? "tool" : "tools"}.
        </p>
      )}
    </div>
  );
}
