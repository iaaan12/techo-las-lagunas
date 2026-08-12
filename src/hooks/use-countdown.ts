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

/** Duración del evento: 3 días (viernes 19:00 a domingo 19:00) */
const EVENT_DURATION_MS = 3 * 24 * 60 * 60 * 1000;

function calc(target: number): TimeLeft {
  const now = Date.now();
  const totalMs = Math.max(0, target - now);
  const days = Math.floor(totalMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((totalMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((totalMs % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((totalMs % (1000 * 60)) / 1000);
  const isOver = totalMs <= 0;

  // Determinar fase: antes, durante o después
  let phase: "before" | "during" | "after" = "before";
  if (isOver) {
    const eventEnd = target + EVENT_DURATION_MS;
    if (now < eventEnd) {
      phase = "during";
    } else {
      phase = "after";
    }
  }

  return { days, hours, minutes, seconds, isOver, totalMs, phase };
}

/** Cuenta regresiva en tiempo real hacia una fecha ISO. SSR-safe. */
export function useCountdown(targetIso: string): TimeLeft {
  const target = React.useMemo(() => new Date(targetIso).getTime(), [targetIso]);
  const [time, setTime] = React.useState<TimeLeft>(EMPTY);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    setTime(calc(target));
    const id = setInterval(() => setTime(calc(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  return mounted ? time : EMPTY;
}
