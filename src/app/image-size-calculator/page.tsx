"use client";

import { ToolPageHeader } from "@/components/ui/tool-page-header";
import PRESETS from "@/data/social-presets.json";
import { PlatformIcon } from "@/components/platform-icon";
import { useRef, useState } from "react";
import { trackToolEvent } from "@/lib/analytics";
import Link from "next/link";
import { motion } from "motion/react";
import { BreadcrumbSchema, FAQPageSchema, WebAppSchema } from "@/components/schema-scripts";
import { SITE_URL as SITE } from "@/lib/constants";

const PLATFORMS = [
  { key: "instagram", label: "Instagram" },
  { key: "facebook", label: "Facebook" },
  { key: "x-twitter", label: "X (Twitter)" },
  { key: "linkedin", label: "LinkedIn" },
  { key: "tiktok", label: "TikTok" },
  { key: "youtube", label: "YouTube" },
  { key: "pinterest", label: "Pinterest" },
  { key: "snapchat", label: "Snapchat" },
  { key: "twitch", label: "Twitch" },
  { key: "reddit", label: "Reddit" },
  { key: "whatsapp", label: "WhatsApp" },
  { key: "telegram", label: "Telegram" },
  { key: "discord", label: "Discord" },
];

const QUICK_SIZES = [
  { label: "1080 × 1080", note: "1:1", w: "1080", h: "1080" },
  { label: "1080 × 1350", note: "4:5", w: "1080", h: "1350" },
  { label: "1080 × 1920", note: "9:16", w: "1080", h: "1920" },
  { label: "1200 × 630", note: "OG", w: "1200", h: "630" },
  { label: "1920 × 1080", note: "16:9", w: "1920", h: "1080" },
  { label: "3840 × 2160", note: "4K", w: "3840", h: "2160" },
];

const ASPECT_RATIO_TABLE = [
  { ratio: "1:1", decimal: "1.00:1", pixels: "1080 × 1080, 1200 × 1200, 2048 × 2048", use: "Profile avatars, square feed posts, product tiles" },
  { ratio: "4:5", decimal: "0.80:1", pixels: "1080 × 1350, 2400 × 3000", use: "Portrait social posts, 8 × 10 in prints" },
  { ratio: "2:3", decimal: "0.67:1", pixels: "1000 × 1500, 1200 × 1800", use: "Pinterest Pins, vertical DSLR photos, 4 × 6 in prints" },
  { ratio: "3:4", decimal: "0.75:1", pixels: "1500 × 2000, 2048 × 2732", use: "iPad displays, 18 × 24 in posters" },
  { ratio: "4:3", decimal: "1.33:1", pixels: "1600 × 1200, 4000 × 3000", use: "Smartphone sensors, tablets, classic slides" },
  { ratio: "3:2", decimal: "1.50:1", pixels: "1200 × 800, 6000 × 4000", use: "Full-frame and APS-C cameras, 6 × 4 in prints" },
  { ratio: "16:9", decimal: "1.78:1", pixels: "1280 × 720, 1920 × 1080, 3840 × 2160", use: "YouTube thumbnails, HD and 4K displays, presentations" },
  { ratio: "9:16", decimal: "0.56:1", pixels: "1080 × 1920, 720 × 1280", use: "Stories, Reels, TikTok vertical art, phone lock screens" },
  { ratio: "21:9", decimal: "2.37:1*", pixels: "2560 × 1080, 3440 × 1440", use: "Ultrawide desktop monitors (*3440:1440 is 43:18)" },
];

