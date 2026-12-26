"use client";

import Link from "next/link";
import { useState } from "react";
import { PlatformIcon } from "@/components/platform-icon";
import presets from "@/data/social-presets.json";

type Platform = keyof typeof presets;

function validEdge(value: string) {
  return /^\d+$/.test(value) && Number(value) >= 1 && Number(value) <= 100000;
}

function pixels(value: number) {
  return value < 1 ? "<1" : Math.round(value);
}

export function PlacementPlanner({ platform }: { platform?: Platform }) {
  const [selected, setSelected] = useState<Platform>("instagram");
  const [width, setWidth] = useState("1200");
  const [height, setHeight] = useState("800");
  const key = platform ?? selected;
  const { label, types } = presets[key];
  const tool = key === "twitter" ? "x-twitter" : key;
  const field = "mt-1 block min-h-11 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 text-base text-[var(--text-primary)]";
  const valid = validEdge(width) && validEdge(height);
  const x = Number(width);
  const y = Number(height);

  return (
    <section aria-label="Photo framing calculator" className="my-8 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-4 sm:p-5 text-base text-[var(--text-secondary)]">
      <h2 className="!mt-0 flex items-center gap-2 text-xl font-bold text-[var(--text-primary)]">
        <PlatformIcon platform={key} size={22} className="shrink-0" />
        How much of your photo will fit?
      </h2>
      <p className="mt-2">Enter the pixel dimensions of your original. Compare a centered crop with fitting the entire photo at 100% zoom and zero padding.</p>
      <div className="my-4 grid grid-cols-2 gap-3 text-sm font-semibold">
        {!platform && <label className="col-span-2">Platform
          <select className={field} value={selected} onChange={(event) => setSelected(event.target.value as Platform)}>
            {Object.entries(presets).map(([id, config]) => <option key={id} value={id}>{config.label}</option>)}
          </select>
        </label>}
        <label>Original width
          <input className={field} inputMode="numeric" value={width} aria-invalid={!validEdge(width)} onChange={(event) => setWidth(event.target.value)} />
        </label>
        <label>Original height
          <input className={field} inputMode="numeric" value={height} aria-invalid={!validEdge(height)} onChange={(event) => setHeight(event.target.value)} />
        </label>
      </div>
      {!valid ? <p role="alert">Enter a whole number from 1 to 100,000 for each edge.</p> : (
        <>
          <p className="text-sm">Select a preset to open the {label} resizer. Set Padding to 0% for these fit estimates. Each bar shows the share of the photo kept after cropping. Pixel counts are rounded.</p>
          <ul className="list-none p-0 mt-3 divide-y divide-white/10">
            {Object.entries(types).map(([id, preset]) => {
              const { w, h } = preset;
              const fit = Math.min(w / x, h / y);
              const fill = Math.max(w / x, h / y);
              const kept = fit / fill;
              const wide = x * h > y * w;
              const cut = (wide ? x : y) * (1 - kept) / 2;
              return (
                <li key={id} className="grid gap-2 py-4 sm:grid-cols-[minmax(0,2fr)_3fr] sm:gap-5">
                  <div>
                    <Link className="font-semibold text-[var(--accent)] underline" href={`/resize/${tool}?preset=${id}#resizer`}>{preset.label}</Link>
                    <p className="text-sm tabular-nums">{w} × {h} px</p>
                    <div aria-hidden="true" className="mt-2 h-1.5 rounded-full bg-[var(--hover-strong)]">
                      <div className="h-full rounded-full bg-[var(--accent)]" style={{ width: `${kept * 100}%` }} />
                    </div>
                  </div>
                  <div className="text-sm leading-relaxed tabular-nums">
                    <p><strong className="text-[var(--text-primary)]">Crop</strong> {cut === 0 ? "keeps every edge." : <>removes {pixels(cut)} px from {wide ? "each side" : "both the top and bottom"} of the original.</>}</p>
                    <p><strong className="text-[var(--text-primary)]">Fit</strong> places the photo at {pixels(x * fit)} × {pixels(y * fit)} px {cut === 0 ? "across the full canvas." : wide ? "between top and bottom borders." : "between side borders."}</p>
                    {fill > 1 && <p className="mt-1 text-[var(--text-primary)]">Filling this canvas requires enlargement.</p>}
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}
