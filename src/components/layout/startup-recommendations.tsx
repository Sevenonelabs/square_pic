"use client";

import { useState } from "react";
import Script from "next/script";

export function StartupRecommendations() {
  const [enabled, setEnabled] = useState(false);
  const [failed, setFailed] = useState(false);

  function enable() {
    // Reserve the widget's space before its script can insert the bar.
    document.documentElement.dataset.startupbar = "enabled";
    setEnabled(true);
  }

  return (
    <div className="mt-3 text-center text-xs text-[#718096]">
      {!enabled && (
        <button
          type="button"
          onClick={enable}
          className="inline-flex min-h-8 items-center text-xs text-[#718096] hover:text-[#abb8c7] underline underline-offset-4 transition-colors opacity-75 hover:opacity-100"
        >
          Discover featured projects
        </button>
      )}
      {enabled && (
        <div className="mt-2 text-xs">
          <Script
            src="https://startupbar.co/widget/loader.js"
            data-startup-id="1a065196-b7e8-4bec-9e25-1af9492b9cc0"
            strategy="afterInteractive"
            onError={() => {
              delete document.documentElement.dataset.startupbar;
              setFailed(true);
            }}
          />
          <p role="status" className="m-0 text-[#8d9aaa]">
            {failed ? "Recommendations could not load." : "Startup recommendations enabled."}
          </p>
          <a
            href="https://startupbar.co"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-8 items-center text-[var(--accent)] underline mt-1"
          >
            Visit StartupBar →
          </a>
        </div>
      )}
    </div>
  );
}
