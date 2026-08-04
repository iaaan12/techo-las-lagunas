"use client";

/**
 * EventCard — Tarjeta del evento actual.
 *
 * Muestra título, descripción, badge de capítulo y las opciones
 * disponibles (renderizadas con DecisionOption).
 * Las opciones bloqueadas muestran explicación legible.
 * Sutil animación de entrada.
 */

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { EventOption, GameEvent, GameSession } from "@/types/minigame";
import { checkConditions } from "@/lib/minigame/engine";
import { DecisionOption } from "./DecisionOption";
import { CHAPTER_SHORT } from "./constants";

export interface EventCardProps {
  /** Evento a mostrar. */
  event: GameEvent;
  /** Sesión actual (para verificar condiciones de las opciones). */
  session: GameSession;
  /** Callback al elegir una opción. */
  onChoose: (option: EventOption) => void;
  /** Si ya se eligió una opción (deshabilita todas). */
  resolved?: boolean;
  /** Clase extra. */
  className?: string;
}

export function EventCard({
  event,
  session,
  onChoose,
  resolved = false,
  className,
}: EventCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn(
        "relative flex flex-col gap-4 rounded-xl border border-border bg-card p-4 shadow-sm sm:p-5",
        className,
      )}
      aria-labelledby={`event-title-${event.id}`}
    >
      {/* Header: badge capítulo + título */}
      <header className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant="secondary"
            className="bg-primary/10 text-primary"
            aria-label={`Capítulo: ${CHAPTER_SHORT[event.chapter]}`}
          >
            {CHAPTER_SHORT[event.chapter]}
          </Badge>
          {event.once && (
            <Badge variant="outline" className="text-xs">
              Solo una vez
            </Badge>
          )}
        </div>
        <h3
          id={`event-title-${event.id}`}
          className="font-display text-xl leading-tight text-foreground sm:text-2xl"
        >
          {event.title}
        </h3>
      </header>

      {/* Descripción */}
      <p className="text-sm leading-relaxed text-foreground/90 sm:text-base">
        {event.description}
      </p>

      {/* Opciones */}
      <div
        className="flex flex-col gap-2.5"
        role="group"
        aria-label="Opciones disponibles"
      >
        {event.options.map((option) => {
          const locked = !checkConditions(option.conditions, session);
          return (
            <DecisionOption
              key={option.id}
              option={option}
              locked={locked}
              onChoose={onChoose}
              disabled={resolved}
            />
          );
        })}
      </div>
    </motion.article>
  );
}
