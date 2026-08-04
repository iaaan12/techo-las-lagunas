"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Check } from "lucide-react";
import { SectionShell, SectionHeader, Reveal } from "@/components/section-block";
import { DynamicIcon } from "@/components/dynamic-icon";
import { constructionConfig } from "@/data/constructionConfig";
import { useVibrate } from "@/hooks/use-vibrate";
import { cn } from "@/lib/utils";

export function WhatYouWillLive() {
  const { roles, communityPrinciples, construction } = constructionConfig;
  const [active, setActive] = React.useState(roles[0]?.id);
  const vibrate = useVibrate();
  const activeRole = roles.find((r) => r.id === active);

  return (
    <SectionShell id="que-vas-a-vivir" className="bg-background">
      <SectionHeader
        id="que-vas-a-vivir-title"
        sectionId="que-vas-a-vivir"
        kicker="Empezá por acá"
        title={<>¿Qué vas a vivir?</>}
        subtitle="Una Construcción Colectiva no es una jornada de voluntariado tradicional. Es un fin de semana donde construimos viviendas junto a las familias, compartimos el territorio y nos organizamos en colectivo."
      />

      {/* Bloque introductorio: qué es */}
      <Reveal className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: "hard-hat", title: "Se construye junto a las familias", text: "No venimos a hacer algo para ellxs. Venimos a construir a la par." },
          { icon: "users", title: "No hace falta experiencia", text: "Cada persona nueva se integra a una cuadrilla que le enseña." },
          { icon: "group", title: "Cada unx es parte de una cuadrilla", text: "Equipos de trabajo guiados por Jefxs y Monitorxs." },
          { icon: "heart", title: "Construcción + encuentro", text: "Combinamos obra, convivencia, reflexión y comunidad." },
        ].map((c) => (
          <div
            key={c.title}
            className="rounded-2xl border-2 border-border bg-card p-5 shadow-editorial-blue/20"
          >
            <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
              <DynamicIcon name={c.icon} className="h-5 w-5" />
            </div>
            <h3 className="mb-1 font-display text-lg uppercase leading-tight">{c.title}</h3>
            <p className="text-sm text-muted-foreground">{c.text}</p>
          </div>
        ))}
      </Reveal>

      {/* Roles interactivos */}
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        {/* Grid de tarjetas de roles */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
          {roles.map((role) => {
            const isActive = role.id === active;
            return (
              <button
                key={role.id}
                onClick={() => {
                  vibrate(12);
                  setActive(role.id);
                }}
                aria-pressed={isActive}
                className={cn(
                  "shine-on-hover group relative flex flex-col items-start gap-3 rounded-2xl border-2 p-4 text-left transition-all",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-editorial-yellow"
                    : "border-border bg-card hover:border-primary/50 hover:-translate-y-0.5"
                )}
              >
                <div
                  className="grid h-12 w-12 place-items-center rounded-xl"
                  style={{
                    backgroundColor: isActive ? "rgba(255,255,255,0.15)" : `${role.color}1a`,
                    color: isActive ? "#fff" : role.color,
                  }}
                >
                  <DynamicIcon name={role.icon} className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                      style={{
                        backgroundColor: isActive ? "rgba(255,255,255,0.2)" : role.color,
                        color: isActive ? "#fff" : "#fff",
                      }}
                    >
                      {role.short}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-base uppercase leading-tight">
                    {role.name}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>

        {/* Panel de detalle del rol activo */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <AnimatePresence mode="wait">
            {activeRole && (
              <motion.div
                key={activeRole.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden rounded-3xl border-2 border-border bg-card shadow-editorial-blue"
              >
                {/* Header del rol */}
                <div
                  className="relative overflow-hidden p-6 text-white"
                  style={{ backgroundColor: activeRole.color }}
                >
                  <div className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-8xl leading-none text-white/10 sm:text-9xl">
                    {activeRole.short}
                  </div>
                  <div className="relative">
                    <div className="mb-3 grid h-14 w-14 place-items-center rounded-2xl bg-white/20 backdrop-blur-sm">
                      <DynamicIcon name={activeRole.icon} className="h-7 w-7" />
                    </div>
                    <h3 className="font-display text-2xl uppercase">{activeRole.name}</h3>
                    <span className="mt-1 inline-block rounded-md bg-white/20 px-2 py-0.5 text-xs font-bold uppercase tracking-wider">
                      {activeRole.short}
                    </span>
                  </div>
                </div>

                {/* Contenido */}
                <div className="space-y-5 p-6">
                  <div>
                    <h4 className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
                      <Sparkles className="h-4 w-4" />
                      ¿Para qué existe?
                    </h4>
                    <p className="text-sm leading-relaxed text-foreground">
                      {activeRole.purpose}
                    </p>
                  </div>

                  <div className="rounded-xl bg-accent/20 p-4">
                    <h4 className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-foreground">
                      <ArrowRight className="h-4 w-4 text-primary" />
                      A quién acudir
                    </h4>
                    <p className="text-sm font-medium text-foreground">{activeRole.turnTo}</p>
                  </div>

                  <div>
                    <h4 className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                      Qué situaciones resuelve
                    </h4>
                    <ul className="space-y-2">
                      {activeRole.resolves.map((r, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Principios */}
      <Reveal className="mt-14 rounded-3xl border-2 border-dashed border-primary/30 bg-primary/5 p-6 sm:p-8">
        <h3 className="mb-4 font-display text-2xl uppercase text-primary">
          Los principios que nos cruzan
        </h3>
        <ul className="grid gap-3 sm:grid-cols-2">
          {communityPrinciples.map((p, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-foreground">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {i + 1}
              </span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-xs text-muted-foreground">
          {construction.organizer}
        </p>
      </Reveal>
    </SectionShell>
  );
}
