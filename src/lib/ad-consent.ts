"use client";

import { create } from "zustand";

export const AD_CONSENT_STORAGE_KEY = "squarepic-ad-consent";

export type AdConsentChoice = "granted" | "denied";
export type AdConsentStatus = "unknown" | AdConsentChoice;

/**
 * Europe/* covers the EEA, the UK and Switzerland. A few EEA/UK/CH territories
 * report non-European IANA zones, so they are listed explicitly. Over-asking is
 * safer than serving ads without consent.
 */
const EXTRA_CONSENT_TIMEZONES = new Set([
  "Africa/Ceuta",
  "Asia/Famagusta",
  "Asia/Nicosia",
  "Atlantic/Azores",
  "Atlantic/Canary",
  "Atlantic/Faroe",
  "Atlantic/Madeira",
]);

/** Conservative client-side estimate of whether consent must be collected first. */
export function needsAdConsent(): boolean {
  try {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    return timeZone.startsWith("Europe/") || EXTRA_CONSENT_TIMEZONES.has(timeZone);
  } catch {
    return false;
  }
}

function readStoredChoice(): AdConsentChoice | null {
  try {
    const value = window.localStorage.getItem(AD_CONSENT_STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

interface AdConsentStore {
  status: AdConsentStatus;
  hydrated: boolean;
  hydrate: () => void;
  choose: (choice: AdConsentChoice) => void;
  reopen: () => void;
}

export const useAdConsent = create<AdConsentStore>((set, get) => ({
  status: "unknown",
  hydrated: false,
  hydrate: () => {
    if (get().hydrated || typeof window === "undefined") return;
    const stored = readStoredChoice();
    if (stored) {
      set({ status: stored, hydrated: true });
      return;
    }
    // Outside consent regions ads may load without an explicit choice.
    set({ status: needsAdConsent() ? "unknown" : "granted", hydrated: true });
  },
  choose: (choice) => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(AD_CONSENT_STORAGE_KEY, choice);
      } catch {
        // The choice still applies for this page view.
      }
    }
    set({ status: choice, hydrated: true });
  },
  reopen: () => set({ status: "unknown", hydrated: true }),
}));
