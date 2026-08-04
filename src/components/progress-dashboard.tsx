"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, X, Trophy, Backpack, Shield, BookOpen, Heart,
  CheckCircle2, Circle, ArrowRight, TrendingUp, Award, Share2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { constructionConfig } from "@/data/constructionConfig";
import { useAchievements } from "@/hooks/use-achievements";
import { usePackingChecklist } from "@/hooks/use-packing-checklist";
import { useVisitedSections } from "@/hooks/use-visited-sections";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useVibrate } from "@/hooks/use-vibrate";
import { NAV_ITEMS } from "@/data/nav-items";
import { cn } from "@/lib/utils";

export function ProgressDashboard({
  open: openProp,
  onOpenChange,
}: {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
} = {}) {
  const [internalOpen, setInternalOpen] = React.useState(false);
  const open = openProp ?? internalOpen;
  const setOpen = onOpenChange ?? setInternalOpen;
  const vibrate = useVibrate();

  const { unlocked, unlockedCount, totalCount: achievementsTotal, hydrated: achHydrated } =
    useAchievements();
  const { progress: checklistProgress, checkedCount, totalCount: checklistTotal } =
    usePackingChecklist();
  const { visitedCount, totalCount: sectionsTotal, progress: readProgress } =
    useVisitedSections(NAV_ITEMS.map((n) => n.id));
  const [committed] = useLocalStorage<boolean>("techo-las-lagunas-commitment-v1", false);
  const [quizBest] = useLocalStorage<number>("techo-las-lagunas-quiz-best-v1", 0);
  const [preArrival] = useLocalStorage<Record<string, boolean>>(
    "techo-las-lagunas-pre-arrival-v1",
    {}
  );

  const preArrivalCount = constructionConfig.preArrival.filter((t) => preArrival[t.id]).length;
  const preArrivalTotal = constructionConfig.preArrival.length;

  // Progreso general (promedio ponderado)
  const overallProgress = Math.round(
    (checklistProgress +
      readProgress +
      (achievementsTotal > 0 ? (unlockedCount / achievementsTotal) * 100 : 0) +
      (quizBest / constructionConfig.safetyQuiz.length) * 100 +
      (preArrivalTotal > 0 ? (preArrivalCount / preArrivalTotal) * 100 : 0) +
      (committed ? 100 : 0)) / 6
  );

  const stats = [
    {
      icon: Backpack,
      label: "Checklist",
      value: `${checkedCount}/${checklistTotal}`,
      progress: checklistProgress,
      color: "#1B3A8C",
      href: "#checklist",
    },
    {
      icon: BookOpen,
      label: "Lectura",
      value: `${visitedCount}/${sectionsTotal}`,
      progress: readProgress,
      color: "#0EA5E9",
      href: "#inicio",
    },
    {
      icon: Trophy,
      label: "Logros",
      value: `${unlockedCount}/${achievementsTotal}`,
      progress: achievementsTotal > 0 ? Math.round((unlockedCount / achievementsTotal) * 100) : 0,
      color: "#F5B800",
      href: "#logros",
    },
    {
      icon: Shield,
      label: "Quiz seguridad",
      value: `${quizBest}/${constructionConfig.safetyQuiz.length}`,
      progress: Math.round((quizBest / constructionConfig.safetyQuiz.length) * 100),
      color: "#10B981",
      href: "#seguridad",
    },
    {
      icon: CheckCircle2,
      label: "Antes de venir",
      value: `${preArrivalCount}/${preArrivalTotal}`,
      progress: preArrivalTotal > 0 ? Math.round((preArrivalCount / preArrivalTotal) * 100) : 0,
      color: "#7C3AED",
      href: "#antes-de-venir",
    },
    {
      icon: Heart,
      label: "Compromiso",
      value: committed ? "Asumido" : "Pendiente",
      progress: committed ? 100 : 0,
      color: "#DC2626",
      href: "#compromiso",
    },
  ];

  return (
    <>
      {/* Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-end justify-center bg-black/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ y: 50, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 50, opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-lg overflow-y-auto scroll-area-techo rounded-t-3xl border-2 border-primary bg-card shadow-2xl sm:rounded-3xl"
            >
              {/* Header */}
              <div className="sticky top-0 z-10 flex items-center justify-between border-b-2 border-border bg-blueprint p-5 text-white">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-black">
                    <LayoutDashboard className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-xl uppercase leading-none">
                      Tu progreso
                    </h2>
                    <p className="mt-0.5 text-xs text-white/70">
                      Resumen de tu preparación
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Cerrar"
                  className="grid h-8 w-8 place-items-center rounded-lg bg-white/20 hover:bg-white/30"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-5">
                {/* Progreso general */}
                <div className="mb-6 rounded-2xl border-2 border-primary bg-primary/5 p-5">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary">
                      <TrendingUp className="h-4 w-4" />
                      Progreso general
                    </span>
                    <span className="font-display text-3xl tabular-nums text-primary">
                      {achHydrated ? overallProgress : 0}%
                    </span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-muted">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-primary via-primary to-accent"
                      initial={{ width: 0 }}
                      animate={{ width: `${achHydrated ? overallProgress : 0}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {overallProgress === 100
                      ? "¡Te preparaste por completo! Estás listx para Las Lagunas. 🏗️"
                      : "Mientras más completes, más preparadx llegás al fin de semana."}
                  </p>
                </div>

                {/* Stats grid */}
                <div className="grid gap-3 sm:grid-cols-2">
                  {stats.map((stat, i) => (
                    <motion.button
                      key={stat.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => {
                        vibrate(10);
                        setOpen(false);
                        document.querySelector(stat.href)?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="group flex flex-col gap-2 rounded-2xl border-2 border-border bg-background p-4 text-left transition-all hover:border-primary/40 hover:shadow-md"
                    >
                      <div className="flex items-center justify-between">
                        <div
                          className="grid h-9 w-9 place-items-center rounded-lg"
                          style={{ backgroundColor: `${stat.color}1a`, color: stat.color }}
                        >
                          <stat.icon className="h-4 w-4" />
                        </div>
                        <span
                          className="font-display text-lg tabular-nums"
                          style={{ color: stat.color }}
                        >
                          {stat.value}
                        </span>
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-foreground">
                          {stat.label}
                        </p>
                        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${stat.progress}%`,
                              backgroundColor: stat.color,
                            }}
                          />
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>

                {/* Logros desbloqueados */}
                <div className="mt-6">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="flex items-center gap-2 font-display text-sm uppercase text-foreground">
                      <Award className="h-4 w-4 text-primary" />
                      Logros
                    </h3>
                    <span className="text-xs text-muted-foreground">
                      {unlockedCount}/{achievementsTotal}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {constructionConfig.achievements.map((a) => {
                      const isUnlocked = achHydrated && !!unlocked[a.id];
                      return (
                        <div
                          key={a.id}
                          className={cn(
                            "flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
                            isUnlocked
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-border bg-muted/30 text-muted-foreground/60"
                          )}
                          title={a.description}
                        >
                          {isUnlocked ? (
                            <CheckCircle2 className="h-3 w-3" />
                          ) : (
                            <Circle className="h-3 w-3" />
                          )}
                          {a.title}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Secciones visitadas */}
                <div className="mt-6">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="flex items-center gap-2 font-display text-sm uppercase text-foreground">
                      <BookOpen className="h-4 w-4 text-primary" />
                      Secciones visitadas
                    </h3>
                    <span className="text-xs text-muted-foreground">
                      {visitedCount}/{sectionsTotal}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {NAV_ITEMS.map((item) => {
                      // Asumimos visitada si está en el progreso
                      return (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          onClick={() => {
                            vibrate(8);
                            setOpen(false);
                          }}
                          className="rounded-md border border-border bg-background px-2 py-0.5 text-[11px] font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                        >
                          {item.label}
                        </a>
                      );
                    })}
                  </div>
                </div>

                {/* Compartir progreso */}
                <div className="mt-6 flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1 border-green-600/40 text-green-700 dark:text-green-400"
                    onClick={() => {
                      vibrate(15);
                      const text = `🏗️ Mi preparación para la Construcción Colectiva Las Lagunas:\n\n` +
                        `📊 Progreso general: ${overallProgress}%\n\n` +
                        stats.map((s) => `• ${s.label}: ${s.value} (${s.progress}%)`).join("\n") +
                        `\n\n${overallProgress === 100 ? "¡Estoy listx! 🎉" : "¡Me estoy preparando! 💪"}`;
                      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
                    }}
                  >
                    <Share2 className="mr-1.5 h-4 w-4" />
                    Compartir progreso
                  </Button>
                </div>

                {/* CTA */}
                {overallProgress < 100 && (
                  <div className="mt-4 rounded-2xl border-2 border-dashed border-primary/30 bg-primary/5 p-4 text-center">
                    <p className="text-sm text-foreground">
                      <strong className="font-bold">¿Te falta algo?</strong> Revisá las
                      secciones que no visitaste aún.
                    </p>
                    <Button
                      className="mt-3 bg-primary"
                      onClick={() => {
                        vibrate(12);
                        setOpen(false);
                        document.getElementById("inicio")?.scrollIntoView({ behavior: "smooth" });
                      }}
                    >
                      Seguir preparándome <ArrowRight className="ml-1.5 h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
