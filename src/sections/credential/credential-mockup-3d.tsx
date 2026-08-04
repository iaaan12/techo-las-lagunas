"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { CredentialData, CredentialSide } from "./types";
import { CredentialFront } from "./credential-front";
import { CredentialBack } from "./credential-back";
import { VARIANT_STYLES } from "./variants";

interface Props {
  data: CredentialData;
  side: CredentialSide;
  onSideChange: (side: CredentialSide) => void;
  introComplete: boolean;
}

export function CredentialMockup3D({ data, side, onSideChange, introComplete }: Props) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const s = VARIANT_STYLES[data.variant];

  // Tilt reactivo al mouse
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [12, -12]), { damping: 25, stiffness: 300 });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [-12, 12]), { damping: 25, stiffness: 300 });

  // Oscilación natural
  const [swinging, setSwinging] = React.useState(true);

  const onMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const onMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center justify-center py-8"
      style={{ perspective: "1200px" }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      {/* Lanyard (cinta textil) */}
      <motion.div
        className="relative z-20"
        initial={{ y: -60, opacity: 0 }}
        animate={introComplete ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg width="90" height="70" viewBox="0 0 90 70" fill="none" className="drop-shadow-lg">
          {/* Cinta textil */}
          <path d="M20 0 Q15 25 28 45 L62 45 Q75 25 70 0" fill={s.headerBg} opacity="0.9" />
          <path d="M20 0 Q15 25 28 45 L62 45 Q75 25 70 0" stroke={s.border} strokeWidth="1" opacity="0.3" />
          {/* Textura de cinta */}
          <path d="M22 5 Q17 28 29 45" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" fill="none" />
          <path d="M25 5 Q20 28 31 45" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" fill="none" />
          <path d="M68 5 Q73 28 61 45" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5" fill="none" />
          {/* Gancho metálico */}
          <rect x="38" y="42" width="14" height="8" rx="2" fill="url(#metalGrad)" />
          <path d="M36 48 Q36 56 45 56 Q54 56 54 48" stroke="url(#metalGrad)" strokeWidth="3" fill="none" />
          {/* Argolla */}
          <ellipse cx="45" cy="56" rx="5" ry="2" fill="none" stroke="url(#metalGrad)" strokeWidth="2" />
          <defs>
            <linearGradient id="metalGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="50%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Tarjeta flotante con oscilación + tilt */}
      <motion.div
        className="relative z-10"
        style={{
          rotateY,
          rotateX,
          transformStyle: "preserve-3d",
        }}
        initial={{ y: 80, opacity: 0, rotateY: 180, scale: 0.8 }}
        animate={introComplete ? {
          y: 0,
          opacity: 1,
          rotateY: 0,
          scale: 1,
        } : {}}
        transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Oscilación natural superpuesta */}
        <motion.div
          animate={swinging && introComplete ? {
            rotate: [-1.5, 1.5, -1.5],
          } : {}}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "top center" }}
          onAnimationStart={() => setSwinging(true)}
        >
          {/* Glow detrás */}
          <div
            className="absolute inset-0 -z-10 rounded-2xl blur-3xl"
            style={{ backgroundColor: s.accent + "30", transform: "scale(1.2)" }}
          />

          {/* Inner container with flip */}
          <motion.div
            className="relative cursor-pointer"
            style={{ transformStyle: "preserve-3d" }}
            animate={{ rotateY: side === "front" ? 0 : 180 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => onSideChange(side === "front" ? "back" : "front")}
          >
            {/* Frente */}
            <div
              className="relative rounded-2xl shadow-2xl"
              style={{
                backfaceVisibility: "hidden",
                transformStyle: "preserve-3d",
              }}
            >
              <CredentialFront data={data} />
              {/* Reflejo especular */}
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 30%, transparent 70%, rgba(255,255,255,0.08) 100%)",
                }}
              />
              {/* Borde brillante */}
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/20" />
            </div>

            {/* Dorso */}
            <div
              className="absolute inset-0 rounded-2xl shadow-2xl"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                transformStyle: "preserve-3d",
              }}
            >
              <CredentialBack data={data} />
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 30%, transparent 70%, rgba(255,255,255,0.08) 100%)",
                }}
              />
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/20" />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Indicador de flip */}
      <motion.button
        onClick={() => onSideChange(side === "front" ? "back" : "front")}
        className="mt-6 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/70 backdrop-blur-sm transition-colors hover:bg-white/10 hover:text-white"
        initial={{ opacity: 0 }}
        animate={introComplete ? { opacity: 1 } : {}}
        transition={{ delay: 1.2 }}
      >
        {side === "front" ? "Ver dorso →" : "← Ver frente"}
      </motion.button>
    </div>
  );
}
