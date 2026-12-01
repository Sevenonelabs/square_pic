"use client";

import { useEffect, useState } from "react";
import { BookmarkSimpleIcon, XIcon } from "@phosphor-icons/react";
import { GooglePreferredSourceBadge } from "@/components/layout/google-preferred-source-badge";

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
      className="bookmark-popup fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 w-72 max-w-[calc(100%_-_2rem)] max-h-[calc(100dvh_-_2rem)] overflow-y-auto rounded-lg border border-white/15 bg-[#101419] p-3.5 shadow-[0_12px_36px_rgba(0,0,0,0.45)] motion-safe:animate-[fade-up_220ms_var(--ease-out)_both]"
    >
      <div className="flex items-center gap-2.5 pr-9">
        <span className="grid size-8 shrink-0 place-items-center rounded-md border border-accent/30 bg-accent/10 text-accent">
          <BookmarkSimpleIcon aria-hidden="true" size={17} weight="bold" />
        </span>
        <h2 id="bookmark-popup-title" className="text-[0.9375rem] font-semibold">
          Add to bookmarks
        </h2>
      </div>
      <button
        type="button"
        aria-label="Dismiss bookmark popup"
        onClick={dismiss}
        className="absolute top-2 right-2 grid size-11 cursor-pointer place-items-center rounded-md text-text-tertiary hover:bg-white/5 hover:text-text-primary"
      >
        <XIcon aria-hidden="true" size={17} weight="bold" />
      </button>
      <p className="mt-2.5 text-[0.8125rem] leading-relaxed text-text-secondary">
        {shortcut === "mobile" ? (
          "Open your browser’s menu or Share button to bookmark this page."
        ) : (
          <>
            Press{" "}
            <kbd className="inline-block rounded-sm border border-white/15 bg-white/5 px-1.5 font-mono text-xs leading-5 text-text-primary">
              {shortcut} + D
            </kbd>{" "}
            to save this page.
          </>
        )}
      </p>
      <div className="mt-3 flex border-t border-white/10 pt-3">
        <GooglePreferredSourceBadge className="hover:brightness-125" openInNewTab />
      </div>
    </aside>
  );
}
