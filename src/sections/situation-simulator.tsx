"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check, X, Lightbulb, ArrowRight, RotateCcw, Sparkles, Clapperboard,
} from "lucide-react";
import { SectionShell, SectionHeader, Reveal } from "@/components/section-block";
import { DynamicIcon } from "@/components/dynamic-icon";
import { Button } from "@/components/ui/button";
import { constructionConfig } from "@/data/constructionConfig";
import { useVibrate } from "@/hooks/use-vibrate";
import { useReportAchievement } from "@/hooks/use-achievements";
import { cn } from "@/lib/utils";

export function SituationSimulator() {
  const { scenarios } = constructionConfig;
  const vibrate = useVibrate();
  const { reportSimulatorAnswer } = useReportAchievement();
  const [activeId, setActiveId] = React.useState<string | null>(null);
  const [answers, setAnswers] = React.useState<Record<string, string>>({});

  const active = scenarios.find((s) => s.id === activeId);
  const answeredCount = Object.keys(answers).length;
  const correctCount = scenarios.filter((s) => {
    const a = answers[s.id];
    return a && s.options.find((o) => o.id === a)?.correct;
  }).length;

  return (
    <SectionShell id="simulador" className="bg-background">
      <SectionHeader
        id="simulador-title"
        sectionId="simulador"
        kicker="Probá cómo reaccionarías"
        title={<>Mini simulador de situaciones</>}
        subtitle="Situaciones reales que pueden pasarte. Elegí cómo actuarías y mirá la respuesta correcta y a quién acudir."
      />

      {/* Resumen de progreso */}
      {answeredCount > 0 && (
        <Reveal className="mb-6 flex items-center justify-between rounded-2xl border-2 border-primary/30 bg-primary/5 p-4">
          <p className="text-sm text-foreground">
            <strong className="font-bold">{correctCount}</strong> correctas de{" "}
            <strong className="font-bold">{answeredCount}</strong> respondidas
          </p>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              vibrate([10, 30, 10]);
              setAnswers({});
              setActiveId(null);
            }}
          >
            <RotateCcw className="mr-1.5 h-4 w-4" /> Reiniciar
          </Button>
        </Reveal>
      )}

      {/* Lista de situaciones */}
      <div className="grid gap-4 lg:grid-cols-2">
        {scenarios.map((sc, i) => {
          const answered = answers[sc.id];
          const isOpen = activeId === sc.id;
          return (
            <Reveal key={sc.id} delay={i * 0.04}>
              <div
                className={cn(
                  "overflow-hidden rounded-3xl border-2 bg-card transition-all",
                  isOpen ? "border-primary shadow-editorial-yellow" : "border-border",
                  answered && !isOpen && "border-green-600/40"
                )}
              >
                {/* Header / botón */}
                <button
                  onClick={() => {
                    vibrate(12);
                    setActiveId(isOpen ? null : sc.id);
                  }}
                  className="flex w-full items-start gap-3 p-5 text-left"
                  aria-expanded={isOpen}
                >
                  <div
                    className={cn(
                      "grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-colors",
                      isOpen ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
                    )}
                  >
                    <DynamicIcon name={sc.icon} className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Situación {i + 1}
                    </span>
                    <p className="font-display text-base uppercase leading-tight">
                      {sc.situation}
                    </p>
                  </div>
                  {answered && (
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-green-600 text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  )}
                </button>

                {/* Opciones */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t-2 border-border"
                    >
                      <div className="space-y-2 p-5 pt-4">
                        {sc.options.map((o) => {
                          const isSelected = answered === o.id;
                          return (
                            <button
                              key={o.id}
                              onClick={() => {
                                if (answered) return;
                                vibrate(o.correct ? [10, 20, 10] : 30);
                                setAnswers((p) => ({ ...p, [sc.id]: o.id }));
                                reportSimulatorAnswer(sc.id, o.id);
                              }}
                              disabled={!!answered}
                              className={cn(
                                "flex w-full items-start gap-3 rounded-xl border-2 p-3 text-left text-sm transition-all",
                                !answered && "hover:border-primary/40",
                                isSelected && o.correct && "border-green-600 bg-green-50 dark:bg-green-950/30",
                                isSelected && !o.correct && "border-destructive bg-destructive/5",
                                !isSelected && answered && o.correct && "border-green-600/50",
                                !isSelected && !answered && "border-border"
                              )}
                            >
                              <span
                                className={cn(
                                  "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-2",
                                  isSelected ? (o.correct ? "border-green-600 bg-green-600 text-white" : "border-destructive bg-destructive text-white") : "border-border"
                                )}
                              >
                                {isSelected && (o.correct ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />)}
                              </span>
                              <span>{o.label}</span>
                            </button>
                          );
                        })}

                        {/* Feedback */}
                        {answered && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-3 space-y-2 rounded-xl bg-muted p-3"
                          >
                            <div className="flex items-start gap-2">
                              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-accent-foreground" style={{ color: "#B45309" }} />
                              <p className="text-xs text-foreground">{sc.options.find((o) => o.id === answered)?.feedback}</p>
                            </div>
                            <div className="flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2">
                              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-primary" />
                              <p className="text-xs font-bold text-primary">
                                Acudir a: {sc.options.find((o) => o.id === answered)?.turnTo}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* Cierre si completó todo */}
      <AnimatePresence>
        {answeredCount === scenarios.length && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 flex items-center gap-4 rounded-2xl border-2 border-accent bg-accent/20 p-5"
          >
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent text-black">
              <Clapperboard className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-display text-lg uppercase">
                ¡Completaste el simulador!
              </h3>
              <p className="text-sm text-foreground">
                {correctCount === scenarios.length
                  ? "¡Perfecto! Tenés claro cómo actuar en cada situación."
                  : `Acertaste ${correctCount} de ${scenarios.length}. Revisá las que fallaste.`}
              </p>
            </div>
            <Sparkles className="h-6 w-6 text-accent-foreground" style={{ color: "#B45309" }} />
          </motion.div>
        )}
      </AnimatePresence>
    </SectionShell>
  );
}
