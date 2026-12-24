"use client";

import { useEffect } from "react";
import { useAdConsent } from "@/lib/ad-consent";
import { loadAdSenseScript } from "@/lib/adsense-client";

/**
 * Loads the AdSense tag site-wide once ad consent is granted, even on pages
 * that only show an ad after a download. Ad units still render only inside
 * their placements. Visitors who decline ad cookies never load the script.
 */
export function AdSenseLoader({ publisher }: { publisher: string }) {
  const status = useAdConsent((state) => state.status);
  const hydrated = useAdConsent((state) => state.hydrated);

  useEffect(() => {
    if (!hydrated || status !== "granted") return;
    void loadAdSenseScript(publisher);
  }, [hydrated, status, publisher]);

  return null;
}
