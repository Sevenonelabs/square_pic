"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowCounterClockwiseIcon,
  ArrowRightIcon,
  ArrowsLeftRightIcon,
  ArrowUpRightIcon,
  CaretDownIcon,
  CheckIcon,
  CopyIcon,
  LockKeyIcon,
  MagnifyingGlassIcon,
  PrinterIcon,
  WarningIcon,
  XIcon,
} from "@phosphor-icons/react";
import { ToolPageHeader } from "@/components/ui/tool-page-header";
import { PlatformIcon } from "@/components/platform-icon";
import { BreadcrumbSchema, FAQPageSchema, WebAppSchema } from "@/components/schema-scripts";
import PRESETS from "@/data/social-presets.json";
import { trackToolEvent } from "@/lib/analytics";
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
] as const;

const PLATFORM_LABELS = new Map<string, string>(PLATFORMS.map((p) => [p.key, p.label]));

const QUICK_SIZES = [
  { label: "1080 × 1080", note: "1:1", w: "1080", h: "1080" },
  { label: "1080 × 1350", note: "4:5", w: "1080", h: "1350" },
  { label: "1080 × 1920", note: "9:16", w: "1080", h: "1920" },
  { label: "1200 × 630", note: "OG", w: "1200", h: "630" },
  { label: "1920 × 1080", note: "16:9", w: "1920", h: "1080" },
  { label: "2560 × 1440", note: "2K", w: "2560", h: "1440" },
  { label: "3840 × 2160", note: "4K", w: "3840", h: "2160" },
];

const SCALE_PRESETS = [0.5, 0.75, 1, 1.5, 2];
const TARGET_WIDTH_PRESETS = [640, 720, 1080, 1200, 1920, 3840];

const COMPARE_FRAMES = [
  { key: "none", label: "Off", w: 0, h: 0 },
  { key: "1:1", label: "1:1", w: 1, h: 1 },
  { key: "4:5", label: "4:5", w: 4, h: 5 },
  { key: "9:16", label: "9:16", w: 9, h: 16 },
  { key: "3:2", label: "3:2", w: 3, h: 2 },
  { key: "16:9", label: "16:9", w: 16, h: 9 },
] as const;

const PPI_ROWS = [
  { ppi: 300, label: "300 PPI", note: "Standard photo print" },
  { ppi: 200, label: "200 PPI", note: "Posters and wall prints" },
  { ppi: 150, label: "150 PPI", note: "Large banners and proofs" },
  { ppi: 600, label: "600 PPI", note: "Fine art and detailed line work" },
  { ppi: 72, label: "72 PPI", note: "Legacy screen metadata tag" },
];

const ASPECT_RATIO_TABLE = [
  { ratio: "1:1", w: 1080, h: 1080, rw: 1, rh: 1, decimal: "1.00:1", pixels: "1080 × 1080, 1200 × 1200, 2048 × 2048", use: "Profile avatars, square feed posts, product tiles" },
  { ratio: "4:5", w: 1080, h: 1350, rw: 4, rh: 5, decimal: "0.80:1", pixels: "1080 × 1350, 2400 × 3000", use: "Portrait social posts, 8 × 10 in prints" },
  { ratio: "2:3", w: 1000, h: 1500, rw: 2, rh: 3, decimal: "0.67:1", pixels: "1000 × 1500, 1200 × 1800", use: "Pinterest Pins, vertical DSLR photos, 4 × 6 in prints" },
  { ratio: "3:4", w: 1500, h: 2000, rw: 3, rh: 4, decimal: "0.75:1", pixels: "1500 × 2000, 2048 × 2732", use: "iPad displays, 18 × 24 in posters" },
  { ratio: "4:3", w: 1600, h: 1200, rw: 4, rh: 3, decimal: "1.33:1", pixels: "1600 × 1200, 4000 × 3000", use: "Smartphone sensors, tablets, classic slides" },
  { ratio: "3:2", w: 1200, h: 800, rw: 3, rh: 2, decimal: "1.50:1", pixels: "1200 × 800, 6000 × 4000", use: "Full-frame and APS-C cameras, 6 × 4 in prints" },
  { ratio: "16:9", w: 1920, h: 1080, rw: 16, rh: 9, decimal: "1.78:1", pixels: "1280 × 720, 1920 × 1080, 3840 × 2160", use: "YouTube thumbnails, HD and 4K displays, presentations" },
  { ratio: "9:16", w: 1080, h: 1920, rw: 9, rh: 16, decimal: "0.56:1", pixels: "1080 × 1920, 720 × 1280", use: "Stories, Reels, TikTok vertical art, phone lock screens" },
  { ratio: "21:9", w: 2560, h: 1080, rw: 21, rh: 9, decimal: "2.37:1*", pixels: "2560 × 1080, 3440 × 1440", use: "Ultrawide desktop monitors (*3440:1440 is 43:18)" },
];

