"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ShieldQuestion } from "lucide-react";
import { SectionShell, SectionHeader, Reveal } from "@/components/section-block";
import { DynamicIcon } from "@/components/dynamic-icon";
import { constructionConfig } from "@/data/constructionConfig";

export function CoexistenceRules() {
  const { coexistenceRules } = constructionConfig;

  return (
    <SectionShell id="convivencia" className="bg-background">
      <SectionHeader
        id="convivencia-title"
        sectionId="convivencia"
        kicker="Para cuidarnos entre todxs"
        title={<>Normas de convivencia</>}
        subtitle="Estas normas no son un código policial. Son acuerdos para que todes podamos vivir el fin de semana de forma segura, digna y cuidada."
      />

      {/* Nota de tono */}
      <Reveal className="mb-8 flex items-start gap-3 rounded-2xl border-2 border-primary/30 bg-primary/5 p-4">
        <ShieldQuestion className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
        <p className="text-sm text-foreground">
          Leelas con confianza: existen porque nos importamos. Si algo te incomoda
          o no entendés por qué está acá, preguntá a tu JC o JE.
        </p>
      </Reveal>

      {/* Grid de normas */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {coexistenceRules.map((rule, i) => (
          <Reveal key={rule.id} delay={i * 0.03}>
            <motion.div
              whileHover={{ y: -2 }}
              className="group relative h-full overflow-hidden rounded-2xl border-2 border-border bg-card p-5"
            >
              <span className="absolute right-3 top-2 font-display text-4xl text-muted/60 transition-colors group-hover:text-accent/40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="relative">
                <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <DynamicIcon name={rule.icon} className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base uppercase leading-tight">
                  {rule.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{rule.description}</p>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
