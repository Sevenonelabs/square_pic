"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { TOOL_CATALOG } from "@/data/tool-catalog";
import { AdUnit } from "@/components/ads/ad-unit";

// Home keeps its own single banner; the export slot serves the dedicated tool pages.
const TOOL_HREFS = TOOL_CATALOG.map((t) => t.href).filter((href) => href !== "/");

function isToolPage(pathname: string) {
  return TOOL_HREFS.some((href) => pathname === href || pathname.startsWith(`${href}/`));
}

/**
 * The highest-value impression on a tool page: after the visitor has already
 * downloaded their result. Nothing renders until a download event fires, so
 * the editing surface stays ad-free while it is in use.
 */
export function PostExportAd({ settings }: { settings: { publisher: string; slot: string } }) {
  const pathname = usePathname();
  const [shownFor, setShownFor] = useState<string | null>(null);

  useEffect(() => {
    if (!isToolPage(pathname)) return;
    const onDownload = () => setShownFor(pathname);
    window.addEventListener("squarepic:download", onDownload);
    return () => window.removeEventListener("squarepic:download", onDownload);
  }, [pathname]);

  if (shownFor !== pathname || !isToolPage(pathname)) return null;

  return (
    <div className="mx-auto w-full max-w-[720px] px-4 pb-10">
      <div className="border-t border-[var(--border-subtle)] pt-2">
        <AdUnit publisher={settings.publisher} slot={settings.slot} format="rectangle" className="mx-auto w-full max-w-[336px]" />
      </div>
    </div>
  );
}
