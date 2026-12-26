"use client";

import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { useEffect, useState, useSyncExternalStore } from "react";

const key = "squarepic-optional-analytics";

function optedIn() {
  try {
    return localStorage.getItem(key) === "enabled";
  } catch {
    return false;
  }
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function useAnalyticsChoice() {
  return useSyncExternalStore(subscribe, optedIn, () => false);
}

export function AnalyticsPreference() {
  const enabled = useAnalyticsChoice();
  const [error, setError] = useState("");

  function changePreference() {
    try {
      if (enabled) localStorage.removeItem(key);
      else localStorage.setItem(key, "enabled");
      window.location.reload();
    } catch {
      setError("Your browser could not save the analytics preference.");
    }
  }

  return <div className="mb-5">
    <button type="button" aria-pressed={enabled} onClick={changePreference}
      className="min-h-11 rounded-md border border-current px-4 font-semibold">
      Optional analytics {enabled ? "on" : "off"}
    </button>
    <p role="status">{error}</p>
  </div>;
}

export function DeferredGoogleAnalytics({ vercel }: { vercel: boolean }) {
  const enabled = useAnalyticsChoice();
  useEffect(() => {
    // Honor changes in another tab without losing an image being edited here.
    Object.assign(window, { "ga-disable-G-9TTBK0ZDM5": !enabled });
  }, [enabled]);

  if (!enabled) return null;
  return <>
    <Script id="ga-config" strategy="afterInteractive">{`
      window.dataLayer = window.dataLayer || [];
      function gtag() { dataLayer.push(arguments); }
      gtag('consent', 'default', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
      gtag('set', 'ads_data_redaction', true);
      gtag('js', new Date());
      gtag('config', 'G-9TTBK0ZDM5', {
        allow_google_signals: false,
        allow_ad_personalization_signals: false
      });
    `}</Script>
    <Script src="https://www.googletagmanager.com/gtag/js?id=G-9TTBK0ZDM5" strategy="afterInteractive" />
    {vercel && <><Analytics beforeSend={event => optedIn() ? event : null} /><SpeedInsights beforeSend={event => optedIn() ? event : null} /></>}
  </>;
}
