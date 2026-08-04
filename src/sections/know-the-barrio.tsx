"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { MapPin, Navigation, ExternalLink } from "lucide-react";
import { SectionShell, SectionHeader, Reveal } from "@/components/section-block";
import { Button } from "@/components/ui/button";
import { constructionConfig } from "@/data/constructionConfig";

export function KnowTheBarrio() {
  const { barrio } = constructionConfig;

  return (
    <SectionShell id="barrio" className="bg-muted/40">
      <SectionHeader
        id="barrio-title"
        sectionId="barrio"
        kicker="Compartir el territorio"
        title={<>Conocé el barrio</>}
        subtitle="Las Lagunas va a ser nuestro territorio durante tres días. Entrar al barrio es entrar al hogar de alguien."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Info del barrio */}
        <Reveal>
          <div className="flex h-full flex-col rounded-3xl border-2 border-border bg-card p-6 shadow-editorial-blue/20">
            <div className="mb-4 flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  Barrio
                </span>
                <h3 className="font-display text-2xl uppercase leading-none">
                  {barrio.name}
                </h3>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-foreground">{barrio.description}</p>

            <div className="mt-5 rounded-xl bg-muted p-4">
              <h4 className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
                <Navigation className="h-4 w-4" /> Accesos
              </h4>
              <p className="text-sm text-foreground">{barrio.access}</p>
            </div>

            <div className="mt-4">
              <h4 className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Movilidad
              </h4>
              <ul className="space-y-1.5">
                {barrio.mobility.map((m, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto pt-5">
              <Button
                asChild
                variant="outline"
                className="w-full border-primary/40"
                disabled={barrio.mapsLink.startsWith("[")}
              >
                <a href={barrio.mapsLink} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Abrir en Google Maps
                </a>
              </Button>
              {barrio.mapsLink.startsWith("[") && (
                <p className="mt-2 text-center text-xs text-amber-600 dark:text-amber-400">
                  ⚠️ Link de Maps a confirmar
                </p>
              )}
            </div>
          </div>
        </Reveal>

        {/* Fotos del barrio */}
        <Reveal delay={0.1}>
          <div className="grid h-full grid-rows-2 gap-4">
            {barrio.photos.map((photo, i) => (
              <motion.figure
                key={i}
                whileHover={{ scale: 1.01 }}
                className="group relative overflow-hidden rounded-2xl border-2 border-border bg-muted"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <figcaption className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="font-display text-sm uppercase text-white">{photo.caption}</p>
                  <p className="mt-0.5 text-xs text-white/70">{photo.alt}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-6 rounded-2xl border-2 border-dashed border-amber-500/40 bg-amber-500/5 p-4">
        <p className="text-sm text-foreground">
          <strong className="font-bold">Importante:</strong> No inventamos datos
          sociales del barrio. Si querés agregar información territorial
          confirmada, editá el archivo{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
            src/data/constructionConfig.ts
          </code>
          .
        </p>
      </Reveal>
    </SectionShell>
  );
}
