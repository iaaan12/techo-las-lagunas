"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { HeartHandshake, Thermometer } from "lucide-react";
import { SectionShell, SectionHeader, Reveal } from "@/components/section-block";
import { DynamicIcon } from "@/components/dynamic-icon";
import { constructionConfig } from "@/data/constructionConfig";
import { cn } from "@/lib/utils";

export function SelfCare() {
  const { selfCare, weatherAlerts } = constructionConfig;
  const activeWeather = weatherAlerts.filter((w) => w.active);

  return (
    <SectionShell id="cuidado" className="bg-background">
      <SectionHeader
        id="cuidado-title"
        kicker="Cuidarte es cuidar a la cuadrilla"
        title={<>Cómo cuidarte durante el fin de semana</>}
        subtitle="Tres días intensos exigen que te cuides. No te bancés nada solo por parecer fuerte. Pedir ayuda es parte de construir en colectivo."
      />

      {/* Tips de cuidado */}
      <div className="mb-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {selfCare.map((tip, i) => (
          <Reveal key={tip.id} delay={i * 0.03}>
            <motion.div
              whileHover={{ y: -2 }}
              className="flex h-full items-start gap-3 rounded-2xl border-2 border-border bg-card p-4"
            >
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/20 text-foreground">
                <DynamicIcon name={tip.icon} className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-sm uppercase leading-tight">{tip.title}</h3>
                <p className="mt-0.5 text-xs text-muted-foreground">{tip.description}</p>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>

      {/* Alertas climáticas */}
      <Reveal>
        <div className="rounded-3xl border-2 border-dashed border-primary/30 bg-primary/5 p-5 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground">
              <Thermometer className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-2xl uppercase">Preparate para el clima</h3>
              <p className="text-sm text-muted-foreground">
                Salta puede tener sol fuerte de día y frío de noche. Activá las
                tarjetas según el pronóstico.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activeWeather.map((w) => (
              <motion.div
                key={w.id}
                whileHover={{ y: -3 }}
                className="overflow-hidden rounded-2xl border-2 bg-card shadow-sm"
                style={{ borderColor: `${w.color}40` }}
              >
                <div
                  className="flex items-center gap-3 p-4 text-white"
                  style={{ backgroundColor: w.color }}
                >
                  <DynamicIcon name={w.icon} className="h-6 w-6" />
                  <span className="font-display text-lg uppercase">{w.condition}</span>
                </div>
                <ul className="space-y-2 p-4">
                  {w.tips.map((t, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: w.color }}
                      />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="mt-5 flex items-start gap-2 rounded-xl bg-card p-3 text-sm">
            <HeartHandshake className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <p className="text-muted-foreground">
              Si te sentís mal en cualquier momento, avisá a tu JC. No esperes a
              "aguantar". La hidratación y el descanso son tan importantes como la
              construcción.
            </p>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}
