"use client";

/**
 * AchievementCard — Tarjeta de logro desbloqueable.
 *
 * Muestra ícono, nombre, descripción y rareza.
 * Estado desbloqueado vs bloqueado (con condición legible).
 * Colores por rareza: comun (gris), especial (azul), destacado (amarillo),
 * extraordinario (violeta).
 */

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Lock } from "lucide-react";

import { cn } from "@/lib/utils";
import { DynamicIcon } from "@/components/dynamic-icon";
import type { Achievement } from "@/types/minigame";
import { RARITY_STYLES } from "./constants";

export interface AchievementCardProps {
  /** Logro a mostrar. */
  achievement: Achievement;
  /** Si está desbloqueado o no. */
  unlocked: boolean;
  /** Variante compacta. */
  compact?: boolean;
  /** Clase extra. */
  className?: string;
}

export function AchievementCard({
  achievement,
  unlocked,
  compact = false,
  className,
}: AchievementCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const rarity = RARITY_STYLES[achievement.rarity];

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={cn(
        "relative flex items-start gap-3 rounded-lg border p-3 transition-colors",
        unlocked
          ? cn("bg-card", rarity.ring, "ring-1", rarity.glow)
          : "border-dashed border-border bg-muted/40 opacity-80",
        compact ? "p-2.5" : "p-3",
        className,
      )}
      role="group"
      aria-label={`Logro: ${achievement.name}. ${
        unlocked ? "Desbloqueado" : "Bloqueado"
      }.`}
    >
      {/* Ícono */}
      <div
        className={cn(
          "flex shrink-0 items-center justify-center rounded-md border",
          compact ? "size-8" : "size-10",
          unlocked
            ? cn("bg-background", rarity.badge)
            : "border-border bg-muted text-muted-foreground",
        )}
      >
        {unlocked ? (
          <DynamicIcon
            name={achievement.icon}
            className={compact ? "size-4" : "size-5"}
          />
        ) : (
          <Lock className={compact ? "size-4" : "size-5"} aria-hidden="true" />
        )}
      </div>

      {/* Cuerpo */}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={cn(
              "font-semibold leading-tight",
              compact ? "text-xs" : "text-sm",
              !unlocked && "text-muted-foreground",
            )}
          >
            {achievement.name}
          </span>
          <span
            className={cn(
              "rounded-full border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
              rarity.badge,
            )}
          >
            {rarity.label}
          </span>
        </div>
        <p
          className={cn(
            "leading-snug text-muted-foreground",
            compact ? "text-[11px]" : "text-xs",
          )}
        >
          {unlocked ? achievement.description : achievement.condition}
        </p>
      </div>
    </motion.div>
  );
}
