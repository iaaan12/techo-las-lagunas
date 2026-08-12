"use client";

import * as React from "react";

export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isOver: boolean;
  totalMs: number;
  /** "before" = antes del evento, "during" = durante, "after" = después */
  phase: "before" | "during" | "after";
}

const EMPTY: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0, isOver: false, totalMs: 0, phase: "before" };

/**
 * Cálculo puro de tiempo restante y fase del evento.
 * Exportado para poder testear sin necesidad de React.
 *
 * Fases:
 *   - now < eventStart        → "before"  (cuenta regresiva hacia eventStart)
 *   - eventStart <= now < eventEnd → "during" (cuenta regresiva hacia eventEnd)
 *   - now >= eventEnd          → "after"   (evento finalizado)
 */
export function computeTimeLeft(
  eventStartMs: number,
  eventEndMs: number,
  nowMs: number
): TimeLeft {
  let target: number;
  let phase: "before" | "during" | "after";

  if (nowMs < eventStartMs) {
    target = eventStartMs;
    phase = "before";
  } else if (nowMs < eventEndMs) {
    target = eventEndMs;
    phase = "during";
  } else {
    target = eventEndMs;
    phase = "after";
  }

  const totalMs = Math.max(0, target - nowMs);
  const days = Math.floor(totalMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((totalMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((totalMs % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((totalMs % (1000 * 60)) / 1000);
  const isOver = phase === "after";

  return { days, hours, minutes, seconds, isOver, totalMs, phase };
}

/** Cuenta regresiva en tiempo real hacia el inicio o fin del evento. SSR-safe. */
export function useCountdown(eventStartIso: string, eventEndIso: string): TimeLeft {
  const eventStartMs = React.useMemo(() => new Date(eventStartIso).getTime(), [eventStartIso]);
  const eventEndMs = React.useMemo(() => new Date(eventEndIso).getTime(), [eventEndIso]);
  const [time, setTime] = React.useState<TimeLeft>(EMPTY);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    setTime(computeTimeLeft(eventStartMs, eventEndMs, Date.now()));
    const id = setInterval(
      () => setTime(computeTimeLeft(eventStartMs, eventEndMs, Date.now())),
      1000
    );
    return () => clearInterval(id);
  }, [eventStartMs, eventEndMs]);

  return mounted ? time : EMPTY;
}