const PRINT_TABLE = [
  { size: "4 × 6 in", cm: "10.2 × 15.2 cm", px300: "1200 × 1800 px", ratio: "2:3" },
  { size: "5 × 7 in", cm: "12.7 × 17.8 cm", px300: "1500 × 2100 px", ratio: "5:7" },
  { size: "8 × 10 in", cm: "20.3 × 25.4 cm", px300: "2400 × 3000 px", ratio: "4:5" },
  { size: "8.5 × 11 in (Letter)", cm: "21.6 × 27.9 cm", px300: "2550 × 3300 px", ratio: "17:22" },
  { size: "A4 (ISO)", cm: "21.0 × 29.7 cm", px300: "2480 × 3508 px", ratio: "1:1.414" },
  { size: "16 × 20 in", cm: "40.6 × 50.8 cm", px300: "4800 × 6000 px", ratio: "4:5" },
  { size: "24 × 36 in", cm: "61.0 × 91.4 cm", px300: "7200 × 10800 px", ratio: "2:3" },
];

const FAQ_ITEMS = [
  {
    question: "How do I resize an image without stretching it?",
    answer:
      "Change only one side and scale the other side by the same ratio. For a 1200 × 800 image resized to 1080 px wide, multiply 800 by (1080 / 1200) to get 720 px tall. This calculator computes either dimension automatically.",
  },
  {
    question: "How do I calculate aspect ratio from width and height?",
    answer:
      "Divide both pixel dimensions by their greatest common divisor (GCD). For 1920 × 1080, the GCD is 120, which simplifies to 16:9. You can also express it as a decimal by dividing width by height (1.778:1).",
  },
  {
    question: "What is the difference between aspect ratio and resolution?",
    answer:
      "Aspect ratio describes shape (such as 16:9 or 1:1). Resolution describes how many pixels fill that shape (such as 1920 × 1080 or 3840 × 2160). Two images can share the same aspect ratio while having very different pixel counts.",
  },
  {
    question: "Does DPI or PPI affect how an image looks on a screen?",
    answer:
      "No. Screens display pixel dimensions directly, so a 1200 × 800 image saved at 72 DPI looks identical in a web browser to the same file saved at 300 DPI. DPI and PPI matter when converting pixels to physical print size.",
  },
  {
    question: "What pixel dimensions do I need for 4K, 2K, and 1080p?",
    answer:
      "Full HD (1080p) is 1920 × 1080 px (2.07 MP). 2K QHD is 2560 × 1440 px (3.69 MP). 4K UHD is 3840 × 2160 px (8.29 MP). All three use a 16:9 aspect ratio.",
  },
  {
    question: "Why does my 16:9 photo crop when printed at 8 × 10 inches?",
    answer:
      "A 16:9 image has a 1.78:1 ratio, while an 8 × 10 print is 5:4 (1.25:1). To fill the paper without white borders, the printer must trim the left and right edges. Crop intentionally first so you control what stays in frame.",
  },
  {
    question: "Can this calculator predict compressed JPG or WebP file size?",
    answer:
      "No. Encoded byte size depends on image detail, color complexity, format, and quality setting. The RGBA readout above estimates uncompressed browser canvas memory (width × height × 4 bytes), not download size. Use the Image Compressor to reach a KB or MB target.",
  },
];

const ALL_TYPES = Object.entries(PRESETS).flatMap(([platform, p]) =>
  Object.entries(p.types).map(([key, t]) => ({
    platform: platform === "twitter" ? "x-twitter" : platform,
    key,
    label: t.label,
    w: t.w,
    h: t.h,
  }))
);

