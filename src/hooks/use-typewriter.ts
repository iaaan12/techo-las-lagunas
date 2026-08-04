"use client";

import * as React from "react";

/** Efecto máquina de escribir que escribe `text` carácter por carácter. */
export function useTypewriter(text: string, speed = 40, startDelay = 800) {
  const [displayed, setDisplayed] = React.useState("");
  const [done, setDone] = React.useState(false);
  const [started, setStarted] = React.useState(false);

  React.useEffect(() => {
    // Respect reduced motion: mostrar todo de una
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayed(text);
      setDone(true);
      setStarted(true);
      return;
    }

    setStarted(false);
    setDone(false);
    setDisplayed("");

    const startTimer = setTimeout(() => {
      setStarted(true);
      let i = 0;
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayed(text.slice(0, i + 1));
          i++;
        } else {
          clearInterval(interval);
          setDone(true);
        }
      }, speed);
      // Cleanup del interval si el componente se desmonta
      return () => clearInterval(interval);
    }, startDelay);

    return () => clearTimeout(startTimer);
  }, [text, speed, startDelay]);

  return { displayed, done, started };
}
