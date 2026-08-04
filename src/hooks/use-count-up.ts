"use client";

import * as React from "react";
import { useInView, useMotionValue, useSpring, animate } from "framer-motion";

/** Anima un número de `from` a `value` cuando entra en viewport. */
export function useCountUp(value: number, duration = 1.2) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = React.useState(0);

  React.useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.floor(v)),
    });
    return () => controls.stop();
  }, [inView, value, duration]);

  return { ref, display };
}
