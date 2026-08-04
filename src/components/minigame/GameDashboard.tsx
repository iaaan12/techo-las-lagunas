"use client";

/**
 * GameDashboard — Pantalla principal del juego.
 *
 * - Top bar: nombre, rol actual, capítulo, barra de energía prominente.
 * - Grid de stat bars (8 stats, animadas, compactas en mobile).
 * - Card del evento actual (EventCard) o del resultado (OutcomeCard).
 * - Área de notificaciones (aria-live).
 * - Indicador de progreso (evento X de Y).
 */

import * as React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Battery,
  Info,
  CheckCircle2,
  AlertTriangle,
  Award,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { useMinigameStore } from "@/store/minigameStore";
import type {
  EventOption,
  GameEffects,
  GameNotification,
  NotificationType,
  PlayerStatKey,
} from "@/types/minigame";
import { QUICK_EVENTS } from "@/data/minigame/quickEvents";
import { CAREER_EVENTS } from "@/data/minigame/careerEvents";
import { ROLE_BY_ID } from "@/data/minigame/roles";
import {
  advanceChapter,
  getAvailableEvents,
} from "@/lib/minigame/engine";
import { EventCard } from "./EventCard";
import { OutcomeCard } from "./OutcomeCard";
import { StatBar } from "./StatBar";
import { CHAPTER_LABELS, STAT_LABELS, STAT_ORDER } from "./constants";

const ALL_EVENTS = [...QUICK_EVENTS, ...CAREER_EVENTS];

/** Quick mode: 8 eventos aleatorios de los 25 disponibles. Career: los 30. */
const TOTAL_EVENTS_BY_MODE: Record<"quick" | "career", number> = {
  quick: 8,
  career: CAREER_EVENTS.length,
};

const NOTIFICATION_ICONS: Record<NotificationType, React.ComponentType<{ className?: string }>> = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  achievement: Award,
};

const NOTIFICATION_STYLES: Record<NotificationType, string> = {
  info: "bg-primary/10 text-primary border-primary/30",
  success: "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-200 dark:border-emerald-800",
  warning: "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/40 dark:text-amber-200 dark:border-amber-800",
  achievement: "bg-accent text-accent-foreground border-accent/50",
};

export interface GameDashboardProps {
  /** Callback cuando termina el juego (no hay más eventos). */
  onGameComplete: () => void;
  /** Variante compacta (modo quick: solo energía + top 3 stats). */
  compact?: boolean;
  /** Clase extra. */
  className?: string;
}

