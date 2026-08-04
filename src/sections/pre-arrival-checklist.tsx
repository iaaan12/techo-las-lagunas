"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarDays, Check, PartyPopper, RotateCcw, Clock, AlarmClock,
} from "lucide-react";
import { SectionShell, SectionHeader, Reveal } from "@/components/section-block";
import { DynamicIcon } from "@/components/dynamic-icon";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { constructionConfig } from "@/data/constructionConfig";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useVibrate } from "@/hooks/use-vibrate";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "techo-las-lagunas-pre-arrival-v1";

const TIME_LABELS: Record<number, string> = {
  0: "El día del evento",
  1: "1 día antes",
  2: "2 días antes",
};

export function PreArrivalChecklist() {
  const { preArrival, construction } = constructionConfig;
  const [checked, setChecked] = useLocalStorage<Record<string, boolean>>(STORAGE_KEY, {});
  const [hydrated, setHydrated] = React.useState(false);
  const vibrate = useVibrate();

  React.useEffect(() => setHydrated(true), []);

  // Agrupar por daysBefore
  const grouped = React.useMemo(() => {
    const groups: Record<number, typeof preArrival> = {};
    preArrival.forEach((task) => {
      if (!groups[task.daysBefore]) groups[task.daysBefore] = [];
      groups[task.daysBefore].push(task);
    });
    return Object.entries(groups)
      .map(([days, tasks]) => ({ days: Number(days), tasks }))
      .sort((a, b) => b.days - a.days);
  }, [preArrival]);

  const checkedCount = preArrival.filter((t) => checked[t.id]).length;
  const totalCount = preArrival.length;
  const progress = totalCount > 0 ? Math.round((checkedCount / totalCount) * 100) : 0;
  const isComplete = checkedCount === totalCount && totalCount > 0;

  const toggle = (id: string) => {
    vibrate(checked[id] ? 10 : 18);
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const uncheckAll = () => {
    vibrate([10, 30, 10]);
    setChecked({});
    toast.info("Lista de preparación reiniciada");
  };

  return (
    <SectionShell id="antes-de-venir" className="bg-background">
      <SectionHeader
        id="antes-de-venir-title"
        sectionId="antes-de-venir"
        kicker="Preparación previa"
        title={<>Antes de venir</>}
        subtitle="Lo que tenés que hacer antes de salir de casa. Marcá cada tarea a medida que la completás. Se guarda en tu navegador."
      />

      {/* Barra de progreso */}
      <Reveal className="mb-8 rounded-3xl border-2 border-primary bg-card p-5 shadow-editorial-blue/20 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground shadow-editorial-yellow">
              <AlarmClock className="h-6 w-6" />
            </div>
            <div>
              <div className="mb-1 flex items-baseline justify-between gap-3">
                <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                  Progreso
                </span>
                <span className="font-display text-2xl tabular-nums text-primary">
                  {hydrated ? progress : 0}%
                </span>
              </div>
              <Progress value={hydrated ? progress : 0} className="h-2.5 bg-muted" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground">
              {hydrated ? checkedCount : 0}/{totalCount} tareas
            </span>
            {hydrated && checkedCount > 0 && (
              <Button size="sm" variant="ghost" onClick={uncheckAll}>
                <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
                Reiniciar
              </Button>
            )}
          </div>
        </div>
      </Reveal>

      {/* Mensaje de celebración */}
      <AnimatePresence>
        {hydrated && isComplete && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="mb-8 flex items-center gap-4 rounded-2xl border-2 border-accent bg-accent/20 p-5"
          >
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent text-black">
              <PartyPopper className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-lg uppercase">¡Listo para salir de casa!</h3>
              <p className="text-sm text-foreground">
                Completaste todas las tareas de preparación previa. Nos vemos en Las Lagunas. 🏗️
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grupos por tiempo */}
      <div className="space-y-8">
        {grouped.map((group, gi) => (
          <Reveal key={group.days} delay={gi * 0.1}>
            <div>
              {/* Header del grupo */}
              <div className="mb-4 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg uppercase leading-none">
                    {TIME_LABELS[group.days] ?? `${group.days} días antes`}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {group.tasks.length} {group.tasks.length === 1 ? "tarea" : "tareas"}
                  </p>
                </div>
                <div className="ml-auto h-px flex-1 bg-border" />
              </div>

              {/* Tareas */}
              <div className="grid gap-3 sm:grid-cols-2">
                {group.tasks.map((task, i) => {
                  const isChecked = hydrated && !!checked[task.id];
                  return (
                    <motion.label
                      key={task.id}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.04 }}
                      className={cn(
                        "group flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-4 transition-all",
                        isChecked
                          ? "border-primary/30 bg-primary/5"
                          : "border-border bg-card hover:border-primary/40"
                      )}
                    >
                      <Checkbox
                        checked={isChecked}
                        onCheckedChange={() => toggle(task.id)}
                        className="mt-0.5 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                      />
                      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <DynamicIcon name={task.icon} className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <p
                          className={cn(
                            "text-sm font-medium",
                            isChecked && "text-muted-foreground line-through"
                          )}
                        >
                          {task.task}
                        </p>
                        {task.detail && (
                          <p className="mt-0.5 text-xs text-muted-foreground">{task.detail}</p>
                        )}
                      </div>
                      {isChecked && <Check className="h-4 w-4 shrink-0 text-primary" />}
                    </motion.label>
                  );
                })}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Cierre */}
      <Reveal className="mt-10 rounded-2xl border-2 border-dashed border-primary/30 bg-primary/5 p-5">
        <div className="flex items-start gap-3">
          <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <p className="text-sm text-foreground">
            <strong className="font-bold">Recordá:</strong> el inicio del fin de semana es el{" "}
            <strong className="font-bold">{construction.dates[0]?.fullLabel}</strong>. Si llegás
            tarde el viernes, avisá a tu JC con anticipación.
          </p>
        </div>
      </Reveal>
    </SectionShell>
  );
}
