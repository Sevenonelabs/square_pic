"use client";

import { create } from "zustand";

export type ThemeMode = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "squarepic-theme";
export const THEME_COLORS: Record<ResolvedTheme, string> = {
  light: "#ffffff",
  dark: "#0b0e17",
};

export function resolveTheme(mode: ThemeMode): ResolvedTheme {
  if (mode === "system") {
    if (typeof window === "undefined") return "light";
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  return mode;
}

export function applyTheme(resolved: ResolvedTheme) {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.mode = resolved;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", THEME_COLORS[resolved]);
}

interface ThemeState {
  mode: ThemeMode;
  resolved: ResolvedTheme;
  hydrated: boolean;
  setMode: (mode: ThemeMode, persist?: boolean) => void;
  toggle: () => void;
  hydrate: () => void;
}

export const useTheme = create<ThemeState>((set, get) => ({
  mode: "system",
  resolved: "light",
  hydrated: false,
  setMode: (mode, persist = true) => {
    const resolved = resolveTheme(mode);
    applyTheme(resolved);
    if (persist && typeof window !== "undefined") {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, mode);
      } catch {
        // The selected theme still applies for this page view.
      }
    }
    set({ mode, resolved, hydrated: true });
  },
  toggle: () => {
    const next: ThemeMode = get().resolved === "dark" ? "light" : "dark";
    get().setMode(next);
  },
  hydrate: () => {
    if (get().hydrated || typeof window === "undefined") return;
    let mode: ThemeMode = "system";
    try {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === "light" || stored === "dark" || stored === "system") mode = stored;
    } catch {
      // Use the system preference when storage is blocked.
    }
    const resolved = resolveTheme(mode);
    applyTheme(resolved);
    set({ mode, resolved, hydrated: true });
  },
}));
