"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Cursor personalizado de escritorio con indicador contextual.
 * Solo se activa en dispositivos con mouse (no touch).
 * Respeta prefers-reduced-motion.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = React.useState(false);
  const [hovering, setHovering] = React.useState(false);
  const [hidden, setHidden] = React.useState(true);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  React.useEffect(() => {
    // Solo en desktop con mouse fino
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.innerWidth < 1024) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setHidden(false);
      // Detectar si está sobre un elemento interactivo
      const target = e.target as HTMLElement;
      const interactive = target.closest(
        'a, button, [role="button"], input, textarea, select, label, [data-cursor="hover"]'
      );
      setHovering(!!interactive);
    };
    const onLeave = () => setHidden(true);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.body.classList.remove("custom-cursor-active");
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden lg:block"
      style={{ x, y }}
    >
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2"
        animate={{
          width: hovering ? 36 : 14,
          height: hovering ? 36 : 14,
          opacity: hidden ? 0 : 1,
          backgroundColor: hovering ? "rgba(245, 184, 0, 0.2)" : "rgba(245, 184, 0, 0.9)",
          borderColor: hovering ? "rgba(245, 184, 0, 1)" : "rgba(245, 184, 0, 0)",
        }}
        transition={{ type: "spring", damping: 20, stiffness: 300 }}
        style={{
          borderRadius: "50%",
          border: "2px solid",
        }}
      />
    </motion.div>
  );
}
