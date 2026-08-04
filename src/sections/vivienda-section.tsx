"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Home, Ruler, Clock, Users, Heart } from "lucide-react";
import { SectionShell, SectionHeader, Reveal } from "@/components/section-block";
import { constructionConfig } from "@/data/constructionConfig";

export function ViviendaSection() {
  const { construction } = constructionConfig;

  const specs = [
    {
      icon: Ruler,
      label: "Dimensiones",
      value: "~18 m²",
      detail: "Aproximadamente 3 x 6 metros. Una vivienda digna, no grande: un refugio inmediato.",
    },
    {
      icon: Clock,
      label: "Tiempo de construcción",
      value: "3 días",
      detail: "Se levanta en un fin de semana con trabajo colectivo de voluntarixs y familias.",
    },
    {
      icon: Users,
      label: "Manos necesarias",
      value: "8-10 por cuadrilla",
      detail: "Cada vivienda la construye una cuadrilla junto a la familia.",
    },
    {
      icon: Home,
      label: "Materiales",
      value: "Madera + chapa",
      detail: "Estructura de madera, paredes de chapa con aislante, piso de madera.",
    },
  ];

  return (
    <SectionShell id="vivienda" className="bg-background">
      <SectionHeader
        id="vivienda-title"
        kicker="Lo que vamos a construir"
        title={<>La vivienda</>}
        subtitle="Esta es la vivienda de emergencia que construimos en un fin de semana. No es una casa definitiva: es un refugio digno, inmediato, que protege y da privacidad a una familia mientras trabaja por una solución definitiva."
      />

      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        {/* Imagen de la vivienda */}
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border-2 border-primary bg-muted shadow-editorial-yellow">
            <img
              src="/images/vivienda-ejemplo.webp"
              alt="Ejemplo de vivienda de emergencia construida con TECHO"
              loading="lazy"
              className="w-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <p className="font-display text-sm uppercase text-white">
                Vivienda de emergencia
              </p>
              <p className="text-xs text-white/80">
                Ejemplo de construcción colectiva anterior
              </p>
            </div>
          </div>
        </Reveal>

        {/* Specs */}
        <Reveal delay={0.1}>
          <div className="space-y-4">
            {specs.map((spec, i) => (
              <motion.div
                key={spec.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-4 rounded-2xl border-2 border-border bg-card p-4 transition-colors hover:border-primary/40"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <spec.icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      {spec.label}
                    </span>
                    <span className="font-display text-lg text-primary">{spec.value}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{spec.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Cierre conceptual */}
      <Reveal className="mt-10 rounded-3xl border-2 border-accent bg-accent/15 p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent text-black">
            <Heart className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-display text-xl uppercase leading-tight">
              No es &ldquo;dar una casa&rdquo;. Es construir dignidad.
            </h3>
            <p className="mt-2 text-sm text-foreground">
              Esta vivienda es un paso. Un refugio que protege del frío, la lluvia y la
              inseguridad. Pero lo verdaderamente importante no es la vivienda en sí: es el
              proceso colectivo de construir junto a la familia, de organizarse como comunidad, de
              trabajar a la par. La vivienda es el resultado; la construcción colectiva es el
              sentido.
            </p>
            <p className="mt-3 text-xs font-medium text-muted-foreground">
              {construction.housingCount} viviendas · {construction.barrioName} · {construction.subtitle}
            </p>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}
