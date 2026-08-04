"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck, Check, X, RotateCcw, Trophy, AlertOctagon, ChevronRight,
} from "lucide-react";
import { SectionShell, SectionHeader, Reveal } from "@/components/section-block";
import { DynamicIcon } from "@/components/dynamic-icon";
import { Button } from "@/components/ui/button";
import { constructionConfig } from "@/data/constructionConfig";
import { useVibrate } from "@/hooks/use-vibrate";
import { useReportAchievement } from "@/hooks/use-achievements";
import { cn } from "@/lib/utils";

export function SafetyRules() {
  const { safetyRules, safetyQuiz } = constructionConfig;
  const vibrate = useVibrate();

  return (
    <SectionShell id="seguridad" className="bg-muted/40">
      <SectionHeader
        id="seguridad-title"
        sectionId="seguridad"
        kicker="No negociable"
        title={<>Seguridad en construcción</>}
        subtitle="Estas normas existen para que volvamos a casa enterxs. No son sugerencias: son condiciones para participar."
      />

      {/* Grid de normas */}
      <div className="mb-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {safetyRules.map((rule, i) => (
          <Reveal key={rule.id} delay={i * 0.03}>
            <motion.div
              whileHover={{ y: -3 }}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border-2 border-border bg-card p-5 transition-colors hover:border-primary/40"
            >
              {/* Número grande de fondo */}
              <span className="pointer-events-none absolute right-3 top-1 select-none font-display text-5xl leading-none text-primary/8 transition-colors group-hover:text-primary/15">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="pointer-events-none absolute -right-3 -top-3 h-16 w-16 rounded-full bg-primary/5 transition-transform group-hover:scale-150" />
              <div className="relative mb-3">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-editorial-yellow">
                  <DynamicIcon name={rule.icon} className="h-5 w-5" />
                </div>
              </div>
              <div className="relative flex-1">
                <div className="mb-1.5 flex items-center gap-2">
                  <span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-primary">
                    {rule.level}
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    #{String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-display text-base uppercase leading-tight">
                  {rule.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {rule.description}
                </p>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>

      {/* Quiz */}
      <Reveal className="rounded-3xl border-2 border-primary bg-card p-5 shadow-editorial-blue sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent text-black">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-display text-2xl uppercase">Ponete a prueba</h3>
            <p className="text-sm text-muted-foreground">
              5 preguntas rápidas para reforzar las normas de seguridad.
            </p>
          </div>
        </div>
        <SafetyQuiz />
      </Reveal>
    </SectionShell>
  );

  function SafetyQuiz() {
    const [answers, setAnswers] = React.useState<Record<string, string>>({});
    const [showResults, setShowResults] = React.useState(false);
    const { reportQuizScore } = useReportAchievement();

    const score = safetyQuiz.reduce(
      (acc, q) =>
        answers[q.id] && q.options.find((o) => o.id === answers[q.id])?.correct
          ? acc + 1
          : acc,
      0
    );
    const allAnswered = safetyQuiz.every((q) => answers[q.id]);

    const handleSelect = (qid: string, oid: string) => {
      if (showResults) return;
      vibrate(12);
      setAnswers((p) => ({ ...p, [qid]: oid }));
    };

    const reset = () => {
      vibrate([10, 30, 10]);
      setAnswers({});
      setShowResults(false);
    };

    return (
      <div>
        <ol className="space-y-5">
          {safetyQuiz.map((q, qi) => {
            const selected = answers[q.id];
            const correctOption = q.options.find((o) => o.correct);
            return (
              <li key={q.id} className="rounded-2xl border border-border bg-background p-4">
                <div className="mb-3 flex items-start gap-2">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {qi + 1}
                  </span>
                  <p className="font-medium text-foreground">{q.question}</p>
                </div>
                <div className="grid gap-2">
                  {q.options.map((o) => {
                    const isSelected = selected === o.id;
                    const isCorrect = o.correct;
                    const showState = showResults && isSelected;
                    return (
                      <button
                        key={o.id}
                        onClick={() => handleSelect(q.id, o.id)}
                        disabled={showResults}
                        className={cn(
                          "flex items-center justify-between gap-2 rounded-xl border-2 px-4 py-2.5 text-left text-sm transition-all",
                          !showResults && isSelected && "border-primary bg-primary/5",
                          !showResults && !isSelected && "border-border hover:border-primary/40",
                          showState && isCorrect && "border-green-600 bg-green-50 dark:bg-green-950/30",
                          showState && !isCorrect && "border-destructive bg-destructive/5",
                          showResults && !isSelected && isCorrect && "border-green-600/50"
                        )}
                      >
                        <span>{o.label}</span>
                        {showState && (isCorrect ? (
                          <Check className="h-4 w-4 shrink-0 text-green-600" />
                        ) : (
                          <X className="h-4 w-4 shrink-0 text-destructive" />
                        ))}
                      </button>
                    );
                  })}
                </div>
                <AnimatePresence>
                  {showResults && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mt-3 rounded-xl bg-muted p-3"
                    >
                      <p className="text-xs text-foreground">
                        <strong className="text-primary">Respuesta correcta:</strong>{" "}
                        {correctOption?.label}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">{q.explanation}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ol>

        {/* Resultado */}
        <AnimatePresence>
          {showResults && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "mt-5 flex items-center gap-3 rounded-2xl border-2 p-4",
                score === safetyQuiz.length
                  ? "border-green-600 bg-green-50 dark:bg-green-950/30"
                  : "border-amber-500 bg-amber-50 dark:bg-amber-950/20"
              )}
            >
              <Trophy className={cn("h-8 w-8", score === safetyQuiz.length ? "text-green-600" : "text-amber-500")} />
              <div className="flex-1">
                <p className="font-display text-xl uppercase">
                  {score} / {safetyQuiz.length}
                </p>
                <p className="text-sm text-muted-foreground">
                  {score === safetyQuiz.length
                    ? "¡Perfecto! Tenés claras las normas de seguridad."
                    : "Revisá las que fallaste y volvé a intentarlo."}
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={reset}>
                <RotateCcw className="mr-1.5 h-4 w-4" /> Reintentar
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {!showResults && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              {Object.keys(answers).length} / {safetyQuiz.length} respondidas
            </p>
            <Button
              onClick={() => {
                vibrate([10, 20, 10]);
                setShowResults(true);
                reportQuizScore(score);
              }}
              disabled={!allAnswered}
              className="bg-primary"
            >
              Ver resultados <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    );
  }
}