const PRINT_TABLE = [
  { size: "4 × 6 in", w: 1200, h: 1800, cm: "10.2 × 15.2 cm", px300: "1200 × 1800 px", ratio: "2:3" },
  { size: "5 × 7 in", w: 1500, h: 2100, cm: "12.7 × 17.8 cm", px300: "1500 × 2100 px", ratio: "5:7" },
  { size: "8 × 10 in", w: 2400, h: 3000, cm: "20.3 × 25.4 cm", px300: "2400 × 3000 px", ratio: "4:5" },
  { size: "8.5 × 11 in (Letter)", w: 2550, h: 3300, cm: "21.6 × 27.9 cm", px300: "2550 × 3300 px", ratio: "17:22" },
  { size: "A4 (ISO)", w: 2480, h: 3508, cm: "21.0 × 29.7 cm", px300: "2480 × 3508 px", ratio: "1:1.414" },
  { size: "16 × 20 in", w: 4800, h: 6000, cm: "40.6 × 50.8 cm", px300: "4800 × 6000 px", ratio: "4:5" },
  { size: "24 × 36 in", w: 7200, h: 10800, cm: "61.0 × 91.4 cm", px300: "7200 × 10800 px", ratio: "2:3" },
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

type PresetEntry = {
  platform: string;
  key: string;
  label: string;
  w: number;
  h: number;
  aspect: string;
};

const ALL_TYPES: PresetEntry[] = Object.entries(PRESETS).flatMap(([platform, p]) =>
  Object.entries(p.types).map(([key, t]) => ({
    platform: platform === "twitter" ? "x-twitter" : platform,
    key,
    label: t.label,
    w: t.w,
    h: t.h,
    aspect: t.aspect,
  }))
);

function greatestCommonDivisor(a: number, b: number): number {
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

function validDimension(value: number): boolean {
  return Number.isInteger(value) && value > 0 && value <= 100000;
}

function validPpi(value: number): boolean {
  return Number.isFinite(value) && value >= 1 && value <= 2400;
}

function formatInches(px: number, ppi: number): string {
  const value = px / ppi;
  return value.toFixed(value >= 10 ? 1 : 2);
}

function formatCm(px: number, ppi: number): string {
  return ((px / ppi) * 2.54).toFixed(1);
}

function formatRatioLabel(ratioW: number, ratioH: number, w: number, h: number): string {
  return ratioW <= 99 && ratioH <= 99 ? `${ratioW}:${ratioH}` : `${(w / h).toFixed(2)}:1`;
}

function orientationLabel(w: number, h: number): string {
  if (w === h) return "Square";
  return w > h ? "Landscape" : "Portrait";
}

function fitRect(w: number, h: number, maxW: number, maxH: number): { width: number; height: number } {
  if (w <= 0 || h <= 0) return { width: maxW, height: maxH };
  const scale = Math.min(maxW / w, maxH / h);
  return {
    width: Math.max(8, Math.round(w * scale)),
    height: Math.max(8, Math.round(h * scale)),
  };
}

function MiniRatioFrame({ w, h, maxSize = 28, active = false }: { w: number; h: number; maxSize?: number; active?: boolean }) {
  const box = fitRect(w, h, maxSize, maxSize);
  return (
    <span className="inline-flex shrink-0 items-center justify-center" style={{ width: maxSize, height: maxSize }} aria-hidden="true">
      <span
        className={`block border transition-colors duration-150 ${
          active
            ? "border-[var(--accent)] bg-[var(--accent)]/20"
            : "border-[var(--border-strong)] bg-[var(--bg-stage)]"
        }`}
        style={{ width: box.width, height: box.height }}
      />
    </span>
  );
}

const NUMBER_INPUT_RESET =
  "[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none";

function clampValue(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function roundToStep(value: number, step: number): number {
  if (step >= 1) return Math.round(value / step) * step;
  const decimals = Math.max(0, Math.ceil(-Math.log10(step)));
  return Number((Math.round(value / step) * step).toFixed(decimals));
}

type SliderTick = { value: number; label?: string };

function DragSlider({
  value,
  min,
  max,
  step = 1,
  shiftStep,
  onChange,
  onCommit,
  ariaLabel,
  ariaValueText,
  ticks,
}: {
  value: number;
  min: number;
  max: number;
  step?: number;
  shiftStep?: number;
  onChange: (next: number) => void;
  onCommit?: () => void;
  ariaLabel: string;
  ariaValueText?: string;
  ticks?: SliderTick[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const safeMax = Math.max(min + step, max);
  const clamped = clampValue(Number.isFinite(value) ? value : min, min, safeMax);
  const pct = ((clamped - min) / (safeMax - min)) * 100;

  const valueFromClientX = (clientX: number, useShift: boolean, useAlt: boolean) => {
    const el = trackRef.current;
    if (!el) return clamped;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return clamped;
    const ratio = clampValue((clientX - rect.left) / rect.width, 0, 1);
    const raw = min + ratio * (safeMax - min);
    const effectiveStep = useAlt ? step : useShift && shiftStep ? shiftStep : step;
    return clampValue(roundToStep(raw, effectiveStep), min, safeMax);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    onChange(valueFromClientX(e.clientX, e.shiftKey, e.altKey));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    onChange(valueFromClientX(e.clientX, e.shiftKey, e.altKey));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setDragging(false);
    onCommit?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const coarse = e.shiftKey && shiftStep ? shiftStep : step * (e.shiftKey ? 10 : 1);
    let next: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") next = clampValue(roundToStep(clamped + coarse, step), min, safeMax);
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = clampValue(roundToStep(clamped - coarse, step), min, safeMax);
    else if (e.key === "Home") next = min;
    else if (e.key === "End") next = safeMax;
    if (next !== null) {
      e.preventDefault();
      onChange(next);
      onCommit?.();
    }
  };

  return (
    <div className="mt-1.5 select-none">
      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label={ariaLabel}
        aria-valuemin={min}
        aria-valuemax={safeMax}
        aria-valuenow={clamped}
        aria-valuetext={ariaValueText}
        title="Drag to adjust. Hold Shift for larger steps, Alt for fine steps."
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className={`group relative flex h-5 w-full touch-none items-center ${dragging ? "cursor-grabbing" : "cursor-ew-resize"}`}
      >
        {/* Full track */}
        <div className="relative h-[3px] w-full bg-[var(--border-strong)]/70">
          {/* Active fill */}
          <div
            className="absolute inset-y-0 left-0 bg-[var(--accent)]"
            style={{ width: `${pct}%` }}
          />
          {/* Tick markers on track */}
          {ticks?.map((tick) => {
            if (tick.value < min || tick.value > safeMax) return null;
            const tPct = ((tick.value - min) / (safeMax - min)) * 100;
            return (
              <span
                key={tick.value}
                className="pointer-events-none absolute top-1/2 h-2 w-px -translate-x-1/2 -translate-y-1/2 bg-[var(--border-strong)]"
                style={{ left: `${tPct}%` }}
                aria-hidden="true"
              />
            );
          })}
        </div>

        {/* Crisp rectangular thumb */}
        <span
          className={`pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 border transition-[background-color,transform,border-color] duration-100 ${
            dragging
              ? "h-4 w-3 scale-110 border-[var(--accent)] bg-[var(--accent)] shadow-[0_0_0_3px_var(--accent-soft)]"
              : "h-3.5 w-2.5 border-[var(--bg-elevated)] bg-[var(--primary)] group-hover:scale-105 group-hover:bg-[var(--accent)]"
          }`}
          style={{ left: `${pct}%` }}
          aria-hidden="true"
        />
      </div>

      {ticks && ticks.some((t) => t.label) && (
        <div className="relative mt-0.5 h-3.5">
          {ticks.map((tick) => {
            if (!tick.label || tick.value < min || tick.value > safeMax) return null;
            const tPct = ((tick.value - min) / (safeMax - min)) * 100;
            const isStart = tPct < 6;
            const isEnd = tPct > 94;
            return (
              <button
                key={tick.value}
                type="button"
                onClick={() => {
                  onChange(tick.value);
                  onCommit?.();
                }}
                className={`absolute top-0 cursor-pointer font-mono text-[10px] leading-none tabular-nums text-[var(--text-tertiary)] transition-colors duration-150 hover:text-[var(--accent)] ${
                  isStart ? "translate-x-0" : isEnd ? "-translate-x-full" : "-translate-x-1/2"
                }`}
                style={{ left: `${tPct}%` }}
              >
                {tick.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ScrubLabel({
  htmlFor,
  value,
  min,
  max,
  step = 1,
  pixelsPerStep = 1,
  onChange,
  onCommit,
  children,
}: {
  htmlFor: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  pixelsPerStep?: number;
  onChange: (next: number) => void;
  onCommit?: () => void;
  children: React.ReactNode;
}) {
  const dragRef = useRef<{ startX: number; startVal: number; moved: boolean } | null>(null);
  const [scrubbing, setScrubbing] = useState(false);

  const handlePointerDown = (e: React.PointerEvent<HTMLLabelElement>) => {
    if (e.button !== 0) return;
    dragRef.current = { startX: e.clientX, startVal: Number.isFinite(value) ? value : min, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLLabelElement>) => {
    const state = dragRef.current;
    if (!state) return;
    const dx = e.clientX - state.startX;
    if (!state.moved && Math.abs(dx) < 3) return;
    if (!state.moved) {
      state.moved = true;
      setScrubbing(true);
    }
    const mult = e.shiftKey ? 10 : e.altKey ? 0.25 : 1;
    const delta = (dx / pixelsPerStep) * step * mult;
    const next = clampValue(roundToStep(state.startVal + delta, step), min, max);
    onChange(next);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLLabelElement>) => {
    const state = dragRef.current;
    if (!state) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current = null;
    if (state.moved) {
      setScrubbing(false);
      onCommit?.();
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLLabelElement>) => {
    if (scrubbing) e.preventDefault();
  };

  return (
    <label
      htmlFor={htmlFor}
      title="Drag horizontally to scrub value. Hold Shift for 10× speed."
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onClick={handleClick}
      className={`inline-flex touch-none select-none items-center gap-1 border-b border-dotted transition-colors duration-150 ${
        scrubbing
          ? "cursor-grabbing border-[var(--accent)] text-[var(--accent)]"
          : "cursor-ew-resize border-[var(--border-strong)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
      }`}
    >
      {children}
    </label>
  );
}

export default function ImageSizeCalculatorPage() {
  const [searchW, setSearchW] = useState("1200");
  const [searchH, setSearchH] = useState("800");
  const [selectedPlatform, setSelectedPlatform] = useState<string>("instagram");
  const [presetQuery, setPresetQuery] = useState("");
  const [lockMode, setLockMode] = useState<"width" | "height">("width");
  const [targetValue, setTargetValue] = useState("1080");
  const [selectedPpi, setSelectedPpi] = useState<number>(300);
  const [customPpiInput, setCustomPpiInput] = useState("300");
  const [printUnit, setPrintUnit] = useState<"in" | "cm">("in");
  const [compareKey, setCompareKey] = useState<string>("none");
  const [showAllRatioMatches, setShowAllRatioMatches] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const lastCalculation = useRef("");
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const workbenchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);

  const w = Number(searchW);
  const h = Number(searchH);
  const hasValidInput = validDimension(w) && validDimension(h);
  const divisor = hasValidInput ? greatestCommonDivisor(w, h) : 1;
  const ratioW = hasValidInput ? w / divisor : 0;
  const ratioH = hasValidInput ? h / divisor : 0;
  const ratioLabel = hasValidInput ? formatRatioLabel(ratioW, ratioH, w, h) : "—";
  const orientation = hasValidInput ? orientationLabel(w, h) : "";
  const megapixels = hasValidInput ? (w * h) / 1_000_000 : 0;
  const diagonalPx = hasValidInput ? Math.round(Math.hypot(w, h)) : 0;
  const uncompressedMiB = hasValidInput ? (w * h * 4) / (1024 * 1024) : 0;
  const activePpi = validPpi(selectedPpi) ? selectedPpi : 300;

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
  const scalePct = Math.round(scaleFactor * 100);

  const resizeWidthValue = lockMode === "width" ? targetValue : computedOther > 0 ? String(computedOther) : "";
  const resizeHeightValue = lockMode === "height" ? targetValue : computedOther > 0 ? String(computedOther) : "";

  const recordCalculation = () => {
    if (!searchW || !searchH) return;
    const signature = `${searchW}:${searchH}:${lockMode}:${targetValue}`;
    if (lastCalculation.current === signature) return;
    lastCalculation.current = signature;
    trackToolEvent(hasValidInput && canResize ? "processing_success" : "processing_error", "calculator");
  };

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      setCopiedKey(null);
    }
  };

  const loadDimensions = (nextW: number, nextH: number, opts?: { ppi?: number; scroll?: boolean }) => {
    setSearchW(String(nextW));
    setSearchH(String(nextH));
    setShowAllRatioMatches(false);
    if (opts?.ppi) {
      setSelectedPpi(opts.ppi);
      setCustomPpiInput(String(opts.ppi));
    }
    if (opts?.scroll && workbenchRef.current) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      workbenchRef.current.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }
  };

  const handleSwap = () => {
    if (!searchW && !searchH) return;
    setSearchW(searchH);
    setSearchH(searchW);
    setLockMode((prev) => (prev === "width" ? "height" : "width"));
  };

  const handleReset = () => {
    setSearchW("1200");
    setSearchH("800");
    setLockMode("width");
    setTargetValue("1080");
    setSelectedPpi(300);
    setCustomPpiInput("300");
    setCompareKey("none");
    setShowAllRatioMatches(false);
  };

  const matches = useMemo(
    () => (hasValidInput ? ALL_TYPES.filter((t) => t.w === w && t.h === h) : []),
    [hasValidInput, w, h]
  );

  const ratioMatches = useMemo(
    () => (hasValidInput ? ALL_TYPES.filter((t) => t.w * h === t.h * w && (t.w !== w || t.h !== h)) : []),
    [hasValidInput, w, h]
  );

  const visibleRatioMatches = showAllRatioMatches ? ratioMatches : ratioMatches.slice(0, 8);

  const platformCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of ALL_TYPES) {
      counts.set(item.platform, (counts.get(item.platform) || 0) + 1);
    }
    return counts;
  }, []);

  const filteredTypes = useMemo(() => {
    const q = presetQuery.trim().toLowerCase();
    const compactQ = q.replace(/\s+/g, "");
    return ALL_TYPES.filter((item) => {
      if (selectedPlatform !== "all" && item.platform !== selectedPlatform) return false;
      if (!q) return true;
      const platformName = (PLATFORM_LABELS.get(item.platform) || item.platform).toLowerCase();
      return (
        item.label.toLowerCase().includes(q) ||
        platformName.includes(q) ||
        `${item.w}x${item.h}`.includes(compactQ) ||
        `${item.w}×${item.h}`.includes(compactQ) ||
        item.aspect.toLowerCase().includes(q)
      );
    });
  }, [selectedPlatform, presetQuery]);

  // Blueprint stage geometry
  const compareFrame = COMPARE_FRAMES.find((f) => f.key === compareKey) || COMPARE_FRAMES[0];
  const hasCompare = hasValidInput && compareFrame.key !== "none";
  const srcRatio = hasValidInput ? w / h : 1.5;
  const cmpRatio = hasCompare ? compareFrame.w / compareFrame.h : srcRatio;

  const STAGE_MAX_W = 224;
  const STAGE_MAX_H = 156;
  const srcNormH = 1;
  const srcNormW = srcRatio;
  const cmpNormH = hasCompare ? 1 : 0;
  const cmpNormW = hasCompare ? cmpRatio : 0;
  // Normalize both frames to share the same bounding box around center
  const stageScale = hasCompare
    ? Math.min(STAGE_MAX_W / Math.max(srcNormW, cmpNormW), STAGE_MAX_H / Math.max(srcNormH, cmpNormH))
    : Math.min(STAGE_MAX_W / srcNormW, STAGE_MAX_H / srcNormH);

  const previewW = hasValidInput ? Math.max(24, Math.round(srcNormW * stageScale)) : 162;
  const previewH = hasValidInput ? Math.max(24, Math.round(srcNormH * stageScale)) : 108;
  const compareW = hasCompare ? Math.max(24, Math.round(cmpNormW * stageScale)) : 0;
  const compareH = hasCompare ? Math.max(24, Math.round(cmpNormH * stageScale)) : 0;

  let compareSummary: string | null = null;
  if (hasCompare) {
    if (Math.abs(srcRatio - cmpRatio) < 0.002) {
      compareSummary = `Matches ${compareFrame.label} with no cropping or padding.`;
    } else if (srcRatio > cmpRatio) {
      const lostPct = Math.round((1 - cmpRatio / srcRatio) * 100);
      compareSummary = `Wider than ${compareFrame.label}. Crop removes ${lostPct}% of width, or pad top and bottom.`;
    } else {
      const lostPct = Math.round((1 - srcRatio / cmpRatio) * 100);
      compareSummary = `Taller than ${compareFrame.label}. Crop removes ${lostPct}% of height, or pad left and right.`;
    }
  }

  const editorHref = canResize && outW <= 4096 && outH <= 4096
    ? matches.length > 0 && outW === w && outH === h
      ? `/resize/${matches[0].platform}?preset=${matches[0].key}#resizer`
      : `/resize/instagram?width=${outW}&height=${outH}#resizer`
    : null;

  const linkClass = "text-[var(--accent)] hover:underline underline-offset-2";
  const allPpiRows = PPI_ROWS.some((r) => r.ppi === activePpi)
    ? PPI_ROWS
    : [{ ppi: activePpi, label: `${activePpi} PPI`, note: "Custom print density" }, ...PPI_ROWS];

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

      <section className="mx-auto w-full max-w-[1040px] px-3 py-4 sm:px-5 sm:py-6">
        <ToolPageHeader
          title="Image Size Calculator"
          description="Calculate aspect ratio, megapixels, proportional resize dimensions, and physical print sizes in inches or centimeters."
        />

        {/* Primary interactive workbench */}
        <div
          id="calculator-workbench"
          ref={workbenchRef}
          className="scroll-mt-20 border border-[var(--border)] bg-[var(--bg-elevated)] shadow-[var(--shadow-sm)]"
        >
          {/* Top toolbar: quick dimension presets */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 sm:px-4">
            <div className="flex flex-wrap items-center gap-1.5" aria-label="Quick pixel dimension presets">
              <span className="mr-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                Quick sizes
              </span>
              {QUICK_SIZES.map((preset) => {
                const active = searchW === preset.w && searchH === preset.h;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => loadDimensions(Number(preset.w), Number(preset.h))}
                    className={`inline-flex min-h-7 cursor-pointer items-center gap-1 border px-2 text-[11px] font-medium tabular-nums transition-[background-color,border-color,color] duration-150 ${
                      active
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span className="font-mono">{preset.label}</span>
                    <span className={`text-[10px] font-semibold ${active ? "text-[var(--accent)]" : "text-[var(--text-tertiary)]"}`}>
                      {preset.note}
                    </span>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-7 shrink-0 cursor-pointer items-center gap-1.5 border border-transparent px-2 text-xs font-medium text-[var(--text-tertiary)] transition-colors duration-150 hover:border-[var(--border)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              title="Reset to 1200 × 800"
            >
              <ArrowCounterClockwiseIcon size={13} aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>

          {/* Split workbench body */}
          <div className="grid lg:grid-cols-[minmax(0,1.25fr)_minmax(340px,0.75fr)]">
            {/* Left column: inputs, KPI strip, resize calculator, print density */}
            <div className="min-w-0">
              {/* Source dimensions */}
              <div className="p-4 sm:p-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="m-0 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                    Original dimensions
                  </h2>
                  {hasValidInput && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => copyText("source", `${w} × ${h}`)}
                        className="inline-flex min-h-7 cursor-pointer items-center gap-1 border border-[var(--border)] bg-[var(--bg-surface)] px-2 text-[11px] font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      >
                        {copiedKey === "source" ? (
                          <>
                            <CheckIcon size={12} className="text-[var(--success)]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <CopyIcon size={12} aria-hidden="true" />
                            <span>Copy size</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => copyText("ratio", ratioLabel)}
                        className="inline-flex min-h-7 cursor-pointer items-center gap-1 border border-[var(--border)] bg-[var(--bg-surface)] px-2 text-[11px] font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      >
                        {copiedKey === "ratio" ? (
                          <>
                            <CheckIcon size={12} className="text-[var(--success)]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <CopyIcon size={12} aria-hidden="true" />
                            <span>Copy {ratioLabel}</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-2.5 sm:gap-3">
                  <div>
                    <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
                      <ScrubLabel
                        htmlFor="image-width"
                        value={hasValidInput ? w : 1200}
                        min={1}
                        max={100000}
                        step={1}
                        pixelsPerStep={0.5}
                        onChange={(next) => setSearchW(String(next))}
                        onCommit={recordCalculation}
                      >
                        Width
                      </ScrubLabel>
                      <span className="font-mono text-[10px] text-[var(--text-tertiary)]">Drag</span>
                    </div>
                    <div className="flex items-center border border-[var(--border-strong)] bg-[var(--bg-base)] transition-[border-color,box-shadow] duration-150 focus-within:border-[var(--accent)] focus-within:shadow-[inset_0_0_0_1px_var(--accent)]">
                      <input
                        id="image-width"
                        type="number"
                        inputMode="numeric"
                        min="1"
                        max="100000"
                        step="1"
                        value={searchW}
                        onChange={(e) => setSearchW(e.target.value)}
                        onBlur={recordCalculation}
                        placeholder="1200"
                        style={{ outline: "none" }}
                        className={`min-h-12 w-full bg-transparent px-3 font-mono text-xl font-semibold tabular-nums text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]/60 ${NUMBER_INPUT_RESET}`}
                      />
                      <span className="select-none pr-3 font-mono text-xs text-[var(--text-tertiary)]">px</span>
                    </div>
                    <DragSlider
                      ariaLabel="Original width in pixels"
                      ariaValueText={hasValidInput ? `${w} pixels` : undefined}
                      value={validDimension(w) ? w : 1200}
                      min={16}
                      max={Math.max(4096, validDimension(w) ? Math.ceil(w / 512) * 512 : 4096)}
                      step={1}
                      shiftStep={16}
                      onChange={(next) => setSearchW(String(next))}
                      onCommit={recordCalculation}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleSwap}
                    aria-label="Swap width and height"
                    title="Swap width and height"
                    className="mt-[22px] grid size-12 cursor-pointer place-items-center border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-[background-color,border-color,color] duration-150 hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                  >
                    <ArrowsLeftRightIcon size={18} aria-hidden="true" />
                  </button>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
                      <ScrubLabel
                        htmlFor="image-height"
                        value={hasValidInput ? h : 800}
                        min={1}
                        max={100000}
                        step={1}
                        pixelsPerStep={0.5}
                        onChange={(next) => setSearchH(String(next))}
                        onCommit={recordCalculation}
                      >
                        Height
                      </ScrubLabel>
                      <span className="font-mono text-[10px] text-[var(--text-tertiary)]">Drag</span>
                    </div>
                    <div className="flex items-center border border-[var(--border-strong)] bg-[var(--bg-base)] transition-[border-color,box-shadow] duration-150 focus-within:border-[var(--accent)] focus-within:shadow-[inset_0_0_0_1px_var(--accent)]">
                      <input
                        id="image-height"
                        type="number"
                        inputMode="numeric"
                        min="1"
                        max="100000"
                        step="1"
                        value={searchH}
                        onChange={(e) => setSearchH(e.target.value)}
                        onBlur={recordCalculation}
                        placeholder="800"
                        style={{ outline: "none" }}
                        className={`min-h-12 w-full bg-transparent px-3 font-mono text-xl font-semibold tabular-nums text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]/60 ${NUMBER_INPUT_RESET}`}
                      />
                      <span className="select-none pr-3 font-mono text-xs text-[var(--text-tertiary)]">px</span>
                    </div>
                    <DragSlider
                      ariaLabel="Original height in pixels"
                      ariaValueText={hasValidInput ? `${h} pixels` : undefined}
                      value={validDimension(h) ? h : 800}
                      min={16}
                      max={Math.max(4096, validDimension(h) ? Math.ceil(h / 512) * 512 : 4096)}
                      step={1}
                      shiftStep={16}
                      onChange={(next) => setSearchH(String(next))}
                      onCommit={recordCalculation}
                    />
                  </div>
                </div>

                {(searchW !== "" || searchH !== "") && !hasValidInput && (
                  <p className="mt-3 flex items-center gap-2 border border-[var(--warning)]/35 bg-[var(--warning)]/10 px-3 py-2 text-xs font-medium text-[var(--warning)]" role="status">
                    <WarningIcon size={15} className="shrink-0" aria-hidden="true" />
                    <span>Enter whole pixel dimensions from 1 to 100,000 for both width and height.</span>
                  </p>
                )}
              </div>

              {/* 4-cell architectural metrics strip */}
              {hasValidInput && (
                <>
                  <div
                    className="grid grid-cols-2 border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] sm:grid-cols-4"
                    aria-live="polite"
                    aria-atomic="true"
                  >
                    <div className="border-b border-r border-[var(--border-subtle)] p-3.5 sm:border-b-0 sm:px-4">
                      <span className="block text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--text-tertiary)]">
                        Aspect ratio
                      </span>
                      <span className="mt-1 block font-mono text-lg font-bold leading-tight tabular-nums text-[var(--accent)]">
                        {ratioLabel}
                      </span>
                      <span className="mt-0.5 block text-[11px] tabular-nums text-[var(--text-secondary)]">
                        {(w / h).toFixed(3)}:1 · {orientation}
                      </span>
                    </div>

                    <div className="border-b border-[var(--border-subtle)] p-3.5 sm:border-b-0 sm:border-r sm:px-4">
                      <span className="block text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--text-tertiary)]">
                        Total pixels
                      </span>
                      <span className="mt-1 block font-mono text-lg font-bold leading-tight tabular-nums text-[var(--text-primary)]">
                        {megapixels >= 0.1 ? `${megapixels.toFixed(2)} MP` : `${(w * h).toLocaleString("en-US")}`}
                      </span>
                      <span className="mt-0.5 block text-[11px] tabular-nums text-[var(--text-secondary)]">
                        {(w * h).toLocaleString("en-US")} px
                      </span>
                    </div>

                    <div className="border-r border-[var(--border-subtle)] p-3.5 sm:px-4">
                      <span className="block text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--text-tertiary)]">
                        Print @ {activePpi} PPI
                      </span>
                      <span className="mt-1 block font-mono text-[15px] font-bold leading-tight tabular-nums text-[var(--text-primary)]">
                        {printUnit === "in"
                          ? `${formatInches(w, activePpi)} × ${formatInches(h, activePpi)} in`
                          : `${formatCm(w, activePpi)} × ${formatCm(h, activePpi)} cm`}
                      </span>
                      <span className="mt-0.5 block text-[11px] tabular-nums text-[var(--text-secondary)]">
                        {printUnit === "in"
                          ? `${formatCm(w, activePpi)} × ${formatCm(h, activePpi)} cm`
                          : `${formatInches(w, activePpi)} × ${formatInches(h, activePpi)} in`}
                      </span>
                    </div>

                    <div className="p-3.5 sm:px-4">
                      <span className="block text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--text-tertiary)]">
                        RGBA memory
                      </span>
                      <span className="mt-1 block font-mono text-lg font-bold leading-tight tabular-nums text-[var(--text-primary)]">
                        {uncompressedMiB >= 0.1
                          ? `${uncompressedMiB.toFixed(1)} MiB`
                          : `${Math.round((w * h * 4) / 1024)} KiB`}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-[var(--text-secondary)]">
                        Uncompressed canvas
                      </span>
                    </div>
                  </div>

                  {/* Proportional resize section */}
                  <div className="border-b border-[var(--border-subtle)] p-4 sm:p-6">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <h3 className="m-0 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                          Proportional resize
                        </h3>
                        <span className="inline-flex items-center gap-1 border border-[var(--border)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--text-secondary)]">
                          <LockKeyIcon size={11} weight="fill" className="text-[var(--accent)]" aria-hidden="true" />
                          {ratioLabel}
                        </span>
                      </div>

                      <div className="flex items-center gap-1" role="group" aria-label="Scale multipliers">
                        {SCALE_PRESETS.map((factor) => {
                          const targetW = Math.round(w * factor);
                          const isCurrent = canResize && Math.abs(scaleFactor - factor) < 0.006;
                          return (
                            <button
                              key={factor}
                              type="button"
                              aria-pressed={isCurrent}
                              disabled={!validDimension(targetW)}
                              onClick={() => {
                                setLockMode("width");
                                setTargetValue(String(Math.max(1, Math.min(100000, targetW))));
                              }}
                              className={`min-h-7 cursor-pointer border px-2 font-mono text-[11px] font-semibold tabular-nums transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-40 ${
                                isCurrent
                                  ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]"
                                  : "border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                              }`}
                            >
                              {factor}×
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Linked width / height inputs */}
                    <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-2.5 sm:gap-3">
                      <div>
                        <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
                          <ScrubLabel
                            htmlFor="target-width"
                            value={canResize ? outW : w}
                            min={1}
                            max={100000}
                            step={1}
                            pixelsPerStep={0.5}
                            onChange={(next) => {
                              setLockMode("width");
                              setTargetValue(String(next));
                            }}
                            onCommit={recordCalculation}
                          >
                            New width
                          </ScrubLabel>
                          {lockMode === "width" && <span className="text-[10px] font-semibold text-[var(--accent)]">Driver</span>}
                        </div>
                        <div
                          className={`flex items-center border bg-[var(--bg-base)] transition-[border-color,box-shadow] duration-150 focus-within:border-[var(--accent)] focus-within:shadow-[inset_0_0_0_1px_var(--accent)] ${
                            lockMode === "width" ? "border-[var(--accent)]/60" : "border-[var(--border)]"
                          }`}
                        >
                          <input
                            id="target-width"
                            type="number"
                            inputMode="numeric"
                            min="1"
                            max="100000"
                            step="1"
                            value={resizeWidthValue}
                            onChange={(e) => {
                              setLockMode("width");
                              setTargetValue(e.target.value);
                            }}
                            onBlur={recordCalculation}
                            placeholder="1080"
                            style={{ outline: "none" }}
                            className={`min-h-11 w-full bg-transparent px-3 font-mono text-base font-semibold tabular-nums text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]/60 ${NUMBER_INPUT_RESET}`}
                          />
                          <span className="select-none pr-3 font-mono text-xs text-[var(--text-tertiary)]">px</span>
                        </div>
                        <DragSlider
                          ariaLabel="New width in pixels"
                          ariaValueText={canResize ? `${outW} pixels` : undefined}
                          value={canResize ? outW : w}
                          min={16}
                          max={Math.min(100000, Math.max(4096, w * 2, canResize ? Math.ceil(outW / 512) * 512 : 4096))}
                          step={1}
                          shiftStep={16}
                          onChange={(next) => {
                            setLockMode("width");
                            setTargetValue(String(next));
                          }}
                          onCommit={recordCalculation}
                        />
                      </div>

                      <div
                        className="mt-[22px] grid size-11 place-items-center border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent)]"
                        title={`Aspect ratio locked at ${ratioLabel}`}
                        aria-hidden="true"
                      >
                        <LockKeyIcon size={16} weight="fill" />
                      </div>

                      <div>
                        <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
                          <ScrubLabel
                            htmlFor="target-height"
                            value={canResize ? outH : h}
                            min={1}
                            max={100000}
                            step={1}
                            pixelsPerStep={0.5}
                            onChange={(next) => {
                              setLockMode("height");
                              setTargetValue(String(next));
                            }}
                            onCommit={recordCalculation}
                          >
                            New height
                          </ScrubLabel>
                          {lockMode === "height" && <span className="text-[10px] font-semibold text-[var(--accent)]">Driver</span>}
                        </div>
                        <div
                          className={`flex items-center border bg-[var(--bg-base)] transition-[border-color,box-shadow] duration-150 focus-within:border-[var(--accent)] focus-within:shadow-[inset_0_0_0_1px_var(--accent)] ${
                            lockMode === "height" ? "border-[var(--accent)]/60" : "border-[var(--border)]"
                          }`}
                        >
                          <input
                            id="target-height"
                            type="number"
                            inputMode="numeric"
                            min="1"
                            max="100000"
                            step="1"
                            value={resizeHeightValue}
                            onChange={(e) => {
                              setLockMode("height");
                              setTargetValue(e.target.value);
                            }}
                            onBlur={recordCalculation}
                            placeholder="720"
                            style={{ outline: "none" }}
                            className={`min-h-11 w-full bg-transparent px-3 font-mono text-base font-semibold tabular-nums text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]/60 ${NUMBER_INPUT_RESET}`}
                          />
                          <span className="select-none pr-3 font-mono text-xs text-[var(--text-tertiary)]">px</span>
                        </div>
                        <DragSlider
                          ariaLabel="New height in pixels"
                          ariaValueText={canResize ? `${outH} pixels` : undefined}
                          value={canResize ? outH : h}
                          min={16}
                          max={Math.min(100000, Math.max(4096, h * 2, canResize ? Math.ceil(outH / 512) * 512 : 4096))}
                          step={1}
                          shiftStep={16}
                          onChange={(next) => {
                            setLockMode("height");
                            setTargetValue(String(next));
                          }}
                          onCommit={recordCalculation}
                        />
                      </div>
                    </div>

                    {/* Linked scale drag slider */}
                    <div className="mt-3 border-t border-[var(--border-subtle)] pt-3">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-medium text-[var(--text-secondary)]">Scale factor</span>
                        <span className="font-mono font-semibold tabular-nums text-[var(--text-primary)]">
                          {canResize ? `${scaleFactor.toFixed(2)}× (${scalePct}%)` : "—"}
                        </span>
                      </div>
                      <DragSlider
                        ariaLabel="Proportional resize scale factor"
                        ariaValueText={canResize ? `${Math.round(scaleFactor * 100)} percent` : undefined}
                        value={canResize ? scaleFactor : 1}
                        min={0.1}
                        max={Math.max(4, canResize ? Math.ceil(scaleFactor) : 4)}
                        step={0.01}
                        shiftStep={0.25}
                        onChange={(next) => {
                          const nextW = clampValue(Math.round(w * next), 1, 100000);
                          setLockMode("width");
                          setTargetValue(String(nextW));
                        }}
                        onCommit={recordCalculation}
                        ticks={[
                          { value: 0.5, label: "0.5×" },
                          { value: 1, label: "1×" },
                          { value: 2, label: "2×" },
                          { value: 3, label: "3×" },
                          { value: 4, label: "4×" },
                        ]}
                      />
                    </div>

                    {/* Quick target widths */}
                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] text-[var(--text-tertiary)]">Set width:</span>
                      {TARGET_WIDTH_PRESETS.map((presetW) => {
                        const active = lockMode === "width" && targetNum === presetW;
                        return (
                          <button
                            key={presetW}
                            type="button"
                            onClick={() => {
                              setLockMode("width");
                              setTargetValue(String(presetW));
                            }}
                            className={`cursor-pointer border px-2 py-0.5 font-mono text-[11px] tabular-nums transition-colors duration-150 ${
                              active
                                ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                                : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                            }`}
                          >
                            {presetW}
                          </button>
                        );
                      })}
                    </div>

                    {/* Resize output feedback strip */}
                    <div
                      className={`mt-4 flex flex-wrap items-center justify-between gap-3 border px-3.5 py-2.5 ${
                        !canResize
                          ? "border-[var(--border)] bg-[var(--bg-surface)]"
                          : scaleFactor > 1
                            ? "border-[var(--warning)]/35 bg-[var(--warning)]/8"
                            : "border-[var(--border)] bg-[var(--bg-surface)]"
                      }`}
                      aria-live="polite"
                      aria-atomic="true"
                    >
                      {canResize ? (
                        <>
                          <div className="min-w-0">
                            <p className="m-0 flex flex-wrap items-center gap-2 text-sm text-[var(--text-secondary)]">
                              <strong className="font-mono font-bold tabular-nums text-[var(--text-primary)]">
                                {outW} × {outH} px
                              </strong>
                              <span
                                className={`inline-flex items-center border px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${
                                  scaleFactor > 1
                                    ? "border-[var(--warning)]/40 text-[var(--warning)]"
                                    : scaleFactor < 1
                                      ? "border-[var(--success)]/35 text-[var(--success)]"
                                      : "border-[var(--border)] text-[var(--text-secondary)]"
                                }`}
                              >
                                {scaleFactor.toFixed(2)}× ({scalePct}%)
                              </span>
                            </p>
                            <p className="m-0 mt-0.5 text-xs text-[var(--text-secondary)]">
                              {scaleFactor > 1 ? (
                                <>
                                  Enlarging interpolates pixels. For photos, try the{" "}
                                  <Link href="/upscaler" className={linkClass}>
                                    4K Image Upscaler
                                  </Link>
                                  .
                                </>
                              ) : scaleFactor < 1 ? (
                                `Shrinks cleanly to ${scalePct}% of original width and height.`
                              ) : (
                                "Matches original dimensions with no scaling."
                              )}
                            </p>
                          </div>

                          <div className="flex shrink-0 items-center gap-2">
                            <button
                              type="button"
                              onClick={() => copyText("resized", `${outW} × ${outH}`)}
                              className="inline-flex min-h-8 cursor-pointer items-center gap-1 border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                            >
                              {copiedKey === "resized" ? (
                                <>
                                  <CheckIcon size={13} className="text-[var(--success)]" aria-hidden="true" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <CopyIcon size={13} aria-hidden="true" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                            {editorHref && (
                              <Link
                                href={editorHref}
                                className="inline-flex min-h-8 items-center gap-1 bg-[var(--primary)] px-3 text-xs font-semibold text-[var(--primary-fg)] no-underline transition-opacity duration-150 hover:opacity-90"
                              >
                                <span>Open editor</span>
                                <ArrowUpRightIcon size={13} aria-hidden="true" />
                              </Link>
                            )}
                          </div>
                        </>
                      ) : (
                        <p className="m-0 text-xs text-[var(--text-secondary)]">
                          Choose a dimension that keeps both output sides between 1 and 100,000 px.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Print density table */}
                  <div className="p-4 sm:p-6">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <PrinterIcon size={15} className="text-[var(--text-tertiary)]" aria-hidden="true" />
                        <h3 className="m-0 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                          Physical print size
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <div className="flex items-center gap-1.5 border border-[var(--border)] bg-[var(--bg-surface)] px-2 transition-[border-color,box-shadow] duration-150 focus-within:border-[var(--accent)] focus-within:shadow-[inset_0_0_0_1px_var(--accent)]">
                          <ScrubLabel
                            htmlFor="custom-ppi"
                            value={activePpi}
                            min={1}
                            max={2400}
                            step={1}
                            pixelsPerStep={1}
                            onChange={(next) => {
                              setSelectedPpi(next);
                              setCustomPpiInput(String(next));
                            }}
                          >
                            <span className="text-[11px] font-medium text-[var(--text-tertiary)]">PPI</span>
                          </ScrubLabel>
                          <input
                            id="custom-ppi"
                            type="number"
                            inputMode="numeric"
                            min="1"
                            max="2400"
                            step="1"
                            value={customPpiInput}
                            onChange={(e) => {
                              setCustomPpiInput(e.target.value);
                              const val = Number(e.target.value);
                              if (validPpi(val)) setSelectedPpi(Math.round(val));
                            }}
                            style={{ outline: "none" }}
                            className={`min-h-7 w-12 bg-transparent text-right font-mono text-xs font-semibold tabular-nums text-[var(--text-primary)] ${NUMBER_INPUT_RESET}`}
                          />
                        </div>

                        <div className="inline-flex border border-[var(--border)] bg-[var(--bg-surface)]" role="group" aria-label="Primary print unit">
                          <button
                            type="button"
                            aria-pressed={printUnit === "in"}
                            onClick={() => setPrintUnit("in")}
                            className={`min-h-7 cursor-pointer px-2.5 text-[11px] font-semibold transition-colors duration-150 ${
                              printUnit === "in"
                                ? "bg-[var(--primary)] text-[var(--primary-fg)]"
                                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                            }`}
                          >
                            in
                          </button>
                          <button
                            type="button"
                            aria-pressed={printUnit === "cm"}
                            onClick={() => setPrintUnit("cm")}
                            className={`min-h-7 cursor-pointer px-2.5 text-[11px] font-semibold transition-colors duration-150 ${
                              printUnit === "cm"
                                ? "bg-[var(--primary)] text-[var(--primary-fg)]"
                                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                            }`}
                          >
                            cm
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <DragSlider
                        ariaLabel="Print density in pixels per inch"
                        ariaValueText={`${activePpi} pixels per inch`}
                        value={activePpi}
                        min={36}
                        max={Math.max(600, activePpi > 600 ? Math.min(2400, Math.ceil(activePpi / 100) * 100) : 600)}
                        step={1}
                        shiftStep={12}
                        onChange={(next) => {
                          setSelectedPpi(next);
                          setCustomPpiInput(String(next));
                        }}
                        ticks={[
                          { value: 72, label: "72" },
                          { value: 150, label: "150" },
                          { value: 200, label: "200" },
                          { value: 300, label: "300" },
                          { value: 600, label: "600" },
                        ]}
                      />
                    </div>

                    <div className="overflow-x-auto border border-[var(--border-subtle)]">
                      <table className="w-full border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-[var(--border)] bg-[var(--bg-surface)] text-[11px] uppercase tracking-[0.04em] text-[var(--text-tertiary)]">
                            <th scope="col" className="px-3 py-2 font-semibold">Density</th>
                            <th scope="col" className="px-3 py-2 font-semibold">Inches</th>
                            <th scope="col" className="px-3 py-2 font-semibold">Centimeters</th>
                            <th scope="col" className="hidden px-3 py-2 font-semibold sm:table-cell">Best for</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border-subtle)]">
                          {allPpiRows.map((row) => {
                            const active = row.ppi === activePpi;
                            return (
                              <tr
                                key={row.ppi}
                                onClick={() => {
                                  setSelectedPpi(row.ppi);
                                  setCustomPpiInput(String(row.ppi));
                                }}
                                className={`cursor-pointer transition-colors duration-150 ${
                                  active
                                    ? "bg-[var(--accent-soft)]/70"
                                    : "hover:bg-[var(--hover)]"
                                }`}
                              >
                                <th scope="row" className="whitespace-nowrap px-3 py-2 font-mono font-semibold tabular-nums text-[var(--text-primary)]">
                                  <span className="inline-flex items-center gap-1.5">
                                    <span
                                      className={`inline-block size-1.5 ${active ? "bg-[var(--accent)]" : "bg-transparent"}`}
                                      aria-hidden="true"
                                    />
                                    {row.label}
                                  </span>
                                </th>
                                <td className={`whitespace-nowrap px-3 py-2 font-mono tabular-nums ${printUnit === "in" ? "font-semibold text-[var(--text-primary)]" : "text-[var(--text-secondary)]"}`}>
                                  {formatInches(w, row.ppi)} × {formatInches(h, row.ppi)} in
                                </td>
                                <td className={`whitespace-nowrap px-3 py-2 font-mono tabular-nums ${printUnit === "cm" ? "font-semibold text-[var(--text-primary)]" : "text-[var(--text-secondary)]"}`}>
                                  {formatCm(w, row.ppi)} × {formatCm(h, row.ppi)} cm
                                </td>
                                <td className="hidden px-3 py-2 text-[var(--text-secondary)] sm:table-cell">
                                  {row.note}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>

                    <p className="m-0 mt-2.5 text-xs text-[var(--text-secondary)]">
                      Need to write a 300 DPI tag into a PNG or JPG header?{" "}
                      <Link href="/dpi-converter" className={linkClass}>
                        Open the 300 DPI Converter &rarr;
                      </Link>
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* Right column: live blueprint proportion stage */}
            <aside
              aria-label="Live aspect ratio preview"
              className="flex flex-col border-t border-[var(--border-subtle)] bg-[var(--bg-stage)] lg:border-l lg:border-t-0"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-4 py-3">
                <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                  Shape preview
                </span>
                {hasValidInput && (
                  <span className="border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                    {orientation}
                  </span>
                )}
              </div>

              {/* Engineering grid stage */}
              <div
                className="relative flex min-h-[268px] flex-1 flex-col items-center justify-center overflow-hidden px-5 py-7 lg:min-h-[320px]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, var(--border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--border-subtle) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              >
                {hasValidInput ? (
                  <div className="grid grid-cols-[28px_auto] grid-rows-[26px_auto] items-center justify-items-center gap-x-2 gap-y-1.5">
                    {/* Empty corner */}
                    <span aria-hidden="true" />

                    {/* Top width ruler line */}
                    <div
                      className="flex flex-col items-center justify-end transition-[width] duration-150 ease-out"
                      style={{ width: previewW }}
                      aria-hidden="true"
                    >
                      <span className="mb-1 whitespace-nowrap bg-[var(--bg-stage)] px-1 font-mono text-[11px] font-semibold leading-none tabular-nums text-[var(--text-secondary)]">
                        {w} px
                      </span>
                      <span className="relative h-px w-full bg-[var(--border-strong)]">
                        <span className="absolute -top-1 left-0 h-2 w-px bg-[var(--border-strong)]" />
                        <span className="absolute -top-1 right-0 h-2 w-px bg-[var(--border-strong)]" />
                      </span>
                    </div>

                    {/* Left height ruler line */}
                    <div
                      className="relative flex w-full items-center justify-end transition-[height] duration-150 ease-out"
                      style={{ height: previewH }}
                      aria-hidden="true"
                    >
                      <span className="pointer-events-none absolute right-[14px] top-1/2 -translate-y-1/2 translate-x-1/2 -rotate-90 whitespace-nowrap bg-[var(--bg-stage)] px-1 font-mono text-[11px] font-semibold leading-none tabular-nums text-[var(--text-secondary)]">
                        {h} px
                      </span>
                      <span className="relative h-full w-px shrink-0 bg-[var(--border-strong)]">
                        <span className="absolute -left-1 top-0 h-px w-2 bg-[var(--border-strong)]" />
                        <span className="absolute -left-1 bottom-0 h-px w-2 bg-[var(--border-strong)]" />
                      </span>
                    </div>

                    {/* Centered frame & optional overlay */}
                    <div
                      className="relative flex items-center justify-center"
                      style={{
                        width: Math.max(previewW, compareW),
                        height: Math.max(previewH, compareH),
                      }}
                    >
                      <div
                        className="relative flex items-center justify-center border-2 border-[var(--accent)] bg-[var(--accent-soft)]/90 transition-[width,height] duration-150 ease-out"
                        style={{ width: previewW, height: previewH }}
                        role="img"
                        aria-label={`Shape preview for ${w} by ${h} pixels, ${ratioLabel} ratio`}
                      >
                        <span className="pointer-events-none absolute left-0 top-0 size-2 border-l-2 border-t-2 border-[var(--primary)]" aria-hidden="true" />
                        <span className="pointer-events-none absolute right-0 top-0 size-2 border-r-2 border-t-2 border-[var(--primary)]" aria-hidden="true" />
                        <span className="pointer-events-none absolute bottom-0 left-0 size-2 border-b-2 border-l-2 border-[var(--primary)]" aria-hidden="true" />
                        <span className="pointer-events-none absolute bottom-0 right-0 size-2 border-b-2 border-r-2 border-[var(--primary)]" aria-hidden="true" />

                        <span className="relative z-10 whitespace-nowrap bg-[var(--bg-elevated)]/95 px-1.5 py-0.5 font-mono text-xs font-bold leading-none tabular-nums text-[var(--accent)]">
                          {ratioLabel}
                        </span>
                      </div>

                      {hasCompare && (
                        <div
                          className="pointer-events-none absolute border-2 border-dashed border-[var(--text-primary)]/75 bg-transparent transition-[width,height] duration-150 ease-out"
                          style={{ width: compareW, height: compareH }}
                          aria-hidden="true"
                        >
                          <span className="absolute -bottom-5 right-0 whitespace-nowrap bg-[var(--text-primary)] px-1 py-0.5 font-mono text-[10px] font-semibold leading-none text-[var(--bg-elevated)]">
                            {compareFrame.label}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <p className="m-0 max-w-[200px] text-center text-xs text-[var(--text-tertiary)]">
                    Enter valid pixel dimensions to preview the frame shape.
                  </p>
                )}
              </div>

              {/* Comparison frame controls */}
              <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[var(--text-tertiary)]">
                    Compare against frame
                  </span>
                  {hasCompare && (
                    <span className="flex items-center gap-1.5 text-[10px] text-[var(--text-secondary)]">
                      <span className="inline-block w-3 border-t-2 border-dashed border-[var(--text-primary)]" aria-hidden="true" />
                      {compareFrame.label} overlay
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-6 gap-1" role="group" aria-label="Compare aspect ratio overlay">
                  {COMPARE_FRAMES.map((frame) => {
                    const active = compareKey === frame.key;
                    return (
                      <button
                        key={frame.key}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setCompareKey(frame.key)}
                        className={`min-h-8 cursor-pointer border font-mono text-[11px] font-semibold transition-colors duration-150 ${
                          active
                            ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-fg)]"
                            : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        {frame.label}
                      </button>
                    );
                  })}
                </div>
                {compareSummary && (
                  <p className="m-0 mt-2.5 border-l-2 border-[var(--accent)] pl-2.5 text-xs leading-snug text-[var(--text-secondary)]">
                    {compareSummary}
                  </p>
                )}
              </div>

              {/* Compact geometry readout */}
              {hasValidInput && (
                <div className="grid grid-cols-3 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-center">
                  <div className="border-r border-[var(--border-subtle)] px-2 py-2.5">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.05em] text-[var(--text-tertiary)]">
                      Decimal
                    </span>
                    <span className="mt-0.5 block font-mono text-xs font-bold tabular-nums text-[var(--text-primary)]">
                      {(w / h).toFixed(3)}:1
                    </span>
                  </div>
                  <div className="border-r border-[var(--border-subtle)] px-2 py-2.5">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.05em] text-[var(--text-tertiary)]">
                      GCD
                    </span>
                    <span className="mt-0.5 block font-mono text-xs font-bold tabular-nums text-[var(--text-primary)]">
                      {divisor.toLocaleString("en-US")}
                    </span>
                  </div>
                  <div className="px-2 py-2.5">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.05em] text-[var(--text-tertiary)]">
                      Diagonal
                    </span>
                    <span className="mt-0.5 block font-mono text-xs font-bold tabular-nums text-[var(--text-primary)]">
                      {diagonalPx.toLocaleString("en-US")} px
                    </span>
                  </div>
                </div>
              )}
            </aside>
          </div>

          {/* Exact matches band */}
          {hasValidInput && matches.length > 0 && (
            <div className="border-t border-[var(--accent)]/30 bg-[var(--accent-soft)] px-4 py-3.5 sm:px-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-[var(--accent)]">
                  Exact preset matches for {w} × {h}:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {matches.map((m) => (
                    <Link
                      key={`${m.platform}-${m.key}`}
                      href={`/resize/${m.platform}?preset=${m.key}#resizer`}
                      className="inline-flex min-h-8 items-center gap-1.5 border border-[var(--accent)]/30 bg-[var(--bg-elevated)] px-2.5 text-xs font-semibold text-[var(--text-primary)] no-underline transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <PlatformIcon platform={m.platform} className="size-3.5 shrink-0" />
                      <span>{PLATFORM_LABELS.get(m.platform) || m.platform}</span>
                      <span className="font-normal text-[var(--text-secondary)]">{m.label}</span>
                      <ArrowUpRightIcon size={12} className="text-[var(--accent)]" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Same-ratio matches band */}
          {hasValidInput && ratioMatches.length > 0 && (
            <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3.5 sm:px-6">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  Same aspect ratio ({ratioLabel}) presets · {ratioMatches.length} found
                </span>
                {ratioMatches.length > 8 && (
                  <button
                    type="button"
                    onClick={() => setShowAllRatioMatches((v) => !v)}
                    className="cursor-pointer text-xs font-semibold text-[var(--accent)] hover:underline"
                  >
                    {showAllRatioMatches ? "Show fewer" : `Show all ${ratioMatches.length}`}
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {visibleRatioMatches.map((t) => (
                  <Link
                    key={`${t.platform}-${t.key}`}
                    href={`/resize/${t.platform}?preset=${t.key}#resizer`}
                    className="inline-flex min-h-8 items-center gap-1.5 border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 text-xs text-[var(--text-primary)] no-underline transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <PlatformIcon platform={t.platform} className="size-3.5 shrink-0" />
                    <span className="font-medium">{PLATFORM_LABELS.get(t.platform) || t.platform}</span>
                    <span className="text-[var(--text-secondary)]">{t.label}</span>
                    <span className="font-mono text-[11px] tabular-nums text-[var(--text-tertiary)]">
                      {t.w}×{t.h}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1040px] px-3 py-6 sm:px-5 sm:py-8">
        {/* Platform preset browser */}
        <section className="mb-12 border border-[var(--border)] bg-[var(--bg-elevated)]">
          <div className="flex flex-col gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <h2 className="m-0 text-base font-semibold text-[var(--text-primary)]">
                Browse presets by platform
              </h2>
              <p className="m-0 mt-0.5 text-xs text-[var(--text-secondary)]">
                {PLATFORMS.length} platforms · {ALL_TYPES.length} working presets. Load any size into the calculator or open the resizer.
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <MagnifyingGlassIcon
                size={14}
                className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={presetQuery}
                onChange={(e) => setPresetQuery(e.target.value)}
                placeholder="Filter (e.g. story, 1080, banner)"
                aria-label="Filter platform presets"
                className="min-h-9 w-full border border-[var(--border)] bg-[var(--bg-elevated)] pl-8 pr-8 text-xs text-[var(--text-primary)] outline-none placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)]"
              />
              {presetQuery && (
                <button
                  type="button"
                  onClick={() => setPresetQuery("")}
                  aria-label="Clear filter"
                  className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                >
                  <XIcon size={13} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="border-b border-[var(--border-subtle)] p-3 sm:px-6">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Platforms">
              <button
                type="button"
                role="tab"
                aria-selected={selectedPlatform === "all"}
                onClick={() => setSelectedPlatform("all")}
                className={`inline-flex min-h-8 cursor-pointer items-center gap-1.5 border px-2.5 text-xs font-semibold transition-colors duration-150 ${
                  selectedPlatform === "all"
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span>All</span>
                <span className="font-mono text-[10px] opacity-75">{ALL_TYPES.length}</span>
              </button>
              {PLATFORMS.map((p) => {
                const active = selectedPlatform === p.key;
                return (
                  <button
                    key={p.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedPlatform(p.key)}
                    className={`inline-flex min-h-8 cursor-pointer items-center gap-1.5 border px-2.5 text-xs font-semibold transition-colors duration-150 ${
                      active
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <PlatformIcon platform={p.key} className="size-3.5 shrink-0" />
                    <span>{p.label}</span>
                    <span className="font-mono text-[10px] opacity-70">{platformCounts.get(p.key) || 0}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {filteredTypes.length === 0 ? (
            <div className="p-8 text-center">
              <p className="m-0 text-sm text-[var(--text-secondary)]">
                No presets match &ldquo;{presetQuery}&rdquo; in {selectedPlatform === "all" ? "all platforms" : PLATFORM_LABELS.get(selectedPlatform)}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setPresetQuery("");
                  setSelectedPlatform("all");
                }}
                className="mt-3 cursor-pointer border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)] hover:border-[var(--accent)]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-px bg-[var(--border-subtle)] sm:grid-cols-2 lg:grid-cols-3">
              {filteredTypes.map((t) => {
                const isLoaded = hasValidInput && t.w === w && t.h === h;
                return (
                  <div
                    key={`${t.platform}-${t.key}`}
                    className={`flex flex-col justify-between gap-3 p-4 transition-colors duration-150 ${
                      isLoaded
                        ? "bg-[var(--accent-soft)]/55"
                        : "bg-[var(--bg-elevated)] hover:bg-[var(--bg-surface)]"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <MiniRatioFrame w={t.w} h={t.h} maxSize={36} active={isLoaded} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--text-tertiary)]">
                          <PlatformIcon platform={t.platform} className="size-3.5 shrink-0" />
                          <span className="truncate">{PLATFORM_LABELS.get(t.platform) || t.platform}</span>
                          {isLoaded && (
                            <span className="ml-auto shrink-0 border border-[var(--accent)]/40 bg-[var(--bg-elevated)] px-1 py-0 text-[10px] font-semibold text-[var(--accent)]">
                              Loaded
                            </span>
                          )}
                        </div>
                        <p className="m-0 mt-0.5 text-sm font-semibold leading-snug text-[var(--text-primary)]">
                          {t.label}
                        </p>
                        <p className="m-0 mt-1 font-mono text-xs tabular-nums text-[var(--text-secondary)]">
                          {t.w} × {t.h} px <span className="text-[var(--text-tertiary)]">· {t.aspect}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 border-t border-[var(--border-subtle)] pt-2.5">
                      <button
                        type="button"
                        onClick={() => loadDimensions(t.w, t.h, { scroll: true })}
                        className="min-h-8 flex-1 cursor-pointer border border-[var(--border)] bg-[var(--bg-surface)] px-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        {isLoaded ? "Active" : "Calculate"}
                      </button>
                      <Link
                        href={`/resize/${t.platform}?preset=${t.key}#resizer`}
                        className="inline-flex min-h-8 items-center gap-1 border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 text-xs font-semibold text-[var(--accent)] no-underline transition-colors duration-150 hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
                      >
                        <span>Resize</span>
                        <ArrowRightIcon size={12} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Reference tables */}
        <section className="mb-12">
          <h2 className="mb-2 text-[1.25rem] font-semibold text-[var(--text-primary)]">
            Standard aspect ratios and pixel sizes
          </h2>
          <p className="mb-4 max-w-[68ch] text-sm leading-relaxed text-[var(--text-secondary)]">
            Aspect ratio measures width relative to height. Two images with the same ratio scale cleanly into each other without cropping or distortion. For a full breakdown, read the{" "}
            <Link href="/guides/aspect-ratio-guide" className={linkClass}>
              aspect ratio guide
            </Link>
            .
          </p>
          <div className="overflow-x-auto border border-[var(--border)] bg-[var(--bg-elevated)]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--bg-surface)] text-[11px] uppercase tracking-[0.05em] text-[var(--text-tertiary)]">
                  <th scope="col" className="px-4 py-3 font-semibold">Ratio</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Decimal</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Common pixel sizes</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Typical uses</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {ASPECT_RATIO_TABLE.map((row) => (
                  <tr key={row.ratio} className="transition-colors duration-150 hover:bg-[var(--hover)]">
                    <th scope="row" className="whitespace-nowrap px-4 py-2.5 font-semibold text-[var(--text-primary)]">
                      <span className="inline-flex items-center gap-2.5">
                        <MiniRatioFrame w={row.rw} h={row.rh} maxSize={22} />
                        <span className="font-mono tabular-nums">{row.ratio}</span>
                      </span>
                    </th>
                    <td className="whitespace-nowrap px-4 py-2.5 font-mono text-xs tabular-nums text-[var(--text-secondary)]">
                      {row.decimal}
                    </td>
                    <td className="px-4 py-2.5 font-mono text-xs tabular-nums text-[var(--text-secondary)]">
                      {row.pixels}
                    </td>
                    <td className="px-4 py-2.5 text-xs text-[var(--text-secondary)]">{row.use}</td>
                    <td className="whitespace-nowrap px-4 py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() => loadDimensions(row.w, row.h, { scroll: true })}
                        className="min-h-7 cursor-pointer border border-[var(--border)] bg-[var(--bg-surface)] px-2.5 text-xs font-semibold text-[var(--accent)] transition-colors duration-150 hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
                      >
                        Try
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-2 text-[1.25rem] font-semibold text-[var(--text-primary)]">
            Common print sizes at 300 PPI
          </h2>
          <p className="mb-4 max-w-[68ch] text-sm leading-relaxed text-[var(--text-secondary)]">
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
          <div className="overflow-x-auto border border-[var(--border)] bg-[var(--bg-elevated)]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--bg-surface)] text-[11px] uppercase tracking-[0.05em] text-[var(--text-tertiary)]">
                  <th scope="col" className="px-4 py-3 font-semibold">Print size</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Metric</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Pixels at 300 PPI</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Ratio</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {PRINT_TABLE.map((row) => (
                  <tr key={row.size} className="transition-colors duration-150 hover:bg-[var(--hover)]">
                    <th scope="row" className="whitespace-nowrap px-4 py-2.5 font-semibold text-[var(--text-primary)]">
                      {row.size}
                    </th>
                    <td className="whitespace-nowrap px-4 py-2.5 font-mono text-xs tabular-nums text-[var(--text-secondary)]">
                      {row.cm}
                    </td>
                    <td className="whitespace-nowrap px-4 py-2.5 font-mono text-xs tabular-nums text-[var(--text-primary)]">
                      {row.px300}
                    </td>
                    <td className="whitespace-nowrap px-4 py-2.5 font-mono text-xs tabular-nums text-[var(--text-secondary)]">
                      {row.ratio}
                    </td>
                    <td className="whitespace-nowrap px-4 py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() => loadDimensions(row.w, row.h, { ppi: 300, scroll: true })}
                        className="min-h-7 cursor-pointer border border-[var(--border)] bg-[var(--bg-surface)] px-2.5 text-xs font-semibold text-[var(--accent)] transition-colors duration-150 hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
                      >
                        Try
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Formulas in a unified hairline 2x2 grid */}
        <section className="mb-12">
          <h2 className="mb-3 text-[1.25rem] font-semibold text-[var(--text-primary)]">
            Image calculation formulas
          </h2>
          <div className="grid gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2">
            <div className="bg-[var(--bg-elevated)] p-5">
              <h3 className="m-0 mb-2 text-sm font-semibold text-[var(--text-primary)]">Proportional height</h3>
              <p className="m-0 border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-xs text-[var(--accent)]">
                New Height = round(New Width × Height ÷ Width)
              </p>
              <p className="m-0 mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                Keeps the exact aspect ratio when resizing. For 1200 × 800 at 1080 px wide, the height is 720 px.
              </p>
            </div>
            <div className="bg-[var(--bg-elevated)] p-5">
              <h3 className="m-0 mb-2 text-sm font-semibold text-[var(--text-primary)]">Simplified aspect ratio</h3>
              <p className="m-0 border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-xs text-[var(--accent)]">
                Ratio = (Width ÷ GCD) : (Height ÷ GCD)
              </p>
              <p className="m-0 mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                GCD is the greatest common divisor. 1920 and 1080 share a GCD of 120, giving 16:9.
              </p>
            </div>
            <div className="bg-[var(--bg-elevated)] p-5">
              <h3 className="m-0 mb-2 text-sm font-semibold text-[var(--text-primary)]">Megapixels</h3>
              <p className="m-0 border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-xs text-[var(--accent)]">
                MP = (Width × Height) ÷ 1,000,000
              </p>
              <p className="m-0 mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                A 4000 × 3000 photo contains 12,000,000 pixels, or 12.0 MP.
              </p>
            </div>
            <div className="bg-[var(--bg-elevated)] p-5">
              <h3 className="m-0 mb-2 text-sm font-semibold text-[var(--text-primary)]">Print size in inches</h3>
              <p className="m-0 border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-xs text-[var(--accent)]">
                Inches = Pixels ÷ PPI
              </p>
              <p className="m-0 mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                Multiply inches by 2.54 to convert to centimeters. A 2400 px edge prints 8 in wide at 300 PPI.
              </p>
            </div>
          </div>
        </section>

        {/* Worked example */}
        <section className="mb-12 border border-[var(--border)] bg-[var(--bg-surface)] p-5 sm:p-6">
          <h2 className="m-0 mb-2 text-[1.15rem] font-semibold text-[var(--text-primary)]">Try a 3:2 photograph</h2>
          <p className="m-0 max-w-[72ch] text-sm leading-relaxed text-[var(--text-secondary)]">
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
          <button
            type="button"
            onClick={() => {
              setLockMode("width");
              setTargetValue("1080");
              loadDimensions(600, 400, { scroll: true });
            }}
            className="mt-4 inline-flex min-h-9 cursor-pointer items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 text-xs font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <span>Load 600 × 400 example in calculator</span>
            <ArrowRightIcon size={13} aria-hidden="true" />
          </button>
        </section>

        {/* Why image dimensions matter + How to use */}
        <section className="mb-12">
          <h2 className="mb-4 text-[1.25rem] font-semibold text-[var(--text-primary)]">Why image dimensions matter</h2>
          <div className="grid gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-2">
            <div className="bg-[var(--bg-elevated)] p-5">
              <h3 className="m-0 mb-1.5 text-sm font-semibold text-[var(--text-primary)]">Predictable social crops</h3>
              <p className="m-0 text-sm leading-relaxed text-[var(--text-secondary)]">
                Pick the right ratio for each placement before you export. Feed grids, banners, and circular avatars display different crops from the same file, so inspect the platform preview before publishing.
              </p>
            </div>
            <div className="bg-[var(--bg-elevated)] p-5">
              <h3 className="m-0 mb-1.5 text-sm font-semibold text-[var(--text-primary)]">Canvas memory and page speed</h3>
              <p className="m-0 text-sm leading-relaxed text-[var(--text-secondary)]">
                Smaller pixel dimensions reduce browser memory usage and typically shrink encoded downloads. Final KB or MB size still depends on format and quality, so use the{" "}
                <Link href="/compressor" className={linkClass}>
                  Image Compressor
                </Link>{" "}
                to hit a byte limit.
              </p>
            </div>
            <div className="bg-[var(--bg-elevated)] p-5">
              <h3 className="m-0 mb-1.5 text-sm font-semibold text-[var(--text-primary)]">Zero accidental distortion</h3>
              <p className="m-0 text-sm leading-relaxed text-[var(--text-secondary)]">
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
            <div className="bg-[var(--bg-elevated)] p-5">
              <h3 className="m-0 mb-1.5 text-sm font-semibold text-[var(--text-primary)]">Honest enlargement planning</h3>
              <p className="m-0 text-sm leading-relaxed text-[var(--text-secondary)]">
                Increasing pixel dimensions adds interpolated pixels rather than new camera detail. Check the scale factor before enlarging a small file in the{" "}
                <Link href="/upscaler" className={linkClass}>
                  4K Image Upscaler
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-4 text-[1.25rem] font-semibold text-[var(--text-primary)]">
            How to use the image size calculator
          </h2>
          <div className="border border-[var(--border)] bg-[var(--bg-surface)] p-5 sm:p-6">
            <ol className="m-0 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-[var(--text-secondary)]">
              <li>
                <strong className="text-[var(--text-primary)]">Enter pixel dimensions.</strong> Type your source width and height, click the swap button to flip orientation, or choose a quick preset chip.
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">Read ratio, memory, and print size.</strong> Inspect the shape preview, compare it against common frame overlays, and switch between inches, centimeters, and PPI values.
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">Calculate a proportional resize.</strong> Type into either new width or new height, or click a scale multiplier such as 0.5× or 2×.
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">Open a matching preset.</strong> Click any exact or same-ratio platform preset to launch the editor with those dimensions loaded.
              </li>
            </ol>
          </div>
        </section>

        {/* FAQ accordion */}
        <section className="mb-12">
          <h2 className="mb-4 text-[1.25rem] font-semibold text-[var(--text-primary)]">
            Frequently asked questions
          </h2>
          <div className="divide-y divide-[var(--border-subtle)] border border-[var(--border)] bg-[var(--bg-elevated)]">
            {FAQ_ITEMS.map((item, idx) => (
              <details key={item.question} open={idx === 0} className="group">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3.5 text-[0.95rem] font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--hover)] [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <CaretDownIcon
                    size={16}
                    className="shrink-0 text-[var(--text-tertiary)] transition-transform duration-150 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="px-5 pb-4 pt-0 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </section>

        <p className="mb-8 max-w-[72ch] text-sm leading-relaxed text-[var(--text-secondary)]">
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

        {/* Bottom CTA strip */}
        <div className="flex flex-col items-center justify-between gap-4 border border-[var(--border)] bg-[var(--bg-surface)] px-6 py-6 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="m-0 text-base font-semibold text-[var(--text-primary)]">
              Ready to resize or pad your photo?
            </h2>
            <p className="m-0 mt-1 text-sm text-[var(--text-secondary)]">
              Open the free browser editor. Your files stay on your device.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 bg-[var(--primary)] px-6 text-sm font-semibold text-[var(--primary-fg)] no-underline transition-opacity duration-150 hover:opacity-90"
          >
            <span>Resize your image free</span>
            <ArrowRightIcon size={15} weight="bold" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </>
  );
}
