"use client";

import * as React from "react";

const STORAGE_KEY = "techo-las-lagunas-reading-mode-v1";
const EVENT_NAME = "techo-reading-mode-change";

/** Hook para el modo lectura: oculta widgets interactivos y simplifica la vista. */
export function useReadingMode() {
  const [enabled, setEnabledState] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      setEnabledState(stored === "true");
    } catch {
      // ignore
    }

    const onChange = () => {
      try {
        setEnabledState(localStorage.getItem(STORAGE_KEY) === "true");
      } catch {
        // ignore
      }
    };
    window.addEventListener(EVENT_NAME, onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener(EVENT_NAME, onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  const setEnabled = React.useCallback((value: boolean) => {
    setEnabledState(value);
    try {
      localStorage.setItem(STORAGE_KEY, String(value));
      window.dispatchEvent(new Event(EVENT_NAME));
    } catch {
      // ignore
    }
  }, []);

  const toggle = React.useCallback(() => {
    setEnabled(!enabled);
  }, [enabled, setEnabled]);

  return { enabled, setEnabled, toggle, mounted };
}
