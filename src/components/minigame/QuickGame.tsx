"use client";

/**
 * QuickGame — Wrapper del modo "Partida rápida".
 *
 * Flujo: creación (simplificada) → eventos (5-8 quick events) → resumen.
 * Dashboard compacto: solo energía + top 3 stats.
 *
 * Si `resume` es true y existe una sesión guardada en modo quick,
 * arranca directamente en la fase correspondiente (playing o summary).
 */

import * as React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

import { useMinigameStore } from "@/store/minigameStore";
import type { CareerTrack, FinalSummary as FinalSummaryData, Pronouns } from "@/types/minigame";
import { CharacterCreation } from "./CharacterCreation";
import { GameDashboard } from "./GameDashboard";
import { FinalSummary } from "./FinalSummary";

type Phase = "creation" | "playing" | "summary";

export interface QuickGameProps {
  /** Callback para volver a la guía (link a /). */
  onBackToGuide: () => void;
  /** Si true, intenta reanudar una sesión guardada en modo quick. */
  resume?: boolean;
  /** Clase extra. */
  className?: string;
}

export function QuickGame({
  onBackToGuide,
  resume = false,
  className,
}: QuickGameProps) {
  const prefersReducedMotion = useReducedMotion();
  const startSession = useMinigameStore((s) => s.startSession);
  const endSession = useMinigameStore((s) => s.endSession);
  const resetSession = useMinigameStore((s) => s.resetSession);
  const nextEvent = useMinigameStore((s) => s.nextEvent);
  const session = useMinigameStore((s) => s.session);

  const [phase, setPhase] = React.useState<Phase>("creation");
  const [summary, setSummary] = React.useState<FinalSummaryData | null>(null);

  /* ---------- Resume logic (only when resume=true) ---------- */
  React.useEffect(() => {
    if (!resume) return;
    if (!session || session.mode !== "quick") return;
    if (session.currentEventId) {
      setPhase("playing");
    } else if (session.player.history.length > 0) {
      // Between events: try to advance, else go to summary.
      nextEvent();
      const newState = useMinigameStore.getState();
      if (newState.session?.currentEventId) {
        setPhase("playing");
      } else {
        const result = endSession();
        if (result) {
          setSummary(result);
          setPhase("summary");
        }
      }
    }
  }, [resume, session, nextEvent, endSession]);

  /* ---------- Handlers ---------- */
  const handleStart = React.useCallback(
    (params: {
      name: string;
      pronouns: Pronouns;
      startingArea: CareerTrack;
    }) => {
      startSession({ ...params, mode: "quick" });
      setPhase("playing");
    },
    [startSession],
  );

  const handleGameComplete = React.useCallback(() => {
    const result = endSession();
    if (result) {
      setSummary(result);
      setPhase("summary");
    } else {
      setPhase("summary");
    }
  }, [endSession]);

  const handleReset = React.useCallback(() => {
    resetSession();
    setSummary(null);
    setPhase("creation");
  }, [resetSession]);

  /* ---------- Render ---------- */
  return (
    <div className={className}>
      <AnimatePresence mode="wait">
        {phase === "creation" && (
          <motion.div
            key="creation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <CharacterCreation mode="quick" onStart={handleStart} />
          </motion.div>
        )}

        {phase === "playing" && session && (
          <motion.div
            key="playing"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <GameDashboard compact onGameComplete={handleGameComplete} />
          </motion.div>
        )}

        {phase === "summary" && session && summary && (
          <motion.div
            key="summary"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <FinalSummary
              summary={summary}
              session={session}
              onReset={handleReset}
              onBackToGuide={onBackToGuide}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
