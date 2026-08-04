"use client";

/**
 * StatBar — Barra compacta de estadística del personaje.
 *
 * Muestra etiqueta, valor numérico, barra animada y delta (cambio reciente).
 * Color basado en valor: rojo < 30, amarillo 30-60, verde > 60.
 * Respeta prefers-reduced-motion.
 */

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";
import type { PlayerStatKey } from "@/types/minigame";
import {
  STAT_DESCRIPTIONS,
  STAT_LABELS,
  getStatColor,
  getStatTextColor,
} from "./constants";

export interface StatBarProps {
  /** Clave de la estadística. */
  stat: PlayerStatKey;
  /** Valor actual (0-100). */
  value: number;
  /** Delta reciente (positivo o negativo). Si es 0 o undefined, no se muestra. */
  delta?: number;
  /** Variante compacta (más chica aún, para modo quick). */
  compact?: boolean;
  /** Clase extra. */
  className?: string;
}

export function StatBar({
  stat,
  value,
  delta,
  compact = false,
  className,
}: StatBarProps) {
  const prefersReducedMotion = useReducedMotion();
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const label = STAT_LABELS[stat];
  const description = STAT_DESCRIPTIONS[stat];
  const barColor = getStatColor(clamped);
  const valueColor = getStatTextColor(clamped);

  const hasDelta = typeof delta === "number" && delta !== 0;
  const deltaPositive = hasDelta && (delta as number) > 0;

  return (
    <div
      className={cn(
        "flex flex-col gap-1",
        compact ? "text-xs" : "text-sm",
        className,
      )}
      title={description}
    >
      <div className="flex items-baseline justify-between gap-2">
        <span
          className={cn(
            "font-medium leading-none",
            compact ? "text-[11px]" : "text-xs",
          )}
        >
          {label}
        </span>
        <div className="flex items-baseline gap-1.5">
          {hasDelta && (
            <motion.span
              key={`delta-${stat}-${delta}`}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }
              }
              animate={{ opacity: 1, y: 0 }}
              aria-hidden="true"
              className={cn(
                "inline-flex items-center font-mono text-[10px] font-bold tabular-nums",
                deltaPositive
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-rose-600 dark:text-rose-400",
              )}
            >
              {deltaPositive ? "+" : ""}
              {delta}
            </motion.span>
          )}
          <span
            className={cn(
              "font-mono font-bold tabular-nums leading-none",
              compact ? "text-xs" : "text-sm",
              valueColor,
            )}
            aria-label={`${label}: ${clamped} de 100`}
          >
            {clamped}
          </span>
        </div>
      </div>
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-full bg-muted",
          compact ? "h-1.5" : "h-2",
        )}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <motion.div
          className={cn("h-full rounded-full", barColor)}
          initial={
            prefersReducedMotion ? { width: `${clamped}%` } : { width: 0 }
          }
          animate={{ width: `${clamped}%` }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 120, damping: 20 }
          }
        />
      </div>
    </div>
  );
}
