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
      detail: "Aproximadamente 3 x 6 metros. Un refugio digno, no grande: inmediato.",
    },
    {
      icon: Clock,
      label: "Tiempo",
      value: "3 días",
      detail: "Se levanta en un fin de semana con trabajo colectivo.",
    },
    {
      icon: Users,
      label: "Manos",
      value: "8-10",
      detail: "Cada vivienda la construye una cuadrilla junto a la familia.",
    },
    {
      icon: Home,
      label: "Materiales",
      value: "Madera + chapa",
      detail: "Estructura de madera, paredes con aislante, piso de madera.",
    },
  ];

  return (
    <SectionShell id="vivienda" className="bg-black py-20 sm:py-28">
      <Reveal className="mx-auto max-w-5xl">
        {/* Afiche: tipografía gigante + imagen B&W al lado (sin superposición) */}
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Columna izquierda: tipografía gigante + texto */}
          <div className="order-2 text-center lg:order-1 lg:text-left">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-display text-[16vw] uppercase leading-[0.8] text-white sm:text-[12vw] lg:text-[110px]"
            >
              La vivienda
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-6 max-w-md text-sm leading-relaxed text-white/70 sm:text-base lg:mx-0 mx-auto"
            >
              Un refugio digno, inmediato. No es una casa definitiva: es un paso.
              Lo importante no es la vivienda en sí, sino el proceso colectivo de
              construir junto a la familia.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-6 inline-block border-l-4 border-accent pl-4 text-left"
            >
              <p className="font-display text-xl uppercase leading-tight text-accent sm:text-2xl">
                No es &ldquo;dar una casa&rdquo;.
                <br />
                Es construir dignidad.
              </p>
            </motion.div>
          </div>

          {/* Columna derecha: imagen B&W (sin superposición de texto) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <div className="relative overflow-hidden rounded-2xl border-2 border-white/20">
              <img
                src="/images/vivienda-ejemplo.webp"
                alt="Vivienda de emergencia de madera construida con TECHO"
                loading="lazy"
                className="w-full grayscale"
              />
              {/* Etiqueta inferior sobre la imagen (no superpuesta al título) */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <p className="text-xs font-bold uppercase tracking-widest text-accent">
                  Vivienda de emergencia
                </p>
                <p className="text-[11px] text-white/70">
                  Ejemplo de construcción colectiva
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Specs en grid */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

        {/* Cierre */}
        <Reveal className="mt-10 text-center">
          <p className="text-xs font-medium text-white/50">
            {construction.housingCount} viviendas · {construction.barrioName} · {construction.subtitle}
          </p>
        </Reveal>
      </Reveal>
    </SectionShell>
  );
}
