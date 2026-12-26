"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function FooterBar({ children }: { children: ReactNode }) {
  const footer = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [mode, setMode] = useState<"closed" | "preview" | "open">("closed");
  const visible = mode !== "closed";

  useEffect(() => {
    if (!visible) return;
    function dismiss(event: Event) {
      if (!footer.current?.contains(event.target as Node)) setMode("closed");
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (footer.current?.contains(document.activeElement)) toggle.current?.focus();
      setMode("closed");
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    window.addEventListener("scroll", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("scroll", dismiss);
    };
  }, [visible]);

  return (
    <footer
      ref={footer}
      className="sticky bottom-0 z-40 mt-auto shrink-0 bg-[var(--bg-base)] pb-[env(safe-area-inset-bottom)]"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse" && !visible) setMode("preview");
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse" && !footer.current?.querySelector(":focus-visible")) setMode("closed");
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMode("closed");
      }}
    >
      <button
        ref={toggle}
        type="button"
        aria-expanded={visible}
        aria-controls="footer-links"
        onClick={() => setMode(mode === "open" ? "closed" : "open")}
        className="flex h-[var(--footer-height)] w-full cursor-pointer items-center justify-center gap-2 border-t border-[var(--border-subtle)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
      >
        SquarePic · Tools &amp; site links
        <svg aria-hidden="true" className={visible ? "rotate-180" : ""} width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="m3 10 5-5 5 5" />
        </svg>
      </button>
      <div
        id="footer-links"
        hidden={!visible}
        className="absolute inset-x-0 bottom-full max-h-[70dvh] overflow-y-auto overscroll-contain border-t border-[var(--border-subtle)] bg-[var(--bg-base)] px-6 py-4 shadow-[0_-8px_24px_rgb(0_0_0/0.06)] max-md:px-4 lg:py-2"
        onClick={(event) => {
          if ((event.target as Element).closest("a")) setMode("closed");
        }}
      >
        {children}
      </div>
    </footer>
  );
}
