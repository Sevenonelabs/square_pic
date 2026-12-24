"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { AdUnit } from "@/components/ads/ad-unit";
import { useAdConsent } from "@/lib/ad-consent";

type Settings = { publisher: string; slot: string };

/** Walk up to the direct child of the article so ads split sections, not widgets. */
function childOfArticle(node: Element, article: HTMLElement): Element | null {
  let n: Element = node;
  while (n.parentElement && n.parentElement !== article) n = n.parentElement;
  return n.parentElement === article ? n : null;
}

/**
 * Places up to two in-article ad units inside guide content without editing
 * every guide page: anchors are inserted after the first section and around
 * 60% scroll depth, and React portals render the actual AdUnit there.
 */
export function GuideInArticleAds({ paths, settings }: { paths: string[]; settings: Settings }) {
  const pathname = usePathname();
  const status = useAdConsent((state) => state.status);
  const hydrated = useAdConsent((state) => state.hydrated);
  const allowed = hydrated && status === "granted";
  const [anchors, setAnchors] = useState<{ id: string; el: HTMLDivElement }[]>([]);

  useEffect(() => {
    if (!allowed || !paths.includes(pathname)) return;
    let cancelled = false;
    const created: HTMLDivElement[] = [];

    // The article DOM is only settled after commit; build anchors in a
    // microtask so state updates happen outside the synchronous effect body.
    queueMicrotask(() => {
      const article = document.querySelector<HTMLElement>("main article");
      if (cancelled || !article) return;

      const sections = Array.from(article.querySelectorAll("h2"));
      // Short articles get no in-article ads (AdSense needs substantial content around them).
      if (sections.length < 3) return;

      const spots: Element[] = [sections[1]];
      if (sections.length >= 4) spots.push(sections[3]);

      const next = spots.map((h2, i) => {
        const target = childOfArticle(h2, article);
        if (!target) return null;
        const el = document.createElement("div");
        el.className = "guide-inarticle-ad";
        article.insertBefore(el, target);
        created.push(el);
        return { id: `${pathname}#${i}`, el };
      }).filter((a): a is { id: string; el: HTMLDivElement } => a !== null);
      setAnchors(next);
    });

    return () => {
      cancelled = true;
      created.forEach((el) => el.remove());
    };
  }, [allowed, pathname, paths]);

  if (!allowed) return null;

  // Drop anchor entries from a previous guide; cleanup already removed their nodes.
  return anchors
    .filter((a) => a.id.startsWith(`${pathname}#`))
    .map((a) =>
    createPortal(
      <AdUnit publisher={settings.publisher} slot={settings.slot} format="in-article" className="w-full" />,
      a.el,
      a.id,
    ),
  );
}
