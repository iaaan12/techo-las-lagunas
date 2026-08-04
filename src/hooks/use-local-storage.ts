"use client";

import * as React from "react";

/** Hook para persistir estado en localStorage con SSR-safe init. */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [stored, setStored] = React.useState<T>(initialValue);
  const [hydrated, setHydrated] = React.useState(false);

  // Leer al montar
  React.useEffect(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item) setStored(JSON.parse(item));
    } catch {
      // ignore
    }
    setHydrated(true);
  }, [key]); // key es estable

  const setValue = React.useCallback(
    (value: T | ((prev: T) => T)) => {
      setStored((prev) => {
        const next = value instanceof Function ? value(prev) : value;
        try {
          window.localStorage.setItem(key, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    [key]
  );

  return [stored, setValue, hydrated] as const;
}
