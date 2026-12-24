"use client";

import { useEffect, useRef } from "react";
import { useAdConsent } from "@/lib/ad-consent";
import { loadAdSenseScript } from "@/lib/adsense-client";

type AdRequest = Record<string, never>;
type AdSenseWindow = Window & { adsbygoogle?: AdRequest[] };

export type AdFormat = "horizontal" | "rectangle" | "in-article";

const FORMATS: Record<AdFormat, { attrs: Record<string, string>; reserve: string }> = {
  horizontal: { attrs: { "data-ad-format": "horizontal" }, reserve: "min-h-[90px] md:min-h-[280px]" },
  rectangle: { attrs: { "data-ad-format": "rectangle" }, reserve: "min-h-[250px]" },
  "in-article": { attrs: { "data-ad-format": "fluid", "data-ad-layout": "in-article" }, reserve: "min-h-[120px] sm:min-h-[240px]" },
};

type AdUnitProps = {
  publisher: string;
  slot: string;
  /** AdSense responsive layout. Reserves a realistic height while loading. */
  format?: AdFormat;
  /** Tailwind classes for the wrapping <aside>. */
  className?: string;
};

/**
 * A single responsive AdSense placement. Nothing renders and no request is
 * queued until the visitor has made an allowed ad consent choice (see
 * src/components/ads/ad-consent-banner.tsx). The loader script is injected on
 * demand by src/lib/adsense-client.ts, so pages without a granted/resolved
 * slot never load AdSense at all.
 */
export function AdUnit({ publisher, slot, format = "horizontal", className = "mx-auto my-12 w-full max-w-[800px] px-4" }: AdUnitProps) {
  const consentStatus = useAdConsent((state) => state.status);
  const consentHydrated = useAdConsent((state) => state.hydrated);
  const requested = useRef(false);
  const unitRef = useRef<HTMLModElement>(null);
  const cfg = FORMATS[format];
  const allowed = consentHydrated && consentStatus === "granted";

  useEffect(() => {
    if (!allowed || requested.current) return;
    requested.current = true;
    void loadAdSenseScript(publisher).then(() => {
      if (!unitRef.current?.isConnected) return;
      const adWindow = window as AdSenseWindow;
      (adWindow.adsbygoogle ??= []).push({});
    });
  }, [allowed, publisher]);

  if (!allowed) return null;

  return (
    <aside aria-label="Advertisements" className={`${className} has-[ins[data-ad-status=unfilled]]:hidden`}>
      <span className="mb-1 block text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--text-tertiary)]">
        Advertisement
      </span>
      <ins
        ref={unitRef}
        className={`adsbygoogle block ${cfg.reserve}`}
        data-ad-client={publisher}
        data-ad-slot={slot}
        {...cfg.attrs}
      />
    </aside>
  );
}
