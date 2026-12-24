"use client";

import { create } from "zustand";

export const SIDEBAR_STORAGE_KEY = "squarepic-sidebar-hidden";
export const SIDEBAR_STICKY_KEY = "squarepic-sidebar-sticky";

export function applySidebarHidden(hidden: boolean, persist = true) {
  if (typeof document === "undefined") return;
  if (hidden) document.documentElement.dataset.sidebar = "hidden";
  else delete document.documentElement.dataset.sidebar;
  if (persist) {
    try {
      if (hidden) window.localStorage.setItem(SIDEBAR_STORAGE_KEY, "hidden");
      else window.localStorage.removeItem(SIDEBAR_STORAGE_KEY);
    } catch {
      // The sidebar still hides for this page view.
    }
  }
}

function rememberSticky(sticky: boolean) {
  try {
    if (sticky) window.sessionStorage.setItem(SIDEBAR_STICKY_KEY, "1");
    else window.sessionStorage.removeItem(SIDEBAR_STICKY_KEY);
  } catch {
    // Sticky state still applies for this page view.
  }
}

interface UIState {
  sidebarHidden: boolean;
  /** True after the user opens the sidebar by hand; auto-hide stays off until they hide it again. */
  sticky: boolean;
  openSidebar: () => void;
  closeSidebar: () => void;
  autoHide: () => void;
  hydrate: () => void;
}

export const useUI = create<UIState>((set, get) => ({
  sidebarHidden: false,
  sticky: false,
  openSidebar: () => {
    applySidebarHidden(false);
    rememberSticky(true);
    set({ sidebarHidden: false, sticky: true });
  },
  closeSidebar: () => {
    applySidebarHidden(true);
    rememberSticky(false);
    set({ sidebarHidden: true, sticky: false });
  },
  autoHide: () => {
    if (get().sticky) return;
    // Don't persist: the manual choice in localStorage stays "open" so the
    // sidebar peeks open again on the next page before hiding itself.
    applySidebarHidden(true, false);
    set({ sidebarHidden: true });
  },
  hydrate: () => {
    let hidden = false;
    let sticky = false;
    try {
      hidden = window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === "hidden";
      sticky = window.sessionStorage.getItem(SIDEBAR_STICKY_KEY) === "1";
    } catch {
      // Fall back to the visible sidebar when storage is blocked.
    }
    if (sticky) hidden = false;
    applySidebarHidden(hidden, false);
    set({ sidebarHidden: hidden, sticky });
  },
}));
