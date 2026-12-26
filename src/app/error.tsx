"use client";

import Link from "next/link";
import { ArrowClockwiseIcon, WarningCircleIcon } from "@phosphor-icons/react";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-[680px] w-full mx-auto px-5 py-20 text-center">
      <div className="mb-4 flex justify-center">
        <span className="grid size-12 place-items-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
          <WarningCircleIcon size={24} aria-hidden="true" />
        </span>
      </div>
      <h1 className="text-[1.5rem] font-semibold tracking-tight mb-2 text-[var(--text-primary)]">
        The editor stopped unexpectedly
      </h1>
      <p className="text-[0.9rem] text-[var(--text-tertiary)] max-w-[420px] mx-auto mb-6 leading-relaxed">
        A part of this page failed to render. Your images were processed on this device and were never uploaded.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex min-h-11 items-center gap-2 bg-[var(--primary)] text-[var(--primary-fg)] border-none px-5 py-2.5 font-semibold text-sm cursor-pointer transition-colors hover:bg-[var(--primary-hover)]"
        >
          <ArrowClockwiseIcon size={16} aria-hidden="true" />
          Reload the editor
        </button>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-sm text-[var(--text-secondary)] underline underline-offset-2 hover:text-[var(--text-primary)]"
        >
          Back to the square image editor
        </Link>
      </div>
    </div>
  );
}
