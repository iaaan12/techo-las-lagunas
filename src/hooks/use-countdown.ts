"use client";

import * as React from "react";

export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isOver: boolean;
  totalMs: number;
}

function calc(target: number): TimeLeft {
  const now = Date.now();
  const totalMs = Math.max(0, target - now);
  const days = Math.floor(totalMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((totalMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((totalMs % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((totalMs % (1000 * 60)) / 1000);
  return { days, hours, minutes, seconds, isOver: totalMs <= 0, totalMs };
}

/** Cuenta regresiva en tiempo real hacia una fecha ISO. */
export function useCountdown(targetIso: string): TimeLeft {
  const target = React.useMemo(() => new Date(targetIso).getTime(), [targetIso]);
  const [time, setTime] = React.useState<TimeLeft>(() => calc(target));

  React.useEffect(() => {
    setTime(calc(target));
    const id = setInterval(() => setTime(calc(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  return time;
}
