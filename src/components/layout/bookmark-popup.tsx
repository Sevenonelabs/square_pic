"use client";

import { useEffect, useState } from "react";
import { BookmarkSimpleIcon, XIcon } from "@phosphor-icons/react";
import { GoogleFavoritesBadge } from "@/components/layout/google-favorites-badge";

const DISMISSED_KEY = "squarepic-bookmark-popup-dismissed";
const SHOW_DELAY_MS = 6_000;

function getBookmarkShortcut() {
  const isMac = navigator.platform.startsWith("Mac");
  // iPadOS can report a Mac platform when requesting desktop sites.
  if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (isMac && navigator.maxTouchPoints > 1)) {
    return "mobile";
  }

  return isMac ? "Cmd" : "Ctrl";
}

export function BookmarkPopup() {
  const [shortcut, setShortcut] = useState<ReturnType<typeof getBookmarkShortcut> | null>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(DISMISSED_KEY)) return;
    } catch {
      // The popup still works when browser storage is blocked.
    }

    const timer = window.setTimeout(() => setShortcut(getBookmarkShortcut()), SHOW_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  function dismiss() {
    setShortcut(null);
    try {
      sessionStorage.setItem(DISMISSED_KEY, "1");
    } catch {
      // React state keeps it dismissed until the next full page load.
    }
  }

  if (!shortcut) return null;

  return (
    <aside
      aria-labelledby="bookmark-popup-title"
      onKeyDown={(event) => {
        if (event.key === "Escape") dismiss();
      }}
      className="bookmark-popup fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-40 max-h-[calc(100dvh_-_2rem)] w-60 max-w-[calc(100%_-_2rem)] overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--bg-menu)]/75 p-3.5 shadow-[var(--shadow-lg)] backdrop-blur-xl backdrop-saturate-[1.5] motion-safe:animate-[fade-up_220ms_var(--ease-out)_both]"
    >
      <div className="flex items-center gap-2 pr-8">
        <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
          <BookmarkSimpleIcon aria-hidden="true" size={15} weight="bold" />
        </span>
        <h2 id="bookmark-popup-title" className="text-[0.875rem] font-semibold">
          Add to bookmarks
        </h2>
      </div>
      <button
        type="button"
        aria-label="Dismiss bookmark popup"
        onClick={dismiss}
        className="absolute right-1.5 top-1.5 grid size-8 cursor-pointer place-items-center rounded-full text-[var(--text-tertiary)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--text-primary)]"
      >
        <XIcon aria-hidden="true" size={15} weight="bold" />
      </button>
      <p className="mt-2 text-[0.78rem] leading-relaxed text-[var(--text-secondary)]">
        {shortcut === "mobile" ? (
          "Open your browser’s menu or Share button to bookmark this page."
        ) : (
          <>
            Press{" "}
            <kbd className="inline-block rounded-md border border-[var(--border)] bg-[var(--bg-surface)]/80 px-1.5 font-mono text-[0.7rem] leading-5 text-[var(--text-primary)]">
              {shortcut} + D
            </kbd>{" "}
            to save this page.
          </>
        )}
      </p>
      <div className="mt-2.5 flex border-t border-[var(--border-subtle)] pt-2.5">
        <GoogleFavoritesBadge className="transition-opacity hover:opacity-85 [&>img]:w-[128px]" openInNewTab />
      </div>
    </aside>
  );
}
