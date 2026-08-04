"use client";

import * as React from "react";
import { constructionConfig } from "@/data/constructionConfig";
import { useLocalStorage } from "./use-local-storage";

const STORAGE_KEY = "techo-las-lagunas-checklist-v1";

/** Todos los ids de items de packing desde la configuración. */
export const ALL_PACKING_IDS = constructionConfig.packingCategories.flatMap((c) =>
  c.items.map((i) => i.id)
);

/** Hook central del checklist: estado, progreso y acciones, persistido en localStorage. */
export function usePackingChecklist() {
  const [checked, setChecked, hydrated] = useLocalStorage<Record<string, boolean>>(
    STORAGE_KEY,
    {}
  );

  const toggle = React.useCallback(
    (id: string) => {
      setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
    },
    [setChecked]
  );

  const setItem = React.useCallback(
    (id: string, value: boolean) => {
      setChecked((prev) => ({ ...prev, [id]: value }));
    },
    [setChecked]
  );

  const uncheckAll = React.useCallback(() => {
    setChecked({});
  }, [setChecked]);

  const checkAll = React.useCallback(() => {
    const all: Record<string, boolean> = {};
    ALL_PACKING_IDS.forEach((id) => (all[id] = true));
    setChecked(all);
  }, [setChecked]);

  const checkedCount = React.useMemo(
    () => ALL_PACKING_IDS.filter((id) => checked[id]).length,
    [checked]
  );

  const totalCount = ALL_PACKING_IDS.length;
  const progress = totalCount > 0 ? Math.round((checkedCount / totalCount) * 100) : 0;
  const isComplete = checkedCount === totalCount && totalCount > 0;

  const pendingItems = React.useMemo(() => {
    const list: { id: string; label: string; category: string }[] = [];
    constructionConfig.packingCategories.forEach((cat) => {
      cat.items.forEach((item) => {
        if (!checked[item.id]) {
          list.push({ id: item.id, label: item.label, category: cat.title });
        }
      });
    });
    return list;
  }, [checked]);

  const requiredItems = React.useMemo(
    () =>
      constructionConfig.packingCategories.flatMap((c) =>
        c.items.filter((i) => i.required)
      ),
    []
  );
  const pendingRequiredCount = requiredItems.filter((r) => !checked[r.id]).length;

  return {
    checked,
    toggle,
    setItem,
    uncheckAll,
    checkAll,
    checkedCount,
    totalCount,
    progress,
    isComplete,
    pendingItems,
    pendingRequiredCount,
    requiredCount: requiredItems.length,
    hydrated,
  };
}