export function GameDashboard({
  onGameComplete,
  compact = false,
  className,
}: GameDashboardProps) {
  const prefersReducedMotion = useReducedMotion();
  const session = useMinigameStore((s) => s.session);
  const currentOutcome = useMinigameStore((s) => s.currentOutcome);
  const notifications = useMinigameStore((s) => s.notifications);
  const makeChoice = useMinigameStore((s) => s.makeChoice);
  const nextEvent = useMinigameStore((s) => s.nextEvent);
  const clearNotifications = useMinigameStore((s) => s.clearNotifications);
  const currentEvent = useMinigameStore((s) =>
    s.session?.currentEventId
      ? ALL_EVENTS.find((e) => e.id === s.session?.currentEventId) ?? null
      : null,
  );

  const [lastEffects, setLastEffects] = React.useState<GameEffects | null>(null);
  const [advancing, setAdvancing] = React.useState(false);

  /* ---------- Auto-dismiss notifications ---------- */
  React.useEffect(() => {
    if (notifications.length === 0) return;
    const timer = window.setTimeout(() => {
      clearNotifications();
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [notifications, clearNotifications]);

  /* ---------- Clear lastEffects when outcome clears ---------- */
  React.useEffect(() => {
    if (!currentOutcome) {
      setLastEffects(null);
      setAdvancing(false);
    }
  }, [currentOutcome]);

  /* ---------- Derived state ---------- */
  const currentEventId = session?.currentEventId ?? null;

  const isFinalOutcome = React.useMemo(() => {
    if (!session || !currentOutcome) return false;
    // Quick mode: 8 eventos y termina
    if (session.mode === "quick") {
      return session.player.history.length >= TOTAL_EVENTS_BY_MODE.quick;
    }
    // Career mode: check available events + chapter advancement
    const available = getAvailableEvents(session, ALL_EVENTS);
    if (available.length > 0) return false;
    if (session.player.chapter < 4) {
      const advanced = advanceChapter(session);
      const advancedAvailable = getAvailableEvents(advanced, ALL_EVENTS);
      if (advancedAvailable.length > 0) return false;
    }
    return true;
  }, [session, currentOutcome]);

  /* ---------- Handlers ---------- */
  const handleChoose = React.useCallback(
    (option: EventOption) => {
      if (!currentEventId) return;
      setLastEffects(option.effects);
      makeChoice(currentEventId, option.id);
    },
    [currentEventId, makeChoice],
  );

  const handleContinue = React.useCallback(() => {
    // Si es el outcome final, ir directo a resultados
    if (isFinalOutcome) {
      onGameComplete();
      return;
    }
    setAdvancing(true);
    nextEvent();
    // Zustand set() is synchronous, so we can read state right after.
    const newState = useMinigameStore.getState();
    if (newState.session && !newState.session.currentEventId) {
      // No more events: game complete.
      onGameComplete();
    }
  }, [nextEvent, onGameComplete, isFinalOutcome]);

  const currentRole = React.useMemo(() => {
    if (!session) return null;
    const roles = session.player.currentRoles
      .map((id) => ROLE_BY_ID[id])
      .filter((r): r is NonNullable<typeof r> => Boolean(r))
      .sort((a, b) => b.order - a.order);
    return roles[0] ?? null;
  }, [session]);

  const totalEvents = session
    ? TOTAL_EVENTS_BY_MODE[session.mode]
    : 0;
  const seenCount = session?.player.history.length ?? 0;
  const progressPct = totalEvents > 0 ? Math.min(100, (seenCount / totalEvents) * 100) : 0;

  // Top stats for compact mode.
  const topStats: PlayerStatKey[] = React.useMemo(() => {
    if (!session) return [];
    const entries = [...STAT_ORDER].sort(
      (a, b) => session.player.stats[b] - session.player.stats[a],
    );
    // Excluir energía (ya se muestra prominente) y agarrar top 3.
    return entries.filter((k) => k !== "energia").slice(0, 3);
  }, [session]);

  const statsToShow = compact ? topStats : STAT_ORDER;

  if (!session) {
    return null;
  }

  const energy = session.player.stats.energia;
  const chapterLabel = CHAPTER_LABELS[session.player.chapter];

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {/* ===== Top bar ===== */}
      <header className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3 shadow-sm sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 flex-col gap-0.5">
            <h2 className="font-display text-lg leading-tight text-foreground sm:text-xl">
              {session.player.name}
            </h2>
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
              {currentRole && (
                <span className="rounded-full bg-primary/10 px-2 py-0.5 font-medium text-primary">
                  {currentRole.name}
                </span>
              )}
              <span aria-hidden="true">·</span>
              <span>{chapterLabel}</span>
            </div>
          </div>
          <div
            className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-2.5 py-1.5"
            aria-label={`Energía: ${energy} de 100`}
          >
            <Battery
              className={cn(
                "size-4 shrink-0",
                energy < 30
                  ? "text-rose-500"
                  : energy <= 60
                    ? "text-amber-500"
                    : "text-emerald-500",
              )}
              aria-hidden="true"
            />
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                Energía
              </span>
              <div className="flex items-center gap-1.5">
                <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted sm:w-24">
                  <motion.div
                    className={cn(
                      "h-full rounded-full",
                      energy < 30
                        ? "bg-rose-500"
                        : energy <= 60
                          ? "bg-amber-500"
                          : "bg-emerald-500",
                    )}
                    initial={
                      prefersReducedMotion ? { width: `${energy}%` } : { width: 0 }
                    }
                    animate={{ width: `${energy}%` }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 120, damping: 20 }
                    }
                  />
                </div>
                <span className="font-mono text-xs font-bold tabular-nums text-foreground">
                  {energy}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between text-[11px] text-muted-foreground">
            <span>
              Evento {Math.min(seenCount + (currentEvent ? 1 : 0), totalEvents)} de {totalEvents}
            </span>
            <span className="font-mono tabular-nums">{Math.round(progressPct)}%</span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-muted">
            <motion.div
              className="h-full rounded-full bg-primary"
              initial={prefersReducedMotion ? { width: `${progressPct}%` } : { width: 0 }}
              animate={{ width: `${progressPct}%` }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 120, damping: 20 }
              }
            />
          </div>
        </div>
      </header>

      {/* ===== Stats grid ===== */}
      <section
        className="grid grid-cols-2 gap-x-4 gap-y-2.5 rounded-xl border border-border bg-card p-3 shadow-sm sm:grid-cols-4 sm:p-4"
        aria-label="Tus estadísticas"
      >
        {statsToShow.map((key) => (
          <StatBar
            key={key}
            stat={key}
            value={session.player.stats[key]}
            compact={compact}
          />
        ))}
      </section>

      {/* ===== Notifications ===== */}
      <section
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none flex flex-col gap-2"
      >
        <AnimatePresence>
          {notifications.map((n: GameNotification) => {
            const Icon = NOTIFICATION_ICONS[n.type];
            return (
              <motion.div
                key={n.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: -8, scale: 0.95 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -8, scale: 0.95 }
                }
                transition={{ duration: 0.2 }}
                className={cn(
                  "pointer-events-auto flex items-center gap-2 rounded-lg border px-3 py-2 text-sm shadow-sm",
                  NOTIFICATION_STYLES[n.type],
                )}
                role="status"
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                <span className="flex-1 leading-snug">{n.text}</span>
                <button
                  type="button"
                  onClick={() => clearNotifications()}
                  className="shrink-0 rounded p-0.5 opacity-70 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label="Cerrar notificación"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </section>

      {/* ===== Main content: event or outcome ===== */}
      <div className="flex flex-col gap-3">
        <AnimatePresence mode="wait">
          {currentEvent && !currentOutcome && (
            <motion.div
              key={`event-${currentEvent.id}`}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <EventCard
                event={currentEvent}
                session={session}
                onChoose={handleChoose}
                resolved={false}
              />
            </motion.div>
          )}
          {currentOutcome && (
            <motion.div
              key="outcome"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <OutcomeCard
                outcome={currentOutcome}
                effects={lastEffects}
                advancing={advancing}
                isFinal={isFinalOutcome}
                onContinue={handleContinue}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
