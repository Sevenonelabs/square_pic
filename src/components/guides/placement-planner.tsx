"use client";

import Link from "next/link";
import { useId, useState } from "react";
import {
  ArrowRightIcon,
  ArrowsLeftRightIcon,
  CheckCircleIcon,
  CropIcon,
  FrameCornersIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import { PlatformIcon } from "@/components/platform-icon";
import presets from "@/data/social-presets.json";

type Platform = keyof typeof presets;

const QUICK_SIZES = [
  { label: "3:2", w: "1200", h: "800" },
  { label: "4:3", w: "1600", h: "1200" },
  { label: "16:9", w: "1920", h: "1080" },
  { label: "1:1", w: "1080", h: "1080" },
  { label: "4:5", w: "1080", h: "1350" },
  { label: "9:16", w: "1080", h: "1920" },
] as const;

const DIAGRAM_MAX_W = 56;
const DIAGRAM_MAX_H = 40;

const CROP_HATCH =
  "repeating-linear-gradient(-45deg, color-mix(in srgb, var(--danger) 24%, transparent), color-mix(in srgb, var(--danger) 24%, transparent) 3px, color-mix(in srgb, var(--danger) 6%, transparent) 3px, color-mix(in srgb, var(--danger) 6%, transparent) 6px)";

function validEdge(value: string) {
  return /^\d+$/.test(value) && Number(value) >= 1 && Number(value) <= 100000;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function formatRatio(w: number, h: number): string {
  const divisor = gcd(w, h);
  const rw = w / divisor;
  const rh = h / divisor;
  if (rw <= 20 && rh <= 20) return `${rw}:${rh}`;
  if (w >= h) {
    const val = w / h;
    return `${Number(val.toFixed(2))}:1`;
  }
  const val = h / w;
  return `1:${Number(val.toFixed(2))}`;
}

function orientationLabel(w: number, h: number): string {
  if (w === h) return "Square";
  return w > h ? "Landscape" : "Portrait";
}

function formatPx(value: number): string {
  if (value > 0 && value < 1) return "<1";
  return Math.round(value).toLocaleString("en-US");
}

function formatPercent(kept: number): string {
  if (kept >= 0.9995) return "100%";
  if (kept < 0.005) return "<1%";
  return `${Math.round(kept * 100)}%`;
}

function formatScale(scale: number): string {
  const digits = scale < 1.1 ? 2 : 1;
  return `${Number(scale.toFixed(digits))}×`;
}

function fitBox(w: number, h: number, maxW: number, maxH: number) {
  const scale = Math.min(maxW / w, maxH / h);
  return {
    width: Math.max(4, w * scale),
    height: Math.max(4, h * scale),
  };
}

function FramingDiagram({
  mode,
  srcW,
  srcH,
  dstW,
  dstH,
  kept,
  wide,
  exact,
}: {
  mode: "crop" | "fit";
  srcW: number;
  srcH: number;
  dstW: number;
  dstH: number;
  kept: number;
  wide: boolean;
  exact: boolean;
}) {
  if (mode === "crop") {
    const outer = fitBox(srcW, srcH, DIAGRAM_MAX_W, DIAGRAM_MAX_H);
    const keepPct = Math.max(6, kept * 100);
    return (
      <div
        aria-hidden="true"
        className="grid h-12 w-16 shrink-0 place-items-center border border-[var(--border-subtle)] bg-[var(--bg-sunken)] p-1"
      >
        <div
          className="relative flex items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-base)]"
          style={{
            width: `${outer.width}px`,
            height: `${outer.height}px`,
            backgroundImage: exact ? undefined : CROP_HATCH,
          }}
        >
          <div
            className="border-[1.5px] border-[var(--accent)]"
            style={{
              width: wide ? `${keepPct}%` : "100%",
              height: wide ? "100%" : `${keepPct}%`,
              backgroundColor: "color-mix(in srgb, var(--accent) 24%, var(--bg-base))",
            }}
          />
        </div>
      </div>
    );
  }

  const canvas = fitBox(dstW, dstH, DIAGRAM_MAX_W, DIAGRAM_MAX_H);
  const photoPct = Math.max(6, kept * 100);
  return (
    <div
      aria-hidden="true"
      className="grid h-12 w-16 shrink-0 place-items-center border border-[var(--border-subtle)] bg-[var(--bg-sunken)] p-1"
    >
      <div
        className="relative flex items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-surface-2)]"
        style={{
          width: `${canvas.width}px`,
          height: `${canvas.height}px`,
        }}
      >
        <div
          className="border-[1.5px] border-[var(--accent)]"
          style={{
            width: wide ? "100%" : `${photoPct}%`,
            height: wide ? `${photoPct}%` : "100%",
            backgroundColor: "color-mix(in srgb, var(--accent) 24%, var(--bg-base))",
          }}
        />
      </div>
    </div>
  );
}

export function PlacementPlanner({ platform }: { platform?: Platform }) {
  const [selected, setSelected] = useState<Platform>("instagram");
  const [width, setWidth] = useState("1200");
  const [height, setHeight] = useState("800");
  const idPrefix = useId();
  const platformSelectId = `${idPrefix}-platform`;
  const widthInputId = `${idPrefix}-width`;
  const heightInputId = `${idPrefix}-height`;
  const errorId = `${idPrefix}-error`;

  const key = platform ?? selected;
  const { label, types } = presets[key];
  const presetEntries = Object.entries(types);
  const tool = key === "twitter" ? "x-twitter" : key;
  const widthValid = validEdge(width);
  const heightValid = validEdge(height);
  const valid = widthValid && heightValid;
  const x = Number(width);
  const y = Number(height);

  function swapDimensions() {
    setWidth(height);
    setHeight(width);
  }

  return (
    <section
      aria-label="Photo framing calculator"
      className="my-8 border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
    >
      {/* Header & Controls */}
      <div className="border-b border-[var(--border)] p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="m-0! flex items-center gap-2 text-lg! font-bold! leading-snug! text-[var(--text-primary)]! sm:text-xl!">
              <PlatformIcon platform={key} size={22} className="shrink-0" />
              <span>How much of your photo will fit?</span>
            </h2>
            <p className="mt-1.5! mb-0! text-sm! leading-relaxed text-[var(--text-secondary)]">
              Enter your photo dimensions to compare a centered crop against fitting the full image
              with borders.
            </p>
          </div>
          {valid && (
            <span
              className="inline-flex shrink-0 items-center border border-[var(--border)] bg-[var(--bg-base)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)] tabular-nums"
              aria-live="polite"
            >
              {formatRatio(x, y)} · {orientationLabel(x, y)}
            </span>
          )}
        </div>

        {/* Inputs */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-end">
          {!platform && (
            <div className="sm:col-span-4">
              <label
                htmlFor={platformSelectId}
                className="mb-1.5 block text-xs font-semibold text-[var(--text-tertiary)]"
              >
                Platform
              </label>
              <select
                id={platformSelectId}
                className="block min-h-11 w-full cursor-pointer border border-[var(--border-strong)] bg-[var(--bg-base)] px-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] focus:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--accent)]"
                value={selected}
                onChange={(event) => setSelected(event.target.value as Platform)}
              >
                {Object.entries(presets).map(([id, config]) => (
                  <option key={id} value={id}>
                    {config.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div
            className={`grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-2 ${
              !platform ? "sm:col-span-8" : "sm:col-span-12"
            }`}
          >
            <div>
              <label
                htmlFor={widthInputId}
                className="mb-1.5 block text-xs font-semibold text-[var(--text-tertiary)]"
              >
                Original width
              </label>
              <div className="relative flex items-center">
                <input
                  id={widthInputId}
                  inputMode="numeric"
                  value={width}
                  aria-invalid={!widthValid}
                  aria-describedby={!valid ? errorId : undefined}
                  onChange={(event) => setWidth(event.target.value.trim())}
                  className={`block min-h-11 w-full border bg-[var(--bg-base)] py-2 pl-3 pr-9 text-base font-semibold text-[var(--text-primary)] tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--accent)] ${
                    widthValid
                      ? "border-[var(--border-strong)] hover:border-[var(--accent)] focus:border-[var(--accent)]"
                      : "border-[var(--danger)] focus-visible:outline-[var(--danger)]"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 text-xs font-medium text-[var(--text-tertiary)]"
                >
                  px
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={swapDimensions}
              aria-label="Swap width and height"
              title="Swap width and height"
              className="grid min-h-11 w-11 shrink-0 cursor-pointer place-items-center border border-[var(--border-strong)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
            >
              <ArrowsLeftRightIcon size={17} aria-hidden="true" />
            </button>

            <div>
              <label
                htmlFor={heightInputId}
                className="mb-1.5 block text-xs font-semibold text-[var(--text-tertiary)]"
              >
                Original height
              </label>
              <div className="relative flex items-center">
                <input
                  id={heightInputId}
                  inputMode="numeric"
                  value={height}
                  aria-invalid={!heightValid}
                  aria-describedby={!valid ? errorId : undefined}
                  onChange={(event) => setHeight(event.target.value.trim())}
                  className={`block min-h-11 w-full border bg-[var(--bg-base)] py-2 pl-3 pr-9 text-base font-semibold text-[var(--text-primary)] tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--accent)] ${
                    heightValid
                      ? "border-[var(--border-strong)] hover:border-[var(--accent)] focus:border-[var(--accent)]"
                      : "border-[var(--danger)] focus-visible:outline-[var(--danger)]"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 text-xs font-medium text-[var(--text-tertiary)]"
                >
                  px
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick ratio chips */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-medium text-[var(--text-tertiary)]">Try:</span>
          {QUICK_SIZES.map((preset) => {
            const active = width === preset.w && height === preset.h;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setWidth(preset.w);
                  setHeight(preset.h);
                }}
                aria-pressed={active}
                title={`${preset.w} × ${preset.h} px`}
                className={`min-h-8 cursor-pointer border px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "border-[var(--border)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      {!valid ? (
        <div
          id={errorId}
          role="alert"
          className="flex items-center gap-2.5 p-4 text-sm font-medium text-[var(--danger)] sm:p-5"
        >
          <WarningCircleIcon size={18} className="shrink-0" aria-hidden="true" />
          <span>Enter a whole number from 1 to 100,000 pixels for both width and height.</span>
        </div>
      ) : (
        <div className="p-4 sm:p-5">
          {/* Legend bar */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-tertiary)]">
            <span>
              {presetEntries.length} {label} {presetEntries.length === 1 ? "preset" : "presets"}
            </span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-block size-2.5 border border-[var(--accent)]"
                  style={{
                    backgroundColor: "color-mix(in srgb, var(--accent) 26%, var(--bg-base))",
                  }}
                />
                Photo kept
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-block size-2.5 border border-[var(--border-strong)]"
                  style={{ backgroundImage: CROP_HATCH }}
                />
                Cropped away
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-block size-2.5 border border-[var(--border-strong)] bg-[var(--bg-surface-2)]"
                />
                Added border
              </span>
            </div>
          </div>

          <ul className="list-none! m-0! space-y-3 p-0!">
            {presetEntries.map(([id, preset]) => {
              const { w, h } = preset;
              const fit = Math.min(w / x, h / y);
              const fill = Math.max(w / x, h / y);
              const kept = fit / fill;
              const exact = Math.abs(x * h - y * w) <= Math.max(x * h, y * w) * 0.002;
              const wide = x * h > y * w;
              const cut = exact ? 0 : ((wide ? x : y) * (1 - kept)) / 2;
              const fittedW = x * fit;
              const fittedH = y * fit;
              const borderEachSide = exact ? 0 : (wide ? h - fittedH : w - fittedW) / 2;
              const cropUpscale = fill > 1.005;
              const fitUpscale = fit > 1.005;

              const statusStyle = exact
                ? {
                    color: "var(--success)",
                    backgroundColor: "color-mix(in srgb, var(--success) 12%, transparent)",
                    borderColor: "color-mix(in srgb, var(--success) 30%, transparent)",
                  }
                : kept >= 0.7
                  ? {
                      color: "var(--accent)",
                      backgroundColor: "var(--accent-soft)",
                      borderColor: "color-mix(in srgb, var(--accent) 28%, transparent)",
                    }
                  : {
                      color: "var(--warning)",
                      backgroundColor: "color-mix(in srgb, var(--warning) 12%, transparent)",
                      borderColor: "color-mix(in srgb, var(--warning) 30%, transparent)",
                    };

              const barColor = exact
                ? "var(--success)"
                : kept >= 0.7
                  ? "var(--accent)"
                  : "var(--warning)";

              return (
                <li
                  key={id}
                  className="border border-[var(--border)] bg-[var(--bg-base)] transition-colors hover:border-[var(--border-strong)]"
                >
                  {/* Row header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-3.5 py-2.5 sm:px-4">
                    <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <h3 className="m-0! text-[0.95rem]! font-bold! leading-snug! text-[var(--text-primary)]!">
                        {preset.label}
                      </h3>
                      <span className="text-xs font-medium text-[var(--text-tertiary)] tabular-nums">
                        {w.toLocaleString("en-US")} × {h.toLocaleString("en-US")} px ·{" "}
                        {formatRatio(w, h)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className="inline-flex items-center gap-1 border px-2 py-0.5 text-xs font-semibold tabular-nums"
                        style={statusStyle}
                      >
                        {exact && (
                          <CheckCircleIcon size={13} weight="bold" aria-hidden="true" />
                        )}
                        {exact ? "100% match" : `${formatPercent(kept)} kept`}
                      </span>
                      <Link
                        href={`/resize/${tool}?preset=${id}#resizer`}
                        aria-label={`Open ${preset.label} (${w} × ${h} px) in ${label} resizer`}
                        className="inline-flex min-h-8 shrink-0 items-center gap-1 border border-[var(--border)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)]! no-underline! transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]!"
                      >
                        Resize
                        <ArrowRightIcon size={12} weight="bold" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  {/* Crop vs Fit comparison */}
                  <div className="grid grid-cols-1 divide-y divide-[var(--border-subtle)] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                    {/* Crop column */}
                    <div className="flex items-start gap-3 p-3.5 sm:px-4">
                      <FramingDiagram
                        mode="crop"
                        srcW={x}
                        srcH={y}
                        dstW={w}
                        dstH={h}
                        kept={kept}
                        wide={wide}
                        exact={exact}
                      />
                      <div className="min-w-0 flex-1 text-sm leading-snug">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--text-primary)]">
                            <CropIcon size={13} className="text-[var(--text-tertiary)]" aria-hidden="true" />
                            Crop
                          </span>
                          {cropUpscale && (
                            <span
                              className="inline-flex items-center border px-1.5 py-px text-[11px] font-semibold tabular-nums"
                              style={{
                                color: "var(--warning)",
                                backgroundColor: "color-mix(in srgb, var(--warning) 10%, transparent)",
                                borderColor: "color-mix(in srgb, var(--warning) 28%, transparent)",
                              }}
                            >
                              {formatScale(fill)} upscale
                            </span>
                          )}
                        </div>
                        <p className="mt-1! mb-0! text-[0.8125rem]! leading-snug! text-[var(--text-secondary)] tabular-nums">
                          {exact ? (
                            "Keeps every edge with zero cropping."
                          ) : (
                            <>
                              Cuts{" "}
                              <strong className="font-semibold text-[var(--text-primary)]">
                                {formatPx(cut)} px
                              </strong>{" "}
                              from {wide ? "left & right" : "top & bottom"}.
                            </>
                          )}
                        </p>
                        {/* Slim kept-share meter */}
                        <div
                          aria-hidden="true"
                          className="mt-2 h-1 w-full bg-[var(--bg-surface-2)]"
                        >
                          <div
                            className="h-full transition-[width] duration-200 ease-out"
                            style={{
                              width: `${Math.max(exact ? 100 : 2, kept * 100)}%`,
                              backgroundColor: barColor,
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Fit column */}
                    <div className="flex items-start gap-3 p-3.5 sm:px-4">
                      <FramingDiagram
                        mode="fit"
                        srcW={x}
                        srcH={y}
                        dstW={w}
                        dstH={h}
                        kept={kept}
                        wide={wide}
                        exact={exact}
                      />
                      <div className="min-w-0 flex-1 text-sm leading-snug">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--text-primary)]">
                            <FrameCornersIcon
                              size={13}
                              className="text-[var(--text-tertiary)]"
                              aria-hidden="true"
                            />
                            Fit
                          </span>
                          {fitUpscale && (
                            <span
                              className="inline-flex items-center border px-1.5 py-px text-[11px] font-semibold tabular-nums"
                              style={{
                                color: "var(--warning)",
                                backgroundColor: "color-mix(in srgb, var(--warning) 10%, transparent)",
                                borderColor: "color-mix(in srgb, var(--warning) 28%, transparent)",
                              }}
                            >
                              {formatScale(fit)} upscale
                            </span>
                          )}
                        </div>
                        <p className="mt-1! mb-0! text-[0.8125rem]! leading-snug! text-[var(--text-secondary)] tabular-nums">
                          {exact ? (
                            <>
                              Fills{" "}
                              <strong className="font-semibold text-[var(--text-primary)]">
                                {formatPx(fittedW)} × {formatPx(fittedH)} px
                              </strong>{" "}
                              with no borders.
                            </>
                          ) : (
                            <>
                              Photo at{" "}
                              <strong className="font-semibold text-[var(--text-primary)]">
                                {formatPx(fittedW)} × {formatPx(fittedH)} px
                              </strong>
                              {" · "}
                              {formatPx(borderEachSide)} px {wide ? "top/bottom" : "side"} border.
                            </>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <p className="mt-3! mb-0! text-xs! leading-relaxed text-[var(--text-tertiary)]">
            Estimates assume 100% zoom and 0% padding in the {label} resizer. Pixel counts are
            rounded.
          </p>
        </div>
      )}
    </section>
  );
}
