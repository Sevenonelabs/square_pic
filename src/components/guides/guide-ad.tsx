"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

type Settings = { publisher: string; slot: string };
type AdRequest = Record<string, never>;
type AdSenseWindow = Window & { adsbygoogle?: AdRequest[] };

function DisplayAd({ publisher, slot }: Settings) {
  const requested = useRef(false);
  const unitRef = useRef<HTMLModElement>(null);

  function requestAd() {
    if (requested.current || !unitRef.current) return;
    requested.current = true;
    const adWindow: AdSenseWindow = window;
    (adWindow.adsbygoogle ??= []).push({});
  }

  return (
    <aside aria-label="Advertisements" className="mx-auto my-12 w-full max-w-[800px] px-4 has-[ins[data-ad-status=unfilled]]:hidden">
      <ins
        ref={unitRef}
        className="adsbygoogle block min-h-[90px]"
        data-ad-client={publisher}
        data-ad-slot={slot}
        data-ad-format="horizontal"
      />
      <Script
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisher}`}
        crossOrigin="anonymous"
        strategy="lazyOnload"
        onReady={requestAd}
        onLoad={requestAd}
      />
    </aside>
  );
}

export function GuideAd({ paths, settings }: { paths: string[]; settings: Settings }) {
  const path = usePathname();
  return paths.includes(path) ? <DisplayAd key={path} {...settings} /> : null;
}
