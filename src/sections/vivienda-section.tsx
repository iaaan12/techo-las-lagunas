"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Ruler, Clock, Users, Home } from "lucide-react";
import { SectionShell, Reveal } from "@/components/section-block";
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
    <SectionShell id="vivienda" className="bg-black py-20 sm:py-28">
      <Reveal className="mx-auto max-w-5xl">
        {/* Estilo afiche: imagen B&W con tipografía gigante superpuesta */}
        <div className="relative overflow-hidden rounded-2xl">
          {/* Imagen de fondo B&W */}
          <img
            src="/images/vivienda-ejemplo.webp"
            alt="Vivienda de emergencia de madera construida con TECHO"
            loading="lazy"
            className="w-full object-cover grayscale"
            style={{ maxHeight: "70vh" }}
          />

          {/* Overlay oscuro para legibilidad */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/40" />

          {/* Tipografía gigante superpuesta — estilo afiche */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-display text-[14vw] uppercase leading-[0.85] text-white sm:text-[10vw] md:text-[8vw] lg:text-[120px]"
            >
              La vivienda
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-4 max-w-xl text-sm text-white/80 sm:text-base"
            >
              Un refugio digno, inmediato. No es una casa definitiva: es un paso.
              Lo importante no es la vivienda en sí, sino el proceso colectivo de
              construir junto a la familia.
            </motion.p>
          </div>
        </div>

        {/* Specs en grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {specs.map((spec, i) => (
            <motion.div
              key={spec.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border border-white/20 bg-white/5 p-5 backdrop-blur-sm transition-colors hover:bg-white/10"
            >
              <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-accent text-black">
                <spec.icon className="h-5 w-5" />
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">
                {spec.label}
              </p>
              <p className="mt-1 font-display text-xl uppercase text-accent">{spec.value}</p>
              <p className="mt-2 text-xs leading-relaxed text-white/70">{spec.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* Cierre conceptual */}
        <Reveal className="mt-10 border-l-4 border-accent bg-white/5 py-6 pl-6 pr-4">
          <p className="font-display text-2xl uppercase leading-tight text-white sm:text-3xl">
            No es &ldquo;dar una casa&rdquo;.
            <br />
            <span className="text-accent">Es construir dignidad.</span>
          </p>
          <p className="mt-4 max-w-2xl text-sm text-white/70">
            Esta vivienda es un paso. Un refugio que protege del frío, la lluvia y la
            inseguridad. Pero lo verdaderamente importante no es la vivienda en sí: es el
            proceso colectivo de construir junto a la familia, de organizarse como comunidad, de
            trabajar a la par. La vivienda es el resultado; la construcción colectiva es el
            sentido.
          </p>
          <p className="mt-3 text-xs font-medium text-white/50">
            {construction.housingCount} viviendas · {construction.barrioName} · {construction.subtitle}
          </p>
        </Reveal>
      </Reveal>
    </SectionShell>
  );
}
