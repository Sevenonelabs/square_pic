"use client";

import Image from "next/image";
import { useState } from "react";

export function DetailComparison({ examples }: { examples: { label: string; width: number; height: number; files: string[] }[] }) {
  const [index, setIndex] = useState(0);
  const { label, width, height, files } = examples[index];
  return (
    <figure className="rounded-xl border border-[var(--border)] p-3">
      <label className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-[var(--text-primary)]">
        Compare the center at 2×
        <select className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-stage)] p-2" value={index} onChange={e => setIndex(Number(e.target.value))}>
          {examples.map(({ label }, i) => <option key={label} value={i}>{label}</option>)}
        </select>
      </label>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {["Original", "JPEG", "WebP"].map((format, i) => (
          <div key={format} className="min-w-0 text-center text-sm">
            <div className="relative mb-2 aspect-square overflow-hidden rounded-lg">
              <Image unoptimized src={`/examples/lab/${files[i]}`} width={width} height={height} alt={`${label}, ${format} center detail`}
                className="absolute left-1/2 top-1/2 h-auto w-auto max-w-none -translate-x-1/2 -translate-y-1/2 scale-200 [image-rendering:pixelated]" />
            </div>
            {format}
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-sm">Each source pixel spans two CSS pixels. PNG matches the original in this test.</figcaption>
    </figure>
  );
}
