"use client";

import * as React from "react";
import { useReadingMode } from "@/hooks/use-reading-mode";

/** Oculta su contenido cuando el modo lectura está activo. */
export function HideInReadingMode({ children }: { children: React.ReactNode }) {
  const { enabled, mounted } = useReadingMode();
  if (!mounted || enabled) return null;
  return <>{children}</>;
}
