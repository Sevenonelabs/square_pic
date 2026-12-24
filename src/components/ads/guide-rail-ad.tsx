"use client";

import { usePathname } from "next/navigation";
import { AdUnit } from "@/components/ads/ad-unit";
import { useAdConsent } from "@/lib/ad-consent";

/**
 * A sticky 300px rail beside guide articles on large screens. It sits
 * outside the reading column, so it earns view-through without interrupting.
 */
export function GuideRailAd({ paths, settings }: { paths: string[]; settings: { publisher: string; slot: string } }) {
  const pathname = usePathname();
  const status = useAdConsent((state) => state.status);
  const hydrated = useAdConsent((state) => state.hydrated);
  if (!hydrated || status !== "granted" || !paths.includes(pathname)) return null;
  return (
    <aside className="hidden w-[300px] shrink-0 xl:block" aria-label="Advertisements">
      <div className="sticky top-24">
        <AdUnit publisher={settings.publisher} slot={settings.slot} format="rectangle" className="w-full py-4" />
      </div>
    </aside>
  );
}
