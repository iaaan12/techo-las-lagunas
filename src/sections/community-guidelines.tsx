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

      {/* Esto sí / Esto no */}
      <div className="grid gap-4 md:grid-cols-2">
        {communityDoDont.map((pair, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <div className="grid grid-cols-2 gap-3 rounded-2xl border-2 border-border bg-card p-4 shadow-sm">
              {/* Esto sí */}
              <div className="flex flex-col gap-2 rounded-xl bg-green-500/10 p-3">
                <div className="flex items-center gap-1.5 text-green-700 dark:text-green-400">
                  <Check className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Esto sí</span>
                </div>
                <p className="text-sm font-medium text-foreground">{pair.do}</p>
              </div>
              {/* Esto no */}
              <div className="flex flex-col gap-2 rounded-xl bg-destructive/10 p-3">
                <div className="flex items-center gap-1.5 text-destructive">
                  <X className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Esto no</span>
                </div>
                <p className="text-sm font-medium text-foreground line-through decoration-destructive/40">
                  {pair.dont}
                </p>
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
