"use client";

import * as React from "react";

/** Evento custom para sincronizar instancias del hook con la misma clave. */
const STORAGE_SYNC_EVENT = "techo-ls-sync";

/** Hook para persistir estado en localStorage con SSR-safe init y sync entre instancias. */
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

  // Escuchar cambios desde otras instancias del hook y desde storage events
  React.useEffect(() => {
    const onSync = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail?.key !== key) return;
      // Diferir para evitar setState durante render de otra instancia
      setTimeout(() => {
        try {
          const item = window.localStorage.getItem(key);
          if (item) setStored(JSON.parse(item));
        } catch {
          // ignore
        }
      }, 0);
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key !== key) return;
      setTimeout(() => {
        try {
          setStored(e.newValue ? JSON.parse(e.newValue) : initialValue);
        } catch {
          // ignore
        }
      }, 0);
    };
    window.addEventListener(STORAGE_SYNC_EVENT, onSync as EventListener);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(STORAGE_SYNC_EVENT, onSync as EventListener);
      window.removeEventListener("storage", onStorage);
    };
  }, [key, initialValue]);

  const setValue = React.useCallback(
    (value: T | ((prev: T) => T)) => {
      setStored((prev) => {
        const next = value instanceof Function ? value(prev) : value;
        try {
          window.localStorage.setItem(key, JSON.stringify(next));
          // Notificar a otras instancias del hook
          window.dispatchEvent(
            new CustomEvent(STORAGE_SYNC_EVENT, { detail: { key, value: next } })
          );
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
