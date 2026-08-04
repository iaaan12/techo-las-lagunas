"use client";

import * as React from "react";
import { constructionConfig } from "@/data/constructionConfig";
import { useLocalStorage } from "./use-local-storage";
import { usePackingChecklist } from "./use-packing-checklist";
import { useVisitedSections } from "./use-visited-sections";
import { NAV_ITEMS } from "@/data/nav-items";

const STORAGE_KEY = "techo-las-lagunas-achievements-v1";
const QUIZ_KEY = "techo-las-lagunas-quiz-best-v1";
const SIMULATOR_KEY = "techo-las-lagunas-simulator-answers-v1";
const COMMITMENT_KEY = "techo-las-lagunas-commitment-v1";

export interface AchievementState {
  unlocked: Record<string, boolean>;
  /** Marcar un logro como desbloqueado manualmente (ej: quiz perfecto) */
  unlock: (id: string) => void;
  /** Todos los logros */
  all: typeof constructionConfig.achievements;
  /** Conteo */
  unlockedCount: number;
  totalCount: number;
  hydrated: boolean;
}

/** Hook central de logros/badges desbloqueables. */
export function useAchievements(): AchievementState {
  const { achievements } = constructionConfig;
  const [unlocked, setUnlocked, hydrated] = useLocalStorage<Record<string, boolean>>(
    STORAGE_KEY,
    {}
  );

  const { progress: checklistProgress, isComplete: checklistComplete } =
    usePackingChecklist();
  const { visited, isComplete: readAll } = useVisitedSections(
    NAV_ITEMS.map((n) => n.id)
  );

  // Leer otros estados desde localStorage directamente (sin re-render overhead)
  const [quizBest, setQuizBest] = useLocalStorage<number>(QUIZ_KEY, 0);
  const [simulatorAnswers, setSimulatorAnswers] = useLocalStorage<Record<string, string>>(
    SIMULATOR_KEY,
    {}
  );
  const [commitment] = useLocalStorage<boolean>(COMMITMENT_KEY, false);

  // Función para marcar un logro manualmente
  const unlock = React.useCallback(
    (id: string) => {
      setUnlocked((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
    },
    [setUnlocked]
  );

  // Evaluación automática de condiciones basadas en otros estados
  React.useEffect(() => {
    if (!hydrated) return;
    const updates: Record<string, boolean> = {};
    achievements.forEach((a) => {
      let shouldUnlock = false;
      switch (a.condition) {
        case "checklist_50":
          shouldUnlock = checklistProgress >= 50;
          break;
        case "checklist_100":
          shouldUnlock = checklistComplete;
          break;
        case "read_all":
          shouldUnlock = readAll;
          break;
        case "visit_roles":
          shouldUnlock = !!visited["que-vas-a-vivir"];
          break;
        case "visit_safety":
          shouldUnlock = !!visited["seguridad"];
          break;
        case "quiz_perfect":
          shouldUnlock = quizBest >= 5;
          break;
        case "simulator_all":
          shouldUnlock =
            Object.keys(simulatorAnswers).length >= 7;
          break;
        case "commitment":
          shouldUnlock = commitment;
          break;
      }
      if (shouldUnlock && !unlocked[a.id]) {
        updates[a.id] = true;
      }
    });
    if (Object.keys(updates).length > 0) {
      setUnlocked((prev) => ({ ...prev, ...updates }));
    }
  }, [
    hydrated,
    checklistProgress,
    checklistComplete,
    readAll,
    visited,
    quizBest,
    simulatorAnswers,
    commitment,
    achievements,
    unlocked,
    setUnlocked,
  ]);

  const unlockedCount = achievements.filter((a) => unlocked[a.id]).length;

  return {
    unlocked,
    unlock,
    all: achievements,
    unlockedCount,
    totalCount: achievements.length,
    hydrated,
  };
}

/** Helpers para que otros componentes reporten logros. */
export function useReportAchievement() {
  const { unlock } = useAchievements();
  const [, setQuizBest] = useLocalStorage<number>(QUIZ_KEY, 0);
  const [, setSimulatorAnswers] = useLocalStorage<Record<string, string>>(
    SIMULATOR_KEY,
    {}
  );

  return React.useMemo(
    () => ({
      reportQuizScore: (score: number) => {
        setQuizBest((prev) => Math.max(prev, score));
      },
      reportSimulatorAnswer: (scenarioId: string, optionId: string) => {
        setSimulatorAnswers((prev) => ({ ...prev, [scenarioId]: optionId }));
      },
      manualUnlock: unlock,
    }),
    [setQuizBest, setSimulatorAnswers, unlock]
  );
}
