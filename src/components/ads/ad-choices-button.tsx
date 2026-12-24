"use client";

import { useAdConsent } from "@/lib/ad-consent";

/** Lets visitors revisit the consent banner and change or withdraw consent. */
export function AdChoicesButton() {
  const reopen = useAdConsent((state) => state.reopen);
  const hydrated = useAdConsent((state) => state.hydrated);
  if (!hydrated) return null;
  return (
    <button
      type="button"
      onClick={reopen}
      className="inline-flex min-h-11 items-center text-[0.95rem] font-medium text-[var(--accent)] underline"
    >
      Change ad consent choices
    </button>
  );
}