function greatestCommonDivisor(a: number, b: number): number {
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

function validDimension(value: number): boolean {
  return Number.isInteger(value) && value > 0 && value <= 100000;
}

function formatInches(px: number, ppi: number): string {
  return (px / ppi).toFixed(px / ppi >= 10 ? 1 : 2);
}

function formatCm(px: number, ppi: number): string {
  return ((px / ppi) * 2.54).toFixed(1);
}

export default function ImageSizeCalculatorPage() {
  const [searchW, setSearchW] = useState("1200");
  const [searchH, setSearchH] = useState("800");
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);
  const [lockMode, setLockMode] = useState<"width" | "height">("width");
  const [targetValue, setTargetValue] = useState("1080");
  const lastCalculation = useRef("");

  const w = Number(searchW);
  const h = Number(searchH);
  const hasValidInput = validDimension(w) && validDimension(h);
  const divisor = hasValidInput ? greatestCommonDivisor(w, h) : 1;
  const ratioW = hasValidInput ? w / divisor : 0;
  const ratioH = hasValidInput ? h / divisor : 0;
  const megapixels = hasValidInput ? (w * h) / 1_000_000 : 0;
  const uncompressedMiB = hasValidInput ? (w * h * 4) / (1024 * 1024) : 0;

  const targetNum = Number(targetValue);
  const computedOther =
    hasValidInput && validDimension(targetNum)
      ? lockMode === "width"
        ? Math.round((targetNum * h) / w)
        : Math.round((targetNum * w) / h)
      : 0;
  const outW = lockMode === "width" ? targetNum : computedOther;
  const outH = lockMode === "height" ? targetNum : computedOther;
  const canResize = hasValidInput && validDimension(outW) && validDimension(outH);
  const scaleFactor = hasValidInput && canResize ? outW / w : 1;

  const recordCalculation = () => {
    if (!searchW || !searchH) return;
    const signature = `${searchW}:${searchH}:${lockMode}:${targetValue}`;
    if (lastCalculation.current === signature) return;
    lastCalculation.current = signature;
    trackToolEvent(hasValidInput && canResize ? "processing_success" : "processing_error", "calculator");
  };

  const ratioMatches = hasValidInput
    ? ALL_TYPES.filter((t) => t.w * h === t.h * w && (t.w !== w || t.h !== h))
    : [];

  const matches = hasValidInput ? ALL_TYPES.filter((t) => t.w === w && t.h === h) : [];

  const filteredTypes = selectedPlatform ? ALL_TYPES.filter((t) => t.platform === selectedPlatform) : ALL_TYPES;

  const previewScale = hasValidInput ? Math.min(1, 120 / Math.max(w, h)) : 1;
  const previewW = hasValidInput ? Math.max(24, Math.round(w * previewScale)) : 90;
  const previewH = hasValidInput ? Math.max(24, Math.round(h * previewScale)) : 60;

  const linkClass = "text-[var(--accent)] hover:underline";

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE },
          { name: "Image Size Calculator", url: `${SITE}/image-size-calculator` },
        ]}
      />
      <WebAppSchema
        name="SquarePic - Image Size Calculator"
        url={`${SITE}/image-size-calculator`}
        description="Calculate aspect ratio, megapixels, proportional resize dimensions, and 300 PPI print size, then open a matching image preset."
        dateModified="2026-12-26"
      />
      <FAQPageSchema questions={FAQ_ITEMS} />

      <section className="mx-auto w-full max-w-[840px] px-3 py-4 sm:px-4 sm:py-6">
        <ToolPageHeader
          title="Image Size Calculator"
          description="Calculate aspect ratio, megapixels, proportional resize dimensions, and physical print sizes at 72, 200, or 300 PPI."
        />

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-6">
          <h2 className="mb-3 text-[0.95rem] font-extrabold text-[var(--text-primary)]">
            Aspect ratio, resize, and print calculator
          </h2>

          <div className="mb-4 flex flex-wrap gap-1.5" aria-label="Quick pixel dimension presets">
            {QUICK_SIZES.map((preset) => {
              const active = searchW === preset.w && searchH === preset.h;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setSearchW(preset.w);
                    setSearchH(preset.h);
                  }}
                  className={`inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-md border px-2.5 text-xs font-semibold transition-colors ${
                    active
                      ? "border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent)]"
                      : "border-[var(--border)] bg-[var(--hover)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{preset.label}</span>
                  <span className="text-[11px] opacity-75">{preset.note}</span>
                </button>
              );
            })}
          </div>

          <div className="mb-4 flex items-end gap-3">
            <div className="flex-1">
              <label htmlFor="image-width" className="mb-1 block text-[13px] font-medium text-[var(--text-tertiary)]">
                Original width (px)
              </label>
              <input
                id="image-width"
                type="number"
                min="1"
                max="100000"
                step="1"
                value={searchW}
                onChange={(e) => setSearchW(e.target.value)}
                onBlur={recordCalculation}
                placeholder="e.g. 1200"
                className="w-full rounded-md border border-[var(--border)] bg-[var(--hover)] px-3 py-2 text-[0.9rem] text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent)]"
              />
            </div>
            <span className="pb-2 text-[1.2rem] text-[var(--text-tertiary)]">×</span>
            <div className="flex-1">
              <label htmlFor="image-height" className="mb-1 block text-[13px] font-medium text-[var(--text-tertiary)]">
                Original height (px)
              </label>
              <input
                id="image-height"
                type="number"
                min="1"
                max="100000"
                step="1"
                value={searchH}
                onChange={(e) => setSearchH(e.target.value)}
                onBlur={recordCalculation}
                placeholder="e.g. 800"
                className="w-full rounded-md border border-[var(--border)] bg-[var(--hover)] px-3 py-2 text-[0.9rem] text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--accent)]"
              />
            </div>
          </div>

          {(searchW !== "" || searchH !== "") && !hasValidInput && (
            <p className="mt-3 text-sm text-[var(--text-tertiary)]" role="status">
              Enter whole pixel dimensions from 1 to 100,000 for both fields.
            </p>
          )}

          {hasValidInput && (
            <div className="mt-4 border-t border-[var(--border)] pt-5">
              <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_140px] sm:items-center">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-2" aria-live="polite" aria-atomic="true">
                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--hover)] p-3">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
                      Aspect ratio
                    </span>
                    <span className="mt-0.5 block text-base font-extrabold text-[var(--text-primary)]">
                      {ratioW}:{ratioH}
                    </span>
                    <span className="block text-xs text-[var(--text-tertiary)]">
                      {(w / h).toFixed(3)}:1 ({w >= h ? (w === h ? "Square" : "Landscape") : "Portrait"})
                    </span>
                  </div>
                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--hover)] p-3">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
                      Total pixels
                    </span>
                    <span className="mt-0.5 block text-base font-extrabold text-[var(--text-primary)]">
                      {megapixels >= 0.1 ? `${megapixels.toFixed(2)} MP` : `${(w * h).toLocaleString("en-US")} px`}
                    </span>
                    <span className="block text-xs text-[var(--text-tertiary)]">
                      {(w * h).toLocaleString("en-US")} pixels
                    </span>
                  </div>
                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--hover)] p-3">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
                      Print at 300 PPI
                    </span>
                    <span className="mt-0.5 block text-base font-extrabold text-[var(--text-primary)]">
                      {formatInches(w, 300)} × {formatInches(h, 300)} in
                    </span>
                    <span className="block text-xs text-[var(--text-tertiary)]">
                      {formatCm(w, 300)} × {formatCm(h, 300)} cm
                    </span>
                  </div>
                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--hover)] p-3">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
                      Canvas RGBA memory
                    </span>
                    <span className="mt-0.5 block text-base font-extrabold text-[var(--text-primary)]">
                      {uncompressedMiB >= 0.1 ? `${uncompressedMiB.toFixed(1)} MiB` : `${Math.round(w * h * 4 / 1024)} KiB`}
                    </span>
                    <span className="block text-xs text-[var(--text-tertiary)]">Uncompressed RAM</span>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-stage)] p-3">
                  <div
                    className="flex items-center justify-center rounded-sm border-2 border-[var(--accent)] bg-[var(--accent-soft)] text-[11px] font-bold text-[var(--accent)]"
                    style={{ width: `${previewW}px`, height: `${previewH}px` }}
                    aria-label={`Shape preview for ${ratioW} by ${ratioH} ratio`}
                  >
                    {ratioW <= 99 && ratioH <= 99 ? `${ratioW}:${ratioH}` : `${(w / h).toFixed(2)}:1`}
                  </div>
                  <span className="mt-2 text-[11px] text-[var(--text-tertiary)]">
                    {w} × {h} px
                  </span>
                </div>
              </div>

              <div className="mt-5 rounded-lg border border-[var(--border)] p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[var(--text-primary)]">
                    Proportional resize (keeps aspect ratio)
                  </span>
                  <div className="inline-flex rounded-md border border-[var(--border)] bg-[var(--hover)] p-0.5" role="group" aria-label="Dimension to set">
                    <button
                      type="button"
                      onClick={() => setLockMode("width")}
                      className={`cursor-pointer rounded px-2.5 py-1 text-xs font-semibold ${
                        lockMode === "width"
                          ? "bg-[var(--primary)] text-[var(--primary-fg)]"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      Set width
                    </button>
                    <button
                      type="button"
                      onClick={() => setLockMode("height")}
                      className={`cursor-pointer rounded px-2.5 py-1 text-xs font-semibold ${
                        lockMode === "height"
                          ? "bg-[var(--primary)] text-[var(--primary-fg)]"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      Set height
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <div>
                    <label htmlFor="target-dimension" className="mb-1 block text-xs text-[var(--text-tertiary)]">
                      New {lockMode} (px)
                    </label>
                    <input
                      id="target-dimension"
                      type="number"
                      min="1"
                      max="100000"
                      step="1"
                      value={targetValue}
                      onChange={(e) => setTargetValue(e.target.value)}
                      onBlur={recordCalculation}
                      className="w-full max-w-[180px] rounded-md border border-[var(--border)] bg-[var(--hover)] px-3 py-2 text-[0.9rem] text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
                    />
                  </div>
                  <div className="text-sm text-[var(--text-tertiary)]" aria-live="polite" aria-atomic="true">
                    {canResize ? (
                      <>
                        <p className="m-0">
                          Result: <strong className="text-[var(--text-primary)]">{outW} × {outH} px</strong>
                        </p>
                        <p className="m-0 mt-0.5 text-xs">
                          Scale factor: <strong className="text-[var(--text-primary)]">{scaleFactor.toFixed(2)}×</strong>
                          {scaleFactor > 1 ? " (enlarges source)" : scaleFactor < 1 ? " (shrinks source)" : " (no change)"}
                        </p>
                      </>
                    ) : (
                      "Choose a dimension that keeps both output sides between 1 and 100,000 px."
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <caption className="mb-2 text-left text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
                    Physical print size for {w} × {h} px
                  </caption>
                  <thead>
                    <tr className="border-b border-[var(--border)] text-[var(--text-tertiary)]">
                      <th scope="col" className="py-2 pr-3 font-semibold">Print density</th>
                      <th scope="col" className="py-2 pr-3 font-semibold">Inches</th>
                      <th scope="col" className="py-2 font-semibold">Centimeters</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { ppi: 300, note: "300 PPI (standard print)" },
                      { ppi: 200, note: "200 PPI (posters / large)" },
                      { ppi: 72, note: "72 PPI (screen tag)" },
                    ].map((row) => (
                      <tr key={row.ppi} className="border-b border-[var(--border-subtle)]">
                        <th scope="row" className="py-2 pr-3 font-medium text-[var(--text-primary)]">
                          {row.note}
                        </th>
                        <td className="py-2 pr-3 text-[var(--text-secondary)]">
                          {formatInches(w, row.ppi)} × {formatInches(h, row.ppi)} in
                        </td>
                        <td className="py-2 text-[var(--text-secondary)]">
                          {formatCm(w, row.ppi)} × {formatCm(h, row.ppi)} cm
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {ratioMatches.length > 0 && (
                <div className="mt-4">
                  <h3 className="mb-2 text-sm font-bold text-[var(--text-primary)]">
                    Presets with the same aspect ratio ({ratioW}:{ratioH})
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {ratioMatches.slice(0, 8).map((t) => (
                      <Link
                        key={`${t.platform}-${t.key}`}
                        href={`/resize/${t.platform}?preset=${t.key}#resizer`}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--hover)] px-2.5 py-1 text-xs font-medium text-[var(--accent)] no-underline hover:border-[var(--accent)]/40 hover:underline"
                      >
                        {PLATFORMS.find((p) => p.key === t.platform)?.label} {t.label}: {t.w} × {t.h}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {matches.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 rounded-md border border-[var(--accent)]/20 bg-[var(--accent)]/8 p-3"
            >
              <p className="m-0 text-sm font-semibold text-[var(--text-primary)]">
                Exact preset matches for {w} × {h}:
              </p>
              <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                {matches.map((m) => {
                  const plat = PLATFORMS.find((p) => p.key === m.platform);
                  return (
                    <Link
                      key={`${m.platform}-${m.key}`}
                      href={`/resize/${m.platform}?preset=${m.key}#resizer`}
                      className="text-sm text-[var(--accent)] no-underline hover:underline"
                    >
                      {plat?.label || m.platform}: {m.label} ({m.w} × {m.h})
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <div className="mx-auto w-full max-w-[840px] px-4 py-8">
        <div className="mb-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <h2 className="mb-3 text-[0.95rem] font-extrabold text-[var(--text-primary)]">
            Browse presets by platform
          </h2>
          <div className="mb-4 flex flex-wrap gap-2">
            {PLATFORMS.map((p) => (
              <button
                key={p.key}
                type="button"
                onClick={() => setSelectedPlatform(selectedPlatform === p.key ? null : p.key)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1.5 text-[0.875rem] font-bold transition-all ${
                  selectedPlatform === p.key
                    ? "border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent)] shadow-[var(--shadow-sm)]"
                    : "border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--hover)] hover:text-[var(--text-primary)]"
                }`}
              >
                <PlatformIcon platform={p.key} className="size-4 shrink-0" />
                <span>{p.label}</span>
              </button>
            ))}
          </div>

          {selectedPlatform && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="flex flex-col gap-1.5">
                {filteredTypes.map((t) => (
                  <Link
                    key={`${t.platform}-${t.key}`}
                    href={`/resize/${t.platform}?preset=${t.key}#resizer`}
                    className="flex items-center justify-between rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 no-underline transition-all hover:border-[var(--border)] hover:bg-[var(--hover)]"
                  >
                    <span className="text-[0.875rem] font-semibold text-[var(--text-primary)]">{t.label}</span>
                    <span className="text-[0.875rem] font-bold text-[var(--accent)]">
                      {t.w} × {t.h}
                    </span>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        <section className="mb-10">
          <h2 className="mb-3 text-[1.25rem] font-extrabold text-[var(--text-primary)]">
            Standard aspect ratios and pixel sizes
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-[var(--text-tertiary)]">
            Aspect ratio measures width relative to height. Two images with the same ratio scale cleanly into each other without cropping or distortion. For a full breakdown, read the{" "}
            <Link href="/guides/aspect-ratio-guide" className={linkClass}>
              aspect ratio guide
            </Link>
            .
          </p>
          <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] text-xs uppercase tracking-wider text-[var(--text-tertiary)]">
                  <th scope="col" className="px-4 py-3 font-semibold">Ratio</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Decimal</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Common pixel sizes</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Typical uses</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {ASPECT_RATIO_TABLE.map((row) => (
                  <tr key={row.ratio}>
                    <th scope="row" className="whitespace-nowrap px-4 py-2.5 font-semibold text-[var(--text-primary)]">
                      {row.ratio}
                    </th>
                    <td className="whitespace-nowrap px-4 py-2.5 text-[var(--text-secondary)]">{row.decimal}</td>
                    <td className="px-4 py-2.5 text-[var(--text-secondary)]">{row.pixels}</td>
                    <td className="px-4 py-2.5 text-[var(--text-tertiary)]">{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="mb-3 text-[1.25rem] font-extrabold text-[var(--text-primary)]">
            Common print sizes at 300 PPI
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-[var(--text-tertiary)]">
            These pixel counts assume 300 pixels per inch before bleed or margins. Need to embed a 300 DPI tag in your file? Open the{" "}
            <Link href="/dpi-converter" className={linkClass}>
              300 DPI Converter
            </Link>{" "}
            or read{" "}
            <Link href="/guides/image-resolution-vs-dpi-vs-ppi" className={linkClass}>
              resolution vs DPI vs PPI
            </Link>
            .
          </p>
          <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] text-xs uppercase tracking-wider text-[var(--text-tertiary)]">
                  <th scope="col" className="px-4 py-3 font-semibold">Print size</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Metric</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Pixels at 300 PPI</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Ratio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {PRINT_TABLE.map((row) => (
                  <tr key={row.size}>
                    <th scope="row" className="whitespace-nowrap px-4 py-2.5 font-semibold text-[var(--text-primary)]">
                      {row.size}
                    </th>
                    <td className="whitespace-nowrap px-4 py-2.5 text-[var(--text-secondary)]">{row.cm}</td>
                    <td className="whitespace-nowrap px-4 py-2.5 text-[var(--text-secondary)]">{row.px300}</td>
                    <td className="whitespace-nowrap px-4 py-2.5 text-[var(--text-tertiary)]">{row.ratio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="mb-3 text-[1.25rem] font-extrabold text-[var(--text-primary)]">
            Image calculation formulas
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <h3 className="m-0 mb-1.5 text-sm font-bold text-[var(--text-primary)]">Proportional height</h3>
              <p className="m-0 font-mono text-xs text-[var(--accent)]">New Height = round(New Width × Height ÷ Width)</p>
              <p className="m-0 mt-2 text-xs leading-relaxed text-[var(--text-tertiary)]">
                Keeps the exact aspect ratio when resizing. For 1200 × 800 at 1080 px wide, the height is 720 px.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <h3 className="m-0 mb-1.5 text-sm font-bold text-[var(--text-primary)]">Simplified aspect ratio</h3>
              <p className="m-0 font-mono text-xs text-[var(--accent)]">Ratio = (Width ÷ GCD) : (Height ÷ GCD)</p>
              <p className="m-0 mt-2 text-xs leading-relaxed text-[var(--text-tertiary)]">
                GCD is the greatest common divisor. 1920 and 1080 share a GCD of 120, giving 16:9.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <h3 className="m-0 mb-1.5 text-sm font-bold text-[var(--text-primary)]">Megapixels</h3>
              <p className="m-0 font-mono text-xs text-[var(--accent)]">MP = (Width × Height) ÷ 1,000,000</p>
              <p className="m-0 mt-2 text-xs leading-relaxed text-[var(--text-tertiary)]">
                A 4000 × 3000 photo contains 12,000,000 pixels, or 12.0 MP.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <h3 className="m-0 mb-1.5 text-sm font-bold text-[var(--text-primary)]">Print size in inches</h3>
              <p className="m-0 font-mono text-xs text-[var(--accent)]">Inches = Pixels ÷ PPI</p>
              <p className="m-0 mt-2 text-xs leading-relaxed text-[var(--text-tertiary)]">
                Multiply inches by 2.54 to convert to centimeters. A 2400 px edge prints 8 in wide at 300 PPI.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="mb-3 text-[1.25rem] font-extrabold text-[var(--text-primary)]">Try a 3:2 photograph</h2>
          <p className="mb-6 text-base leading-relaxed text-[var(--text-tertiary)]">
            Download the{" "}
            <a download href="/examples/lab/coffee.png" className={`${linkClass} underline`}>
              600 × 400 coffee photo
            </a>
            . Enter 600 and 400, then set the new width to 1080. The proportional height is 720. To make a square instead,{" "}
            <Link href="/guides/square-image-size#planner" className={`${linkClass} underline`}>
              compare padding and cropping for a 1:1 image
            </Link>
            . To fit that photo on a 1080 × 1350 portrait canvas, add 315 pixels above and below.{" "}
            <a download className={`${linkClass} underline`} href="/examples/lab/instagram-fit.webp">
              Download the fitted example
            </a>
            .
          </p>

          <h2 className="mb-4 text-[1.25rem] font-extrabold text-[var(--text-primary)]">Why image dimensions matter</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <h3 className="mb-2 text-[0.9rem] font-extrabold text-[var(--text-primary)]">Predictable social crops</h3>
              <p className="m-0 text-sm leading-relaxed text-[var(--text-tertiary)]">
                Pick the right ratio for each placement before you export. Feed grids, banners, and circular avatars display different crops from the same file, so inspect the platform preview before publishing.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <h3 className="mb-2 text-[0.9rem] font-extrabold text-[var(--text-primary)]">Canvas memory and page speed</h3>
              <p className="m-0 text-sm leading-relaxed text-[var(--text-tertiary)]">
                Smaller pixel dimensions reduce browser memory usage and typically shrink encoded downloads. Final KB or MB size still depends on format and quality, so use the{" "}
                <Link href="/compressor" className={linkClass}>
                  Image Compressor
                </Link>{" "}
                to hit a byte limit.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <h3 className="mb-2 text-[0.9rem] font-extrabold text-[var(--text-primary)]">Zero accidental distortion</h3>
              <p className="m-0 text-sm leading-relaxed text-[var(--text-tertiary)]">
                Changing a 3:2 photo directly to 1:1 stretches faces and products. Use padding in the{" "}
                <Link href="/" className={linkClass}>
                  Square Image Maker
                </Link>{" "}
                or trim intentionally in the{" "}
                <Link href="/cropper" className={linkClass}>
                  Image Cropper
                </Link>
                .
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
              <h3 className="mb-2 text-[0.9rem] font-extrabold text-[var(--text-primary)]">Honest enlargement planning</h3>
              <p className="m-0 text-sm leading-relaxed text-[var(--text-tertiary)]">
                Increasing pixel dimensions adds interpolated pixels rather than new camera detail. Check the scale factor before enlarging a small file in the{" "}
                <Link href="/upscaler" className={linkClass}>
                  4K Image Upscaler
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="mb-4 text-[1.25rem] font-extrabold text-[var(--text-primary)]">
            How to use the image size calculator
          </h2>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <ol className="m-0 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-tertiary)]">
              <li>
                <strong className="text-[var(--text-primary)]">Enter pixel dimensions:</strong> Type your source width and height, or click a quick preset chip above.
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">Check ratio, megapixels, and print size:</strong> Read the simplified aspect ratio, decimal ratio, total pixels, physical print size at 72/200/300 PPI, and uncompressed RGBA memory.
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">Calculate a proportional resize:</strong> Switch between &ldquo;Set width&rdquo; and &ldquo;Set height&rdquo; to find the matching dimension and scale factor.
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">Open a matching preset:</strong> Click any exact or same-ratio platform preset to launch the editor preconfigured with those dimensions.
              </li>
            </ol>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="mb-4 text-[1.25rem] font-extrabold text-[var(--text-primary)]">
            Frequently asked questions
          </h2>
          <div className="space-y-4">
            {FAQ_ITEMS.map((item) => (
              <div key={item.question} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                <h3 className="m-0 mb-1 text-[0.95rem] font-extrabold text-[var(--text-primary)]">{item.question}</h3>
                <p className="m-0 text-sm leading-relaxed text-[var(--text-tertiary)]">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="mb-8 text-sm leading-relaxed text-[var(--text-tertiary)]">
          Need to fit a rectangular photo into a square without cropping? See{" "}
          <Link href="/guides/make-image-square-without-cropping" className={linkClass}>
            how to make an image square without cropping
          </Link>
          . Planning a physical print? Use the{" "}
          <Link href="/guides/how-to-enlarge-a-photo#planner" className={linkClass}>
            print enlargement planner
          </Link>{" "}
          to check source PPI against SquarePic&apos;s enlargement limits.
        </p>

        <div className="py-4 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-3 rounded-md bg-[var(--primary)] px-8 py-3.5 text-base font-extrabold text-[var(--primary-fg)] no-underline shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
          >
            Resize Your Image Free
          </Link>
        </div>
      </div>
    </>
  );
}
