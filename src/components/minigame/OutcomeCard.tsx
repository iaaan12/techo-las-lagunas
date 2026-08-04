"use client";

/**
 * OutcomeCard — Resultado de una decisión elegida.
 *
 * - Texto narrativo del resultado.
 * - Color-coded según el tipo (positive/negative/neutral/mixed).
 * - Cambios de stats como deltas animados.
 * - Notificación de logros y roles desbloqueados.
 * - Botón "Continuar" para avanzar al próximo evento.
 */

import * as React from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, MinusCircle, Sparkles, Award, Unlock } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { DynamicIcon } from "@/components/dynamic-icon";
import type {
  EventOutcome,
  GameEffects,
  PlayerStatKey,
} from "@/types/minigame";
import { ROLE_BY_ID } from "@/data/minigame/roles";
import { ACHIEVEMENT_BY_ID } from "@/data/minigame/achievements";
import { OUTCOME_STYLES, STAT_LABELS } from "./constants";

export interface OutcomeCardProps {
  /** Resultado a mostrar. */
  outcome: EventOutcome;
  /** Efectos aplicados (para mostrar deltas de stats). */
  effects: GameEffects | null;
  /** Si está procesando el avance (cargando). */
  advancing?: boolean;
  /** Si no hay más eventos después (fin del juego). */
  isFinal?: boolean;
  /** Callback al continuar. */
  onContinue: () => void;
  /** Clase extra. */
  className?: string;
}

const OUTCOME_ICON = {
  positive: CheckCircle2,
  negative: XCircle,
  neutral: MinusCircle,
  mixed: Sparkles,
} as const;

export function OutcomeCard({
  outcome,
  effects,
  advancing = false,
  isFinal = false,
  onContinue,
  className,
}: OutcomeCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const styles = OUTCOME_STYLES[outcome.type];
  const Icon = OUTCOME_ICON[outcome.type];

  // Deltas de stats a mostrar (stats + energy shortcut).
  const statDeltas: { key: PlayerStatKey; delta: number }[] = React.useMemo(() => {
    const result: { key: PlayerStatKey; delta: number }[] = [];
    if (effects?.stats) {
      (Object.keys(effects.stats) as PlayerStatKey[]).forEach((key) => {
        const delta = effects.stats?.[key];
        if (typeof delta === "number" && delta !== 0) {
          result.push({ key, delta });
        }
      });
    }
    // Energy shortcut: si se usó `energy` directamente y no está ya en stats.
    if (
      typeof effects?.energy === "number" &&
      effects.energy !== 0 &&
      !effects.stats?.energia
    ) {
      result.push({ key: "energia", delta: effects.energy });
    }
    return result;
  }, [effects]);

  // Logros desbloqueados.
  const unlockedAchievements = React.useMemo(() => {
    if (!effects?.achievements) return [];
    return effects.achievements
      .map((id) => ACHIEVEMENT_BY_ID[id])
      .filter(Boolean);
  }, [effects]);

  // Roles desbloqueados.
  const unlockedRoles = React.useMemo(() => {
    if (!effects?.unlockRoles) return [];
    return effects.unlockRoles
      .map((id) => ROLE_BY_ID[id])
      .filter(Boolean);
  }, [effects]);

  return (
    <motion.article
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn(
        "flex flex-col gap-4 rounded-xl border-2 p-4 shadow-sm sm:p-5",
        styles.bg,
        styles.border,
        className,
      )}
      aria-live="polite"
      aria-label="Resultado de tu decisión"
    >
      {/* Header con ícono y tipo */}
      <header className="flex items-center gap-2.5">
        <Icon className={cn("size-5 shrink-0", styles.icon)} aria-hidden="true" />
        <span
          className={cn(
            "text-xs font-semibold uppercase tracking-wide",
            styles.text,
          )}
        >
          {styles.label}
        </span>
      </header>

      {/* Texto narrativo */}
      <p className="text-sm leading-relaxed text-foreground sm:text-base">
        {outcome.text}
      </p>

      {/* Deltas de stats */}
      {statDeltas.length > 0 && (
        <div
          className="flex flex-wrap gap-1.5"
          aria-label="Cambios en tus estadísticas"
        >
          <AnimatePresence>
            {statDeltas.map(({ key, delta }) => {
              const positive = delta > 0;
              return (
                <motion.span
                  key={`delta-${key}`}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.8 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-semibold tabular-nums",
                    positive
                      ? "border-emerald-300 bg-emerald-100/60 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
                      : "border-rose-300 bg-rose-100/60 text-rose-800 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200",
                  )}
                >
                  <span aria-hidden="true">{positive ? "▲" : "▼"}</span>
                  <span>{STAT_LABELS[key]}</span>
                  <span className="font-mono">
                    {positive ? "+" : ""}
                    {delta}
                  </span>
                </motion.span>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {/* Logros desbloqueados */}
      {unlockedAchievements.length > 0 && (
        <div
          className="flex flex-col gap-2 rounded-lg border border-accent/50 bg-accent/10 p-3"
          aria-label="Logros desbloqueados"
        >
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-accent-foreground">
            <Award className="size-3.5" aria-hidden="true" />
            <span>Logro{unlockedAchievements.length > 1 ? "s" : ""} desbloqueado{unlockedAchievements.length > 1 ? "s" : ""}</span>
          </div>
          {unlockedAchievements.map((ach) => (
            <div key={ach.id} className="flex items-center gap-2">
              <div className="flex size-7 shrink-0 items-center justify-center rounded-md border border-accent/50 bg-accent/20">
                <DynamicIcon name={ach.icon} className="size-4 text-accent-foreground" />
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="text-sm font-semibold leading-tight text-foreground">
                  {ach.name}
                </span>
                <span className="text-xs leading-snug text-muted-foreground">
                  {ach.description}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Roles desbloqueados */}
      {unlockedRoles.length > 0 && (
        <div
          className="flex flex-col gap-1.5 rounded-lg border border-primary/30 bg-primary/5 p-3"
          aria-label="Roles desbloqueados"
        >
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
            <Unlock className="size-3.5" aria-hidden="true" />
            <span>Nuevo rol{unlockedRoles.length > 1 ? "es" : ""}</span>
          </div>
          {unlockedRoles.map((role) => (
            <div key={role.id} className="flex flex-col">
              <span className="text-sm font-semibold leading-tight text-foreground">
                {role.name}
              </span>
              <span className="text-xs leading-snug text-muted-foreground">
                {role.description}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Botón continuar */}
      <Button
        type="button"
        size="lg"
        onClick={onContinue}
        disabled={advancing}
        className="mt-1 h-11 w-full text-sm font-semibold sm:w-auto sm:self-end"
      >
        {advancing
          ? "Cargando..."
          : isFinal
            ? "Ver mi trayectoria"
            : "Continuar"}
      </Button>
    </motion.article>
  );
}
