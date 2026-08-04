"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { SectionShell, SectionHeader, Reveal } from "@/components/section-block";
import { constructionConfig } from "@/data/constructionConfig";
import { useVibrate } from "@/hooks/use-vibrate";

export function Testimonials() {
  const { testimonials } = constructionConfig;
  const [idx, setIdx] = React.useState(0);
  const [direction, setDirection] = React.useState(0);
  const vibrate = useVibrate();

  const go = React.useCallback(
    (dir: number) => {
      vibrate(10);
      setDirection(dir);
      setIdx((prev) => (prev + dir + testimonials.length) % testimonials.length);
    },
    [testimonials.length, vibrate]
  );

  // Auto-advance cada 8s
  React.useEffect(() => {
    if (testimonials.length <= 1) return;
    const id = setInterval(() => {
      setDirection(1);
      setIdx((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(id);
  }, [testimonials.length]);

  const current = testimonials[idx];
  if (!current) return null;

  return (
    <SectionShell id="voces" className="bg-muted/40">
      <SectionHeader
        id="voces-title"
        sectionId="voces"
        kicker="Voces del voluntariado"
        title={<>Lo que se llevan les que ya participaron</>}
        subtitle="No son frases hechas. Son palabras reales de personas que construyeron antes que vos. Para que sepas qué te espera."
      />

      <Reveal>
        <div className="relative mx-auto max-w-3xl">
          {/* Comilla decorativa grande */}
          <div
            className="pointer-events-none absolute -left-2 -top-8 select-none font-display text-9xl text-primary/10 sm:-left-6"
            aria-hidden="true"
          >
            <Quote className="h-20 w-20 fill-current" />
          </div>

          {/* Tarjeta del testimonio */}
          <div className="relative overflow-hidden rounded-3xl border-2 border-primary bg-card p-6 shadow-editorial-yellow sm:p-10">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.figure
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 60 : -60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -60 : 60 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote className="relative">
                  <p className="font-display text-xl uppercase leading-snug text-foreground sm:text-2xl md:text-3xl">
                    &ldquo;{current.quote}&rdquo;
                  </p>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t-2 border-dashed border-border pt-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                    <Heart className="h-5 w-5 fill-current" />
                  </div>
                  <div>
                    <p className="font-display text-base uppercase leading-none">
                      {current.author}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {current.role} · {current.construction} · {current.year}
                    </p>
                  </div>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            {/* Controles */}
            <div className="mt-6 flex items-center justify-between">
              <div className="flex gap-1.5">
                {testimonials.map((t, i) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      vibrate(8);
                      setDirection(i > idx ? 1 : -1);
                      setIdx(i);
                    }}
                    aria-label={`Ir al testimonio ${i + 1}`}
                    className="group h-2 overflow-hidden rounded-full bg-muted transition-all"
                    style={{ width: i === idx ? 28 : 8 }}
                  >
                    <span
                      className="block h-full rounded-full bg-primary transition-all"
                      style={{ width: i === idx ? "100%" : "0%" }}
                    />
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => go(-1)}
                  aria-label="Testimonio anterior"
                  className="grid h-10 w-10 place-items-center rounded-xl border-2 border-border bg-card transition-colors hover:border-primary hover:text-primary"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => go(1)}
                  aria-label="Testimonio siguiente"
                  className="grid h-10 w-10 place-items-center rounded-xl border-2 border-primary bg-primary text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Contador */}
          <div className="mt-4 text-center font-mono text-xs text-muted-foreground">
            {idx + 1} / {testimonials.length}
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}
