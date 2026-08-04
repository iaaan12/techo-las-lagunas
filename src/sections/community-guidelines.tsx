"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Check, X, Home, MessageSquareHeart } from "lucide-react";
import { SectionShell, SectionHeader, Reveal } from "@/components/section-block";
import { constructionConfig } from "@/data/constructionConfig";

export function CommunityGuidelines() {
  const { communityDoDont, communityPrinciples } = constructionConfig;

  return (
    <SectionShell id="familias" className="bg-muted/40">
      <SectionHeader
        id="familias-title"
        sectionId="familias"
        kicker="Lo más importante"
        title={
          <>
            Convivencia y vínculo <br className="hidden sm:block" />
            con las familias
          </>
        }
        subtitle="Estamos entrando al barrio y al hogar de una familia. Es un privilegio, no un derecho. Cómo nos vinculamos define todo."
      />

      {/* Banner destacado */}
      <Reveal className="mb-10 overflow-hidden rounded-3xl bg-blueprint p-6 text-white sm:p-8">
        <div className="flex items-start gap-4">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent text-black">
            <Home className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-display text-xl uppercase sm:text-2xl">
              No es asistencialismo. Es construcción colectiva.
            </h3>
            <p className="mt-1 text-sm text-white/85">
              No venimos a "ayudar a los pobres" ni a "darles una casa". Venimos a
              construir vivienda digna junto a las familias, compartiendo el
              territorio y el saber.
            </p>
          </div>
        </div>
      </Reveal>

      {/* Esto sí / Esto no — layout vertical con divider */}
      <div className="grid gap-4 md:grid-cols-2">
        {communityDoDont.map((pair, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <div className="group relative overflow-hidden rounded-2xl border-2 border-border bg-card shadow-sm transition-shadow hover:shadow-md">
              {/* Número de fondo */}
              <span className="pointer-events-none absolute -right-1 -top-2 select-none font-display text-5xl leading-none text-muted/40">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="relative grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr]">
                {/* Esto sí */}
                <div className="flex flex-col gap-2 border-b-2 border-border p-4 sm:border-b-0 sm:border-r-0">
                  <div className="flex items-center gap-2">
                    <div className="grid h-7 w-7 place-items-center rounded-lg bg-green-600 text-white">
                      <Check className="h-4 w-4" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-green-700 dark:text-green-400">
                      Esto sí
                    </span>
                  </div>
                  <p className="text-sm font-medium text-foreground">{pair.do}</p>
                </div>

                {/* Divider con icono */}
                <div className="relative hidden w-px bg-border sm:block">
                  <div className="absolute left-1/2 top-1/2 grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-border bg-card text-[10px] font-bold text-muted-foreground">
                    VS
                  </div>
                </div>

                {/* Esto no */}
                <div className="flex flex-col gap-2 p-4">
                  <div className="flex items-center gap-2">
                    <div className="grid h-7 w-7 place-items-center rounded-lg bg-destructive text-white">
                      <X className="h-4 w-4" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-destructive">
                      Esto no
                    </span>
                  </div>
                  <p className="text-sm font-medium text-muted-foreground line-through decoration-destructive/50">
                    {pair.dont}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Cierre */}
      <Reveal className="mt-10 flex items-start gap-3 rounded-2xl border-2 border-accent bg-accent/10 p-5">
        <MessageSquareHeart className="mt-0.5 h-6 w-6 shrink-0 text-foreground" />
        <div>
          <p className="text-sm font-medium text-foreground">
            Ante cualquier situación sensible con una familia: avisá a JE, JT o a
            lxs Implementadorxs. No resuelvas solx lo que te supera.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {communityPrinciples[0]}
          </p>
        </div>
      </Reveal>
    </SectionShell>
  );
}
