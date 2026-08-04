"use client";

/**
 * DecisionOption — Botón de opción dentro de un EventCard.
 *
 * - Etiqueta (label) y descripción opcional.
 * - Nivel de riesgo si aplica (bajo/medio/alto como texto, no porcentajes).
 * - Estado bloqueado con explicación legible.
 * - Animación hover/tap. Mínimo 44px de alto (touch-friendly).
 */

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Lock, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import type { EventOption } from "@/types/minigame";
import {
  RISK_LABELS,
  RISK_STYLES,
  describeConditions,
  getRiskLevel,
  type RiskLevel,
} from "./constants";

export interface DecisionOptionProps {
  /** Opción del evento. */
  option: EventOption;
  /** Si está bloqueada (no se cumplen las condiciones). */
  locked: boolean;
  /** Textos explicativos de por qué está bloqueada. */
  lockReasons?: string[];
  /** Callback al elegir la opción. */
  onChoose: (option: EventOption) => void;
  /** Deshabilitado por otra razón (ej: ya se eligió otra). */
  disabled?: boolean;
  /** Clase extra. */
  className?: string;
}

export function DecisionOption({
  option,
  locked,
  lockReasons,
  onChoose,
  disabled = false,
  className,
}: DecisionOptionProps) {
  const prefersReducedMotion = useReducedMotion();
  const risk: RiskLevel | null = React.useMemo(
    () => (locked ? null : getRiskLevel(option)),
    [option, locked],
  );
  const reasons = lockReasons ?? describeConditions(option.conditions);

  const handleClick = React.useCallback(() => {
    if (locked || disabled) return;
    onChoose(option);
  }, [locked, disabled, onChoose, option]);

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleClick();
      }
    },
    [handleClick],
  );

  if (locked) {
    return (
      <div
        className={cn(
          "flex min-h-[44px] w-full flex-col gap-1 rounded-lg border border-dashed border-border bg-muted/40 p-3 text-left",
          className,
        )}
        aria-disabled="true"
        role="button"
        tabIndex={-1}
      >
        <div className="flex items-start gap-2">
          <Lock
            className="mt-0.5 size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="text-sm font-medium text-muted-foreground">
              {option.label}
            </span>
            {reasons.length > 0 && (
              <span className="text-xs italic text-muted-foreground/80">
                {reasons.join(" · ")}
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      disabled={disabled}
      aria-label={`${option.label}${risk ? `. ${RISK_LABELS[risk]}` : ""}`}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.01 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.18 }}
      className={cn(
        "group relative flex min-h-[44px] w-full items-center gap-3 rounded-lg border border-border bg-card p-3 text-left transition-colors",
        "hover:border-primary hover:bg-primary/5 hover:shadow-sm",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-border disabled:hover:bg-card disabled:hover:shadow-none",
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-sm font-semibold leading-tight text-foreground">
            {option.label}
          </span>
          {risk && (
            <span
              className={cn(
                "rounded-full px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
                RISK_STYLES[risk],
              )}
              aria-label={RISK_LABELS[risk]}
            >
              {RISK_LABELS[risk]}
            </span>
          )}
        </div>
        {option.description && (
          <span className="text-xs leading-snug text-muted-foreground">
            {option.description}
          </span>
        )}
      </div>
      <ChevronRight
        className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
        aria-hidden="true"
      />
    </motion.button>
  );
}
