"use client";

import { useEffect } from "react";
import { DesktopIcon, MoonIcon, SunIcon } from "@phosphor-icons/react";
import { useTheme, type ThemeMode } from "@/lib/theme-store";

const OPTIONS: { value: ThemeMode; label: string; Icon: typeof SunIcon }[] = [
  { value: "light", label: "Light theme", Icon: SunIcon },
  { value: "dark", label: "Dark theme", Icon: MoonIcon },
  { value: "system", label: "System theme", Icon: DesktopIcon },
];

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { mode, resolved, setMode, hydrate } = useTheme();

  useEffect(() => {
    hydrate();
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (useTheme.getState().mode === "system") useTheme.getState().setMode("system", false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [hydrate]);

  if (compact) {
    const isDark = resolved === "dark";
    return (
      <button
        type="button"
        onClick={() => setMode(isDark ? "light" : "dark")}
        aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
        title={isDark ? "Switch to light theme" : "Switch to dark theme"}
        className="inline-flex size-10 items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--text-primary)]"
      >
        {isDark ? <MoonIcon aria-hidden="true" size={19} /> : <SunIcon aria-hidden="true" size={19} />}
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label="Color theme"
      className="inline-flex w-full items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
    >
      {OPTIONS.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          onClick={() => setMode(value)}
          aria-label={label}
          aria-pressed={mode === value}
          title={label}
          className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg text-xs font-medium text-[var(--text-tertiary)] transition-colors hover:text-[var(--text-primary)] aria-pressed:bg-[var(--bg-elevated)] aria-pressed:text-[var(--text-primary)] aria-pressed:shadow-[var(--shadow-sm)]"
        >
          <Icon aria-hidden="true" size={15} />
          <span className="hidden xl:inline">{value === "light" ? "Light" : value === "dark" ? "Dark" : "Auto"}</span>
        </button>
      ))}
    </div>
  );
}
