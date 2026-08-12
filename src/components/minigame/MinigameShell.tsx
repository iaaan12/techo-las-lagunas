"use client";

/**
 * MinigameShell — Shell principal del minijuego "Construí tu historia".
 *
 * - Header con link "Volver a la guía" y título.
 * - Disclaimer discreto sobre la naturaleza ficticia de la experiencia.
 * - Selector de modo: "Partida rápida" vs "Trayectoria completa".
 * - Botones "Continuar" / "Borrar partida" si hay sesión guardada.
 * - Renderiza QuickGame o FullCareer según el modo elegido.
 * - Indicador non-invasive de auto-save ("Partida guardada").
 */

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  Zap,
  Route,
  Save,
  Trash2,
  Play,
  Info,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useMinigameStore } from "@/store/minigameStore";
import { QuickGame } from "./QuickGame";
import { FullCareer } from "./FullCareer";

type View = "selection" | "quick" | "career";

export interface MinigameShellProps {
  /** Clase extra. */
  className?: string;
}

export function MinigameShell({ className }: MinigameShellProps) {
  const prefersReducedMotion = useReducedMotion();
  const session = useMinigameStore((s) => s.session);
  const resetSession = useMinigameStore((s) => s.resetSession);
  const nextEvent = useMinigameStore((s) => s.nextEvent);

  const [view, setView] = React.useState<View>("selection");
  const [resume, setResume] = React.useState(false);
  const [hasMounted, setHasMounted] = React.useState(false);
  const [showSavedToast, setShowSavedToast] = React.useState(false);
  const lastSavedAt = React.useRef<number | null>(null);

  /* ---------- Mounted flag (SSR safety) ---------- */
  React.useEffect(() => {
    setHasMounted(true);
  }, []);

  /* ---------- Auto-save toast ---------- */
  const savedAt = session?.savedAt ?? null;
  React.useEffect(() => {
    if (!hasMounted) return;
    if (savedAt === null) return;
    if (lastSavedAt.current === null) {
      // First load: don't show toast.
      lastSavedAt.current = savedAt;
      return;
    }
    if (savedAt !== lastSavedAt.current) {
      lastSavedAt.current = savedAt;
      setShowSavedToast(true);
      const t = window.setTimeout(() => setShowSavedToast(false), 1800);
      return () => window.clearTimeout(t);
    }
  }, [savedAt, hasMounted]);

  /* ---------- Handlers ---------- */
  const handleSelectMode = React.useCallback((mode: "quick" | "career") => {
    setResume(false);
    setView(mode);
  }, []);

  const handleContinue = React.useCallback(() => {
    if (!session) return;
    // If no current event, try to advance to the next one.
    if (!session.currentEventId) {
      nextEvent();
    }
    setResume(true);
    setView(session.mode);
  }, [session, nextEvent]);

  const handleReset = React.useCallback(() => {
    resetSession();
    lastSavedAt.current = null;
    setView("selection");
  }, [resetSession]);

  const handleBackToSelector = React.useCallback(() => {
    setView("selection");
    setResume(false);
  }, []);

  const hasSavedSession = hasMounted && session !== null;
  const savedModeLabel = session?.mode === "quick" ? "Partida rápida" : "Trayectoria";

  return (
    <div
      className={cn(
        "relative mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 py-6 sm:px-6 sm:py-8",
        className,
      )}
    >
      {/* ===== Header ===== */}
      <header className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label="Volver a la guía"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Volver a la guía
          </Link>
          {hasSavedSession && view === "selection" && (
            <span className="rounded-full border border-border bg-card px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
              Hay partida guardada
            </span>
          )}
        </div>
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-3xl leading-none text-foreground sm:text-4xl">
            Construí tu historia
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Una experiencia interactiva para imaginar tu recorrido como
            voluntarix en la Construcción Colectiva Las Lagunas.
          </p>
        </div>
      </header>

      {/* ===== Disclaimer ===== */}
      <aside
        className="flex items-start gap-2 rounded-lg border border-border bg-card p-3"
        role="note"
        aria-label="Aclaración sobre la experiencia"
      >
        <Info
          className="mt-0.5 size-4 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
        <p className="text-xs leading-relaxed text-muted-foreground">
          Este es un juego narrativo. Los números, situaciones y resultados son ficticios y no reemplazan instrucciones de seguridad ni decisiones operativas. Durante la CC, siempre seguí las indicaciones de tu JC, Monitorxs, JE y JT.
        </p>
      </aside>

      {/* ===== Main content ===== */}
      <main className="flex flex-col">
        <AnimatePresence mode="wait">
          {view === "selection" && (
            <motion.section
              key="selection"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-4"
              aria-label="Selección de modo"
            >
              {/* Mode cards */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <ModeCard
                  icon={<Zap className="size-5" aria-hidden="true" />}
                  title="Partida rápida"
                  description="5-8 eventos sueltos, 3-5 minutos. Ideal para probar."
                  cta="Jugar"
                  onClick={() => handleSelectMode("quick")}
                />
                <ModeCard
                  icon={<Route className="size-5" aria-hidden="true" />}
                  title="Trayectoria completa"
                  description="20 eventos en 4 capítulos. Tu carrera completa de voluntarix."
                  cta="Empezar"
                  onClick={() => handleSelectMode("career")}
                />
              </div>

              {/* Saved session actions */}
              {hasSavedSession && (
                <div className="flex flex-col gap-2 rounded-xl border border-dashed border-primary/30 bg-primary/5 p-3">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold text-foreground">
                      Tenés una partida guardada
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Modo: {savedModeLabel}. Podés continuar donde la dejaste
                      o empezar de cero.
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      type="button"
                      onClick={handleContinue}
                      className="h-11"
                    >
                      <Play className="size-4" aria-hidden="true" />
                      Continuar
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleReset}
                      className="h-11"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                      Borrar
                    </Button>
                  </div>
                </div>
              )}
            </motion.section>
          )}

          {view === "quick" && (
            <motion.div
              key="quick"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <QuickGame
                resume={resume}
                onBackToGuide={handleBackToSelector}
              />
            </motion.div>
          )}

          {view === "career" && (
            <motion.div
              key="career"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <FullCareer
                resume={resume}
                onBackToGuide={handleBackToSelector}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* ===== Auto-save toast (non-invasive) ===== */}
      <AnimatePresence>
        {showSavedToast && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none fixed bottom-4 left-1/2 z-50 -translate-x-1/2 sm:left-auto sm:right-4 sm:translate-x-0"
            aria-live="polite"
            role="status"
          >
            <div className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-md">
              <Save
                className="size-3.5 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              Partida guardada
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================
 * SUB-COMPONENT: ModeCard
 * ============================================================ */

interface ModeCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  cta: string;
  onClick: () => void;
}

function ModeCard({ icon, title, description, cta, onClick }: ModeCardProps) {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.01 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
      className={cn(
        "group flex min-h-[120px] flex-col items-start gap-2 rounded-xl border border-border bg-card p-4 text-left shadow-sm transition-colors",
        "hover:border-primary hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      )}
    >
      <div className="flex size-10 items-center justify-center rounded-md border border-border bg-muted text-primary group-hover:border-primary/50 group-hover:bg-primary/10">
        {icon}
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="font-display text-lg leading-tight text-foreground">
          {title}
        </span>
        <span className="text-xs leading-snug text-muted-foreground">
          {description}
        </span>
      </div>
      <span className="mt-auto inline-flex items-center gap-1 text-xs font-semibold text-primary">
        {cta}
        <ArrowLeft className="size-3 rotate-180" aria-hidden="true" />
      </span>
    </motion.button>
  );
}
