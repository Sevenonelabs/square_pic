"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRightIcon, CheckIcon, MagnifyingGlassIcon, PlusIcon } from "@phosphor-icons/react";
import { TOOL_CATALOG, TOOL_CATEGORIES, type ToolCategoryId } from "@/data/tool-catalog";
import { RESIZE_LINKS, CONVERT_LINKS } from "@/data/tool-navigation";
import { PlatformIcon } from "@/components/platform-icon";
import { ToolGlyph } from "@/components/tool-glyph";

export function ToolLinks({ current }: { current?: string }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | ToolCategoryId>("all");

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = useMemo(
    () => TOOL_CATALOG.filter((tool) => {
      const matchesCategory = category === "all" || tool.category === category;
      const matchesQuery = !normalizedQuery || `${tool.label} ${tool.desc}`.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    }),
    [category, normalizedQuery],
  );
  const groups = TOOL_CATEGORIES
    .map((group) => ({ ...group, tools: filtered.filter((tool) => tool.category === group.id) }))
    .filter((group) => group.tools.length > 0);
  const showResources = !normalizedQuery;

  return (
    <section id="tools" aria-labelledby="more-tools-title" className="mx-auto w-full max-w-[1000px] scroll-mt-8 px-4 pb-12 pt-8 max-md:px-4">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
            {current ? "SquarePic toolkit" : "All SquarePic tools"}
          </p>
          <h2 id="more-tools-title" className="m-0 text-[26px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            {current ? "More tools" : "Tools"}
          </h2>
        </div>
        <label className="relative flex h-11 w-full items-center sm:w-[260px]">
          <MagnifyingGlassIcon aria-hidden="true" size={17} className="pointer-events-none absolute left-3.5 text-[var(--text-tertiary)]" />
          <span className="sr-only">Search tools</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search tools"
            className="h-11 w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] pl-10 pr-4 text-sm text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-tertiary)] focus:border-[var(--border-strong)]"
          />
        </label>
      </div>

      <div className="mb-7 flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Tool categories">
        <button
          type="button"
          role="tab"
          aria-selected={category === "all"}
          onClick={() => setCategory("all")}
          className="inline-flex h-9 items-center rounded-full px-3.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] aria-selected:bg-[var(--accent-soft)] aria-selected:text-[var(--accent)] aria-selected:ring-1 aria-selected:ring-inset aria-selected:ring-[var(--accent)]/25"
        >
          All
        </button>
        {TOOL_CATEGORIES.map((group) => (
          <button
            key={group.id}
            type="button"
            role="tab"
            aria-selected={category === group.id}
            onClick={() => setCategory(group.id)}
            className="inline-flex h-9 items-center rounded-full px-3.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] aria-selected:bg-[var(--accent-soft)] aria-selected:text-[var(--accent)] aria-selected:ring-1 aria-selected:ring-inset aria-selected:ring-[var(--accent)]/25"
          >
            {group.label}
          </button>
        ))}
      </div>

      {groups.length === 0 && (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-8 text-center text-sm text-[var(--text-secondary)]">
          No tools match “{query}”. Try “compress”, “crop” or “upscale”.
        </div>
      )}

      <div className="flex flex-col gap-8">
        {groups.map((group) => (
          <div key={group.id} id={group.id === "edit" ? "edit-tools" : group.id === "optimize" ? "convert-tools" : "enhance-tools"}>
            <h3 className="mb-2.5 flex items-center gap-1 text-[15px] font-semibold text-[var(--text-primary)]">
              {group.heading}
              <span aria-hidden="true" className="text-[var(--text-tertiary)]">›</span>
            </h3>
            <div className="grid grid-cols-1 gap-x-4 gap-y-0.5 md:grid-cols-2">
              {group.tools.map((tool) => {
                const isCurrent = current === tool.href;
                return (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className="tool-row group flex min-h-[62px] items-center gap-3 rounded-xl px-3 py-2.5 text-left no-underline transition-colors hover:bg-[var(--hover)]"
                  >
                    <span
                      aria-hidden="true"
                      className="grid size-9 shrink-0 place-items-center rounded-[10px] ring-1 ring-inset ring-[var(--border-subtle)]"
                      style={{ backgroundColor: `color-mix(in srgb, ${tool.color} 13%, var(--bg-elevated))`, color: tool.color }}
                    >
                      <ToolGlyph path={tool.icon} size={19} filled={tool.iconFilled} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[15px] font-medium leading-5 text-[var(--text-primary)]">{tool.label}</span>
                      <span className="block truncate text-[13px] leading-5 text-[var(--text-tertiary)]">{tool.desc}</span>
                    </span>
                    {isCurrent ? (
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[var(--accent)]">
                        <CheckIcon aria-hidden="true" size={16} weight="bold" />
                        <span className="max-sm:sr-only">Open</span>
                      </span>
                    ) : (
                      <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full text-[var(--text-tertiary)] transition-colors group-hover:bg-[var(--hover)] group-hover:text-[var(--text-primary)]">
                        <PlusIcon size={18} className="group-hover:hidden" />
                        <ArrowUpRightIcon size={17} className="hidden group-hover:block" />
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {showResources && (
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div id="resize-images" className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <h3 className="m-0 text-[15px] font-semibold text-[var(--text-primary)]">Resize for a platform</h3>
            <p className="mb-4 mt-1 text-[13px] leading-relaxed text-[var(--text-tertiary)]">Pick a platform, then choose the exact post, profile or banner size.</p>
            <div className="flex flex-wrap gap-2">
              {RESIZE_LINKS.map((platform) => (
                <Link
                  key={platform.href}
                  href={platform.href}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 text-[13px] font-medium text-[var(--text-secondary)] no-underline transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <PlatformIcon platform={platform.key} className="size-4 shrink-0" />
                  <span>{platform.label}</span>
                </Link>
              ))}
            </div>
          </div>
          <div id="convert-images" className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <h3 className="m-0 text-[15px] font-semibold text-[var(--text-primary)]">Convert a format</h3>
            <p className="mb-4 mt-1 text-[13px] leading-relaxed text-[var(--text-tertiary)]">Jump straight to a pair conversion for photos, transparent art or icons.</p>
            <div className="flex flex-wrap gap-2">
              {CONVERT_LINKS.map((format) => (
                <Link
                  key={format.href}
                  href={format.href}
                  className="inline-flex min-h-10 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 text-[13px] font-medium text-[var(--text-secondary)] no-underline transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  {format.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
