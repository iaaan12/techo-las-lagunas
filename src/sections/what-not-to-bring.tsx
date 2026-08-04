"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Ban, X } from "lucide-react";
import { SectionShell, SectionHeader, Reveal } from "@/components/section-block";
import { DynamicIcon } from "@/components/dynamic-icon";
import { constructionConfig } from "@/data/constructionConfig";

export function WhatNotToBring() {
  const { notToBring } = constructionConfig;

  return (
    <SectionShell id="no-llevar" className="bg-background">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="lg:sticky lg:top-24">
          <div className="inline-flex items-center gap-2 rounded-full bg-destructive/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-destructive">
            <span className="h-1.5 w-1.5 rounded-full bg-destructive" />
            Antes de armar la mochila
          </div>
          <h2 className="mt-3 font-display text-4xl uppercase leading-[0.95] text-foreground sm:text-5xl">
            Qué <span className="text-destructive">no</span> llevar
          </h2>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            Algunas cosas no solo sobran: pueden ponerte en riesgo a vos, a tu
            cuadrilla y al barrio. Dejalas en casa.
          </p>
          <div className="mt-6 rounded-2xl border-2 border-dashed border-destructive/40 bg-destructive/5 p-4">
            <p className="text-sm text-foreground">
              <strong className="font-bold">Regla simple:</strong> si dudás si llevar
              algo, probablemente no haga falta. Vení livianx, vení preparadx, vení
              dispuestx a construir.
            </p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {notToBring.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.04}>
              <div className="group relative flex items-start gap-3 overflow-hidden rounded-2xl border-2 border-border bg-card p-4 transition-all hover:border-destructive/40 hover:-translate-y-0.5">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-destructive/10 text-destructive">
                  <DynamicIcon name={item.icon} className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-base uppercase leading-tight">
                    {item.label}
                  </h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">{item.reason}</p>
                </div>
                <X className="absolute right-3 top-3 h-4 w-4 text-destructive/40" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
