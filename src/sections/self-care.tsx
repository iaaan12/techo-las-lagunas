"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { HeartHandshake, Thermometer, CloudSun } from "lucide-react";
import { SectionShell, SectionHeader, Reveal } from "@/components/section-block";
import { DynamicIcon } from "@/components/dynamic-icon";
import { constructionConfig } from "@/data/constructionConfig";

export function SelfCare() {
  const { selfCare, weatherAlerts } = constructionConfig;
  const activeWeather = weatherAlerts.filter((w) => w.active);

  return (
    <SectionShell id="cuidado" className="bg-background">
      <SectionHeader
        id="cuidado-title"
        sectionId="cuidado"
        kicker="Cuidarte es cuidar a la cuadrilla"
        title={<>Cómo cuidarte durante el fin de semana</>}
        subtitle="Tres días intensos exigen que te cuides. No te bancés nada solo por parecer fuerte. Pedir ayuda es parte de construir en colectivo."
      />

      {/* Tips de cuidado */}
      <div className="mb-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {selfCare.map((tip, i) => (
          <Reveal key={tip.id} delay={i * 0.03}>
            <motion.div
              whileHover={{ y: -2 }}
              className="group flex h-full items-start gap-3 rounded-2xl border-2 border-border bg-card p-4 transition-colors hover:border-primary/40"
            >
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <DynamicIcon name={tip.icon} className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-sm uppercase leading-tight">{tip.title}</h3>
                <p className="mt-0.5 text-xs text-muted-foreground">{tip.description}</p>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>

      {/* Separador visual */}
      <div className="mb-12 flex items-center gap-4">
        <div className="h-px flex-1 bg-border" />
        <CloudSun className="h-5 w-5 text-primary" />
        <span className="font-display text-xs uppercase tracking-widest text-muted-foreground">
          Si el clima cambia
        </span>
        <div className="h-px flex-1 bg-border" />
      </div>

      {/* Alertas climáticas */}
      <Reveal>
        <div className="rounded-3xl border-2 border-primary bg-card p-5 shadow-editorial-blue/20 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground shadow-editorial-yellow">
              <Thermometer className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-2xl uppercase">Guía según las condiciones</h3>
              <p className="text-sm text-muted-foreground">
                Estas recomendaciones son generales y no representan un pronóstico en vivo. Revisá el clima antes de salir y seguí cualquier indicación del equipo.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activeWeather.map((w) => (
              <motion.div
                key={w.id}
                whileHover={{ y: -3 }}
                className="group overflow-hidden rounded-2xl border-2 bg-card shadow-sm transition-shadow hover:shadow-md"
                style={{ borderColor: `${w.color}40` }}
              >
                <div
                  className="flex items-center gap-3 p-4 text-white"
                  style={{ backgroundColor: w.color }}
                >
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/20 backdrop-blur-sm">
                    <DynamicIcon name={w.icon} className="h-5 w-5" />
                  </div>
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

          <div className="mt-5 flex items-start gap-3 rounded-xl bg-primary/5 p-4 text-sm">
            <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <p className="text-foreground">
              <strong className="font-bold">Si te sentís mal</strong> en cualquier
              momento, avisá a tu JC. No esperes a &ldquo;aguantar&rdquo;. La
              hidratación y el descanso son tan importantes como la construcción.
            </p>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}
