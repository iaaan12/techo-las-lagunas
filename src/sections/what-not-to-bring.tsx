"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Ban, Lightbulb } from "lucide-react";
import { SectionShell, SectionHeader, Reveal } from "@/components/section-block";
import { DynamicIcon } from "@/components/dynamic-icon";
import { constructionConfig } from "@/data/constructionConfig";

export function WhatNotToBring() {
  const { notToBring } = constructionConfig;

  return (
    <SectionShell id="no-llevar" className="bg-background">
      <SectionHeader
        id="no-llevar-title"
        sectionId="no-llevar"
        kicker="Antes de armar la mochila"
        title={
          <>
            Qué <span className="text-destructive">no</span> llevar
          </>
        }
        subtitle="Algunas cosas no solo sobran: pueden ponerte en riesgo a vos, a tu cuadrilla y al barrio. Dejalas en casa."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {notToBring.map((item, i) => (
          <Reveal key={item.id} delay={i * 0.03}>
            <motion.div
              whileHover={{ y: -2 }}
              className="group relative flex items-start gap-3 overflow-hidden rounded-2xl border-2 border-border bg-card p-4 transition-all hover:border-destructive/50"
            >
              {/* Marca diagonal de prohibido */}
              <div className="pointer-events-none absolute -right-2 -top-2 font-display text-5xl text-destructive/5 transition-colors group-hover:text-destructive/10">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-destructive/10 text-destructive">
                <DynamicIcon name={item.icon} className="h-5 w-5" />
              </div>
              <div className="relative flex-1">
                <h3 className="font-display text-base uppercase leading-tight">
                  {item.label}
                </h3>
                <p className="mt-0.5 text-xs text-muted-foreground">{item.reason}</p>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>

      {/* Regla simple destacada */}
      <Reveal className="mt-8 flex items-start gap-4 rounded-2xl border-2 border-accent bg-accent/15 p-5 shadow-editorial-blue/20">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent text-black">
          <Lightbulb className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-foreground/70">
            Regla simple
          </p>
          <p className="mt-0.5 text-sm font-medium text-foreground">
            Si dudás si llevar algo, probablemente no haga falta. Vení livianx,
            vení preparadx, vení dispuestx a construir.
          </p>
        </div>
      </Reveal>
    </SectionShell>
  );
}
