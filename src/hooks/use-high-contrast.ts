"use client";

import * as React from "react";

const STORAGE_KEY = "techo-las-lagunas-high-contrast-v1";

/** Hook para el modo alto contraste (accesibilidad). Aplica clase al <html>. */
export function useHighContrast() {
  const [enabled, setEnabledState] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem(STORAGE_KEY) === "true";
      setEnabledState(stored);
      if (stored) {
        document.documentElement.classList.add("high-contrast");
      }
    } catch {
      // ignore
    }
  }, []);

  const setEnabled = React.useCallback((value: boolean) => {
    setEnabledState(value);
    try {
      localStorage.setItem(STORAGE_KEY, String(value));
      if (value) {
        document.documentElement.classList.add("high-contrast");
      } else {
        document.documentElement.classList.remove("high-contrast");
      }
    } catch {
      // ignore
    }
  }, []);

  const toggle = React.useCallback(() => {
    setEnabled(!enabled);
  }, [enabled, setEnabled]);

  return { enabled, setEnabled, toggle, mounted };
}
