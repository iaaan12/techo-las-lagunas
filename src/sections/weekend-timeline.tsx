"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarClock, AlertCircle, MapPin } from "lucide-react";
import { SectionShell, SectionHeader, Reveal } from "@/components/section-block";
import { DynamicIcon } from "@/components/dynamic-icon";
import { constructionConfig } from "@/data/constructionConfig";
import { useVibrate } from "@/hooks/use-vibrate";
import { cn } from "@/lib/utils";

export function WeekendTimeline() {
  const { schedule, school } = constructionConfig;
  const [dayId, setDayId] = React.useState(schedule[0]?.id ?? "");
  const vibrate = useVibrate();
  const day = schedule.find((d) => d.id === dayId);

  return (
    <SectionShell id="fin-de-semana" className="bg-muted/40">
      <SectionHeader
        id="fin-de-semana-title"
        sectionId="fin-de-semana"
        kicker="Paso a paso"
        title={<>Tu fin de semana, paso a paso</>}
        subtitle="Tres días de construcción, convivencia y encuentro. Cronograma orientativo: los horarios pueden tener ajustes operativos durante el fin de semana. Siempre prevalece lo comunicado por el equipo de roles y los canales oficiales."
      />

      {/* Selector de día con flechas de conexión */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        {schedule.map((d, i) => {
          const isActive = d.id === dayId;
          return (
            <React.Fragment key={d.id}>
              {i > 0 && (
                <div
                  className={cn(
                    "hidden h-px w-6 bg-border sm:block",
                    (schedule[i - 1].id === dayId || d.id === dayId) && "bg-primary"
                  )}
                  aria-hidden="true"
                />
              )}
              <button
                onClick={() => {
                  vibrate(12);
                  setDayId(d.id);
                }}
                aria-pressed={isActive}
                className={cn(
                  "flex flex-col items-start gap-0 rounded-2xl border-2 px-5 py-3 text-left transition-all",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-editorial-yellow"
                    : "border-border bg-card hover:border-primary/50"
                )}
              >
                <span className="font-display text-xl uppercase leading-none">
                  {d.dayName}
                </span>
                <span
                  className={cn(
                    "text-xs",
                    isActive ? "text-primary-foreground/70" : "text-muted-foreground"
                  )}
                >
                  {d.dateLabel}
                </span>
              </button>
            </React.Fragment>
          );
        })}
      </div>

      {/* Aviso de horarios placeholder */}
      {day?.timesPlaceholder && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border-2 border-dashed border-amber-500/50 bg-amber-500/10 p-4">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <p className="text-sm text-foreground">
            <strong className="font-bold">Horarios a confirmar.</strong> Los horarios
            mostrados son referenciales. Tu Jefx de Cuadrilla te confirma los horarios
            exactos el viernes durante el encuentro de voluntarixs.
          </p>
        </div>
      )}

      {/* Timeline */}
      <AnimatePresence mode="wait">
        {day && (
          <motion.div
            key={day.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
          >
            <div className="mb-6 flex items-center gap-2">
              <CalendarClock className="h-5 w-5 text-primary" />
              <span className="font-display text-lg uppercase text-primary">
                {day.theme}
              </span>
            </div>

            {/* Línea vertical con gradiente */}
            <div className="relative">
              <div
                className="absolute left-[27px] top-4 bottom-4 w-1 rounded-full bg-gradient-to-b from-primary via-primary/40 to-accent sm:left-[35px]"
                aria-hidden="true"
              />

              <ol className="space-y-4">
                {day.blocks.map((block, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="relative flex gap-4 sm:gap-5"
                  >
                    {/* Nodo con número de paso */}
                    <div className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-2 border-primary bg-card text-primary shadow-editorial-yellow sm:h-[72px] sm:w-[72px]">
                      <DynamicIcon name={block.icon ?? "clock"} className="h-6 w-6 sm:h-7 sm:w-7" />
                      <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-accent font-mono text-[10px] font-bold text-black">
                        {i + 1}
                      </span>
                    </div>

                    {/* Contenido */}
                    <div className="group flex-1 rounded-2xl border-2 border-border bg-card p-4 shadow-sm transition-all hover:border-primary/40 hover:shadow-md sm:p-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={cn(
                            "rounded-md px-2 py-0.5 font-mono text-xs font-bold",
                            block.time.includes("[")
                              ? "bg-amber-500/20 text-amber-700 dark:text-amber-300"
                              : "bg-primary/10 text-primary"
                          )}
                        >
                          {block.time}
                        </span>
                      </div>
                      <h4 className="mt-2 font-display text-lg uppercase leading-tight">
                        {block.title}
                      </h4>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {block.description}
                      </p>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Info escuela sede */}
      <Reveal className="mt-10 rounded-2xl border-2 border-border bg-card p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-display text-lg uppercase">Escuela sede</h4>
              <p className="text-sm font-medium text-foreground">{school.name}</p>
              <p className="text-sm text-muted-foreground">{school.notes}</p>
            </div>
          </div>
          <div className="text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">{school.addressPlaceholder}</p>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}
