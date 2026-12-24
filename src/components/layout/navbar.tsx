"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookmarkSimpleIcon,
  BookOpenIcon,
  CaretLeftIcon,
  CompassIcon,
  FileTextIcon,
  ListIcon,
  LockKeyIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  RulerIcon,
  SidebarSimpleIcon,
  SquareHalfIcon,
  XIcon,
} from "@phosphor-icons/react";
import { PINNED_HREFS, TOOL_CATALOG, type CatalogTool } from "@/data/tool-catalog";
import { BrandMark } from "@/components/layout/brand-mark";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { ToolGlyph } from "@/components/tool-glyph";
import { useUI } from "@/lib/ui-store";

const PRIMARY_NAV = [
  { href: "/", label: "New edit", Icon: SquareHalfIcon },
  { href: "/#tools", label: "Tools", Icon: CompassIcon },
  { href: "/docs", label: "Docs", Icon: FileTextIcon },
  { href: "/guides", label: "Guides", Icon: BookOpenIcon },
  { href: "/image-size-calculator", label: "Image sizes", Icon: RulerIcon },
];

const HEADER_NAV = [
  { href: "/", label: "Home" },
  { href: "/#tools", label: "Tools" },
  { href: "/docs", label: "Docs" },
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

function SidebarLink({
  tool,
  active,
  onNavigate,
  compact = false,
  showPinned = false,
}: {
  tool: CatalogTool;
  active: boolean;
  onNavigate?: () => void;
  compact?: boolean;
  showPinned?: boolean;
}) {
  return (
    <Link
      href={tool.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`sidebar-link group ${compact ? "min-h-9 py-1.5 text-[13px]" : "min-h-10 text-sm"} ${active ? "is-active" : ""}`}
    >
      <ToolGlyph path={tool.icon} size={compact ? 16 : 18} filled={tool.iconFilled} className="shrink-0 text-[var(--text-secondary)]" />
      <span className="min-w-0 flex-1 truncate">{compact ? tool.shortLabel : tool.label}</span>
      {showPinned && !active && (
        <PlusIcon aria-hidden="true" size={14} className="shrink-0 text-[var(--text-tertiary)] opacity-0 transition-opacity group-hover:opacity-100" />
      )}
    </Link>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="sidebar-label flex items-center gap-1.5">
      {children}
    </p>
  );
}

function SidebarContent({ onNavigate, onClose, onCollapse }: { onNavigate?: () => void; onClose?: () => void; onCollapse?: () => void }) {
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  const pinned = PINNED_HREFS
    .map((href) => TOOL_CATALOG.find((tool) => tool.href === href))
    .filter((tool): tool is CatalogTool => Boolean(tool));
  const rest = TOOL_CATALOG.filter((tool) => !PINNED_HREFS.includes(tool.href));
  const isGuides = pathname.startsWith("/guides");
  const isDocs = pathname.startsWith("/docs");
  const isCalculator = pathname.startsWith("/image-size-calculator");
  const isToolPage = !isGuides && !isDocs && !isCalculator && pathname !== "/" && !["/about", "/contact", "/support", "/faq", "/privacy", "/terms", "/disclaimer", "/author", "/editorial-standards", "/updates"].some((p) => pathname.startsWith(p));

  const q = query.trim().toLowerCase();
  const matches = (tool: CatalogTool) => !q || tool.label.toLowerCase().includes(q) || tool.shortLabel.toLowerCase().includes(q);
  const visiblePinned = pinned.filter(matches);
  const visibleRest = rest.filter(matches);
  const noResults = q.length > 0 && visiblePinned.length === 0 && visibleRest.length === 0;

  // Keep the current tool in view when navigating from a long list.
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    const active = container.querySelector<HTMLElement>('[aria-current="page"]');
    if (!active) return;
    const containerRect = container.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    if (activeRect.top < containerRect.top) {
      container.scrollTop -= containerRect.top - activeRect.top + 12;
    } else if (activeRect.bottom > containerRect.bottom) {
      container.scrollTop += activeRect.bottom - containerRect.bottom + 12;
    }
  }, [pathname]);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex h-16 shrink-0 items-center justify-between px-4">
        <Link href="/" onClick={onNavigate} className="flex min-h-10 items-center gap-2.5 rounded-lg pr-2 no-underline" aria-label="SquarePic home">
          <BrandMark />
          <span className="text-[17px] font-semibold tracking-[-0.01em] text-[var(--text-primary)]">SquarePic</span>
        </Link>
        {onCollapse ? (
          <button
            type="button"
            onClick={onCollapse}
            aria-label="Hide sidebar"
            className="grid size-9 place-items-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--text-primary)]"
          >
            <CaretLeftIcon aria-hidden="true" size={18} weight="bold" />
          </button>
        ) : onClose ? (
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Close navigation menu"
            className="grid size-10 place-items-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--text-primary)]"
          >
            <XIcon aria-hidden="true" size={19} />
          </button>
        ) : null}
      </div>

      <div ref={scrollRef} className="sidebar-scroll min-h-0 flex-1 overflow-y-auto px-3 pb-4">
        <label className="mb-4 flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 transition-colors focus-within:border-[var(--accent)]/50 focus-within:bg-[var(--bg-elevated)]">
          <MagnifyingGlassIcon aria-hidden="true" size={15} className="shrink-0 text-[var(--text-tertiary)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a tool…"
            aria-label="Filter tools"
            className="h-9 w-full min-w-0 bg-transparent text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-tertiary)] [&::-webkit-search-cancel-button]:hidden"
          />
        </label>

        <nav aria-label="Main navigation" className="flex flex-col gap-0.5">
          {PRIMARY_NAV.map(({ href, label, Icon }) => {
            const active = href === "/" ? pathname === "/" : href === "/#tools" ? isToolPage : href === "/docs" ? isDocs : href === "/guides" ? isGuides : isCalculator;
            return (
              <Link
                key={href}
                href={href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={`sidebar-link min-h-10 text-sm font-medium ${active ? "is-active" : ""}`}
              >
                <Icon aria-hidden="true" size={19} className="shrink-0" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        {visiblePinned.length > 0 && (
          <div className="mt-5">
            <SectionLabel>
              <BookmarkSimpleIcon aria-hidden="true" size={12} weight="fill" />
              Pinned
            </SectionLabel>
            <div className="flex flex-col gap-0.5">
              {visiblePinned.map((tool) => (
                <SidebarLink key={tool.href} tool={tool} active={isActive(tool.href)} onNavigate={onNavigate} compact showPinned />
              ))}
            </div>
          </div>
        )}

        {(visibleRest.length > 0 || !q) && (
          <div className="mt-5">
            <SectionLabel>
              {q ? "Results" : "All tools"}
              <span className="ml-auto font-medium normal-case tracking-normal text-[var(--text-tertiary)]">
                {visibleRest.length + visiblePinned.length}
              </span>
            </SectionLabel>
            <div className="flex flex-col gap-0.5">
              {visibleRest.map((tool) => (
                <SidebarLink key={tool.href} tool={tool} active={isActive(tool.href)} onNavigate={onNavigate} compact />
              ))}
            </div>
          </div>
        )}

        {noResults && (
          <p className="mt-6 px-2 text-[13px] leading-relaxed text-[var(--text-tertiary)]">
            No tools match “{query.trim()}”.
          </p>
        )}
      </div>

      <div className="shrink-0 border-t border-[var(--border-subtle)] p-3">
        <div className="mb-2.5 flex flex-wrap gap-x-3 gap-y-1 px-1 text-[11px] text-[var(--text-tertiary)]">
          <Link href="/about" onClick={onNavigate} className="no-underline hover:text-[var(--text-primary)]">About</Link>
          <Link href="/privacy" onClick={onNavigate} className="no-underline hover:text-[var(--text-primary)]">Privacy</Link>
          <Link href="/terms" onClick={onNavigate} className="no-underline hover:text-[var(--text-primary)]">Terms</Link>
          <Link href="/disclaimer" onClick={onNavigate} className="no-underline hover:text-[var(--text-primary)]">Disclaimer</Link>
          <Link href="/contact" onClick={onNavigate} className="no-underline hover:text-[var(--text-primary)]">Contact</Link>
        </div>
        <div className="mb-3 flex items-start gap-2 rounded-xl bg-[var(--bg-surface)] px-3 py-2.5 text-xs leading-relaxed text-[var(--text-tertiary)]">
          <LockKeyIcon aria-hidden="true" size={15} weight="fill" className="mt-px shrink-0 text-[var(--success)]" />
          <span>Private by design. Files stay on your device.</span>
        </div>
        <ThemeToggle />
      </div>
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const openSidebar = useUI((s) => s.openSidebar);
  const closeSidebar = useUI((s) => s.closeSidebar);

  useEffect(() => {
    useUI.getState().hydrate();
  }, []);

  useEffect(() => {
    if (!open) return;
    const main = document.querySelector<HTMLElement>(".app-main");
    const mobilebar = document.querySelector<HTMLElement>(".app-mobilebar");
    const drawer = drawerRef.current;
    const menuButton = menuButtonRef.current;
    if (main) main.inert = true;
    if (mobilebar) mobilebar.inert = true;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !drawer) return;
      const focusables = Array.from(drawer.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )).filter((el) => el.getClientRects().length > 0);
      if (!focusables.length) {
        event.preventDefault();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (event.shiftKey) {
        if (active === first || !drawer.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !drawer.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (main) main.inert = false;
      if (mobilebar) mobilebar.inert = false;
      menuButton?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <aside className="app-sidebar hidden lg:flex" aria-label="SquarePic sidebar">
        <SidebarContent onCollapse={closeSidebar} />
      </aside>

      <button
        type="button"
        onClick={openSidebar}
        aria-label="Show sidebar"
        className="sidebar-show-btn size-10 place-items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-sidebar)] text-[var(--text-secondary)] shadow-[var(--shadow-md)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--text-primary)]"
      >
        <SidebarSimpleIcon aria-hidden="true" size={19} />
      </button>

      <header className="app-mobilebar lg:hidden">
        <Link href="/" onClick={() => setOpen(false)} className="flex min-h-10 items-center gap-2 rounded-lg pr-2 no-underline" aria-label="SquarePic home">
          <BrandMark />
          <span className="text-base font-semibold tracking-[-0.01em] text-[var(--text-primary)]">SquarePic</span>
        </Link>
        <div className="flex items-center gap-1">
          <ThemeToggle compact />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="grid size-10 place-items-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--text-primary)]"
          >
            <ListIcon aria-hidden="true" size={21} />
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close navigation menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-[var(--bg-overlay)] backdrop-blur-[2px]"
          />
          <div ref={drawerRef} id="mobile-navigation" className="app-drawer absolute inset-y-0 left-0 w-[min(310px,86vw)] border-r border-[var(--border-subtle)] bg-[var(--bg-sidebar)] shadow-[var(--shadow-lg)]">
            <SidebarContent onNavigate={() => setOpen(false)} onClose={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}

export function TopHeader() {
  const pathname = usePathname();
  const openSidebar = useUI((s) => s.openSidebar);

  return (
    <header className="app-topbar">
      <div className="flex min-w-0 items-center gap-4">
        <div className="topbar-brand-when-collapsed items-center gap-2.5">
          <button
            type="button"
            onClick={openSidebar}
            aria-label="Show sidebar"
            className="grid size-8 place-items-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--text-primary)]"
          >
            <SidebarSimpleIcon aria-hidden="true" size={18} />
          </button>
          <Link href="/" className="flex items-center gap-2 no-underline" aria-label="SquarePic home">
            <BrandMark size={20} />
            <span className="text-[15px] font-semibold tracking-[-0.01em] text-[var(--text-primary)]">SquarePic</span>
          </Link>
        </div>

        <nav aria-label="Header navigation" className="flex items-center gap-1">
          {HEADER_NAV.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : item.href === "/#tools"
                  ? false
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex h-8 items-center rounded-lg px-3 text-sm font-medium no-underline transition-colors ${
                  active
                    ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--hover)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex items-center gap-2">
        <Link
          href="/disclaimer"
          className={`hidden xl:inline-flex h-8 items-center rounded-lg px-2.5 text-xs font-medium no-underline transition-colors ${
            pathname === "/disclaimer"
              ? "bg-[var(--accent-soft)] text-[var(--accent)]"
              : "text-[var(--text-tertiary)] hover:bg-[var(--hover)] hover:text-[var(--text-primary)]"
          }`}
        >
          Disclaimer
        </Link>
        <ThemeToggle compact />
      </div>
    </header>
  );
}
