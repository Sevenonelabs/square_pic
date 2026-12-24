"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useAdConsent } from "@/lib/ad-consent";

/**
 * Consent gate for Google AdSense. Visitors in the EEA, UK and Switzerland see
 * a choice before the AdSense loader or any ad unit is requested; declining
 * keeps ads off entirely. Choices are stored locally and can be changed from
 * the privacy page.
 */
export function AdConsentBanner() {
  const status = useAdConsent((state) => state.status);
  const hydrated = useAdConsent((state) => state.hydrated);
  const hydrate = useAdConsent((state) => state.hydrate);
  const choose = useAdConsent((state) => state.choose);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  if (!hydrated || status !== "unknown") return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="ad-consent-title"
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 mx-auto max-w-[640px] rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-lg)] sm:inset-x-4 sm:p-5"
    >
      <h2 id="ad-consent-title" className="m-0 text-[15px] font-semibold text-[var(--text-primary)]">
        Ad consent choices
      </h2>
      <p className="mt-2 mb-4 text-sm leading-relaxed text-[var(--text-tertiary)]">
        SquarePic uses Google AdSense to keep its image tools free. With your permission, Google and its partners may use cookies and device identifiers to serve and measure personalized ads. Choose &ldquo;Continue without ads&rdquo; to keep ads off. You can change this choice later in our{" "}
        <Link href="/privacy" className="text-[var(--accent)] underline">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => choose("granted")}
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-foreground)] transition-opacity hover:opacity-90"
        >
          Accept ad cookies
        </button>
        <button
          type="button"
          onClick={() => choose("denied")}
          className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[var(--border-strong)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
        >
          Continue without ads
        </button>
      </div>
    </div>
  );
}
