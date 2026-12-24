let loaderPromise: Promise<void> | null = null;

/**
 * Loads the AdSense loader on demand, only after ad consent is granted and an
 * ad unit actually mounts. `data-npa-on-unknown-consent` asks Google to serve
 * non-personalized ads if its own consent signal has not resolved yet.
 */
export function loadAdSenseScript(publisher: string): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (loaderPromise) return loaderPromise;

  loaderPromise = new Promise<void>((resolve) => {
    const script = document.createElement("script");
    script.async = true;
    script.crossOrigin = "anonymous";
    script.dataset.squarepicAdsense = "true";
    script.dataset.npaOnUnknownConsent = "true";
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(publisher)}`;
    script.addEventListener("load", () => resolve(), { once: true });
    script.addEventListener("error", () => resolve(), { once: true });
    document.head.appendChild(script);
  });

  return loaderPromise;
}
