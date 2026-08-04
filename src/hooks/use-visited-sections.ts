"use client";

import * as React from "react";
import { useLocalStorage } from "./use-local-storage";

const STORAGE_KEY = "techo-las-lagunas-visited-v1";

/** Hook para trackear qué secciones visitó el usuario (gamificación de lectura). */
export function useVisitedSections(allSectionIds: string[]) {
  const [visited, setVisited, hydrated] = useLocalStorage<Record<string, boolean>>(
    STORAGE_KEY,
    {}
  );

  // Observar cada sección y marcarla como visitada cuando entra en viewport
  React.useEffect(() => {
    if (!hydrated) return;
    const observer = new IntersectionObserver(
      (entries) => {
        let changed = false;
        const updates: Record<string, boolean> = {};
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.3) {
            if (!visited[entry.target.id]) {
              updates[entry.target.id] = true;
              changed = true;
            }
          }
        });
        if (changed) {
          setVisited((prev) => ({ ...prev, ...updates }));
        }
      },
      { threshold: [0.3] }
    );
    allSectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [hydrated, allSectionIds.join(",")]); // allSectionIds es estable

  const visitedCount = React.useMemo(
    () => allSectionIds.filter((id) => visited[id]).length,
    [visited, allSectionIds]
  );
  const totalCount = allSectionIds.length;
  const progress = totalCount > 0 ? Math.round((visitedCount / totalCount) * 100) : 0;
  const isComplete = visitedCount === totalCount && totalCount > 0;

  return { visited, visitedCount, totalCount, progress, isComplete, hydrated };
}
