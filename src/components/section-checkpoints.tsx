"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Circle, Trophy, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useVisitedSections } from "@/hooks/use-visited-sections";
import { NAV_ITEMS } from "@/data/nav-items";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useVibrate } from "@/hooks/use-vibrate";
import { ProgressDashboard } from "@/components/progress-dashboard";

const SECTION_IDS = NAV_ITEMS.map((n) => n.id);
const CELEBRATION_KEY = "techo-las-lagunas-read-celebrated-v1";

export function SectionCheckpoints() {
  const { visitedCount, totalCount, progress, isComplete, hydrated } =
    useVisitedSections(SECTION_IDS);
  const [celebrated, setCelebrated] = useLocalStorage<boolean>(CELEBRATION_KEY, false);
  const [showCelebration, setShowCelebration] = React.useState(false);
  const [dashboardOpen, setDashboardOpen] = React.useState(false);
  const vibrate = useVibrate();

  // Mostrar celebración cuando se completa por primera vez
  React.useEffect(() => {
    if (hydrated && isComplete && !celebrated) {
      vibrate([20, 50, 20, 50, 30]);
      setShowCelebration(true);
      setCelebrated(true);
    }
  }, [hydrated, isComplete, celebrated, setCelebrated, vibrate]);

  if (!hydrated) return null;

  return (
    <div className="fixed bottom-4 left-4 z-40 hidden sm:block">
      {/* Mini progress circle — abre dashboard */}
      <div className="relative">
        <button
          onClick={() => {
            vibrate(15);
            setDashboardOpen(true);
          }}
          aria-label={`Progreso de lectura: ${visitedCount} de ${totalCount} secciones (${progress}%). Clic para ver dashboard.`}
          className="group relative grid h-14 w-14 place-items-center rounded-full border-2 border-primary bg-card shadow-lg transition-transform hover:scale-105"
        >
        <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 56 56">
          <circle
            cx="28"
            cy="28"
            r="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            className="text-muted"
          />
          <circle
            cx="28"
            cy="28"
            r="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            className="text-primary transition-all duration-500"
            strokeDasharray={`${2 * Math.PI * 24}`}
            strokeDashoffset={`${2 * Math.PI * 24 * (1 - progress / 100)}`}
          />
        </svg>
        <span className="relative font-display text-sm tabular-nums text-primary">
          {progress}%
        </span>
        {/* Tooltip */}
        <div className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-foreground px-2 py-1 text-xs text-background opacity-0 transition-opacity group-hover:opacity-100">
          {visitedCount}/{totalCount} secciones leídas · Clic para ver dashboard
        </div>
        </button>
      </div>

      {/* Celebración al completar lectura */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-md rounded-2xl border-2 border-accent bg-card p-5 shadow-2xl sm:left-1/2 sm:right-auto sm:-translate-x-1/2"
          >
            <button
              onClick={() => setShowCelebration(false)}
              aria-label="Cerrar"
              className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-muted text-muted-foreground hover:bg-muted/70"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent text-black">
                <Trophy className="h-6 w-6" />
              </div>
              <div className="flex-1 pr-6">
                <div className="mb-1 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-accent-foreground" style={{ color: "#B45309" }} />
                  <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    ¡Recorriste toda la guía!
                  </span>
                </div>
                <h3 className="font-display text-xl uppercase leading-tight">
                  Te preparaste para Las Lagunas
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Leyeron todes las secciones. Si todavía no lo hiciste, completá el
                  compromiso final para generar tu tarjeta.
                </p>
                <Button
                  size="sm"
                  className="mt-3 bg-primary"
                  onClick={() => {
                    vibrate(15);
                    setShowCelebration(false);
                    document
                      .getElementById("compromiso")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Ir al compromiso
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dashboard modal */}
      <ProgressDashboard open={dashboardOpen} onOpenChange={setDashboardOpen} />
    </div>
  );
}

/** Lista visual de checkpoints para el menú móvil. */
export function CheckpointList() {
  const { visited, hydrated } = useVisitedSections(SECTION_IDS);
  if (!hydrated) return null;
  return (
    <div className="mt-4 border-t border-border pt-4">
      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
        Tu progreso de lectura
      </p>
      <ul className="space-y-1">
        {NAV_ITEMS.map((item) => {
          const isVisited = !!visited[item.id];
          return (
            <li key={item.id} className="flex items-center gap-2 text-sm">
              {isVisited ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-green-600" />
              ) : (
                <Circle className="h-4 w-4 shrink-0 text-muted-foreground/40" />
              )}
              <span className={isVisited ? "text-foreground" : "text-muted-foreground"}>
                {item.label}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
