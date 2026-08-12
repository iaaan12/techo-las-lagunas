"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, PackageCheck, Hammer, MapPin, CalendarDays, BadgeCheck, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCountdown } from "@/hooks/use-countdown";
import { useVibrate } from "@/hooks/use-vibrate";
import { useTypewriter } from "@/hooks/use-typewriter";
import { HeroStats } from "@/components/hero-stats";
import { constructionConfig } from "@/data/constructionConfig";

function CountdownUnit({ value, label }: { value: number; label: string }) {
  const padded = String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center">
      <div className="grid h-16 w-16 place-items-center rounded-xl bg-primary font-display text-3xl tabular-nums text-primary-foreground shadow-editorial-yellow sm:h-20 sm:w-20 sm:text-4xl">
        {padded}
      </div>
      <span className="mt-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground sm:text-xs">
        {label}
      </span>
    </div>
  );
}

export function Hero() {
  const { construction } = constructionConfig;
  const time = useCountdown(construction.eventStart, construction.eventEnd);
  const vibrate = useVibrate();
  const typewriterText = useTypewriter(construction.heroPhrase, 35, 1200);
  const sectionRef = React.useRef<HTMLElement>(null);

  // Parallax sutil al hacer scroll dentro del hero
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const scrollToChecklist = () => {
    vibrate(15);
    document.getElementById("checklist")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToStart = () => {
    vibrate(15);
    document.getElementById("que-vas-a-vivir")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-blueprint pt-24 pb-16 text-white"
    >
      {/* Imagen de fondo con overlay + parallax */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <img
          src={construction.heroImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/85 via-primary/70 to-primary/90" />
      </motion.div>

      {/* Formas editoriales de fondo */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <motion.div
          className="absolute -right-20 -top-10 h-72 w-72 rounded-full bg-accent/30 blur-2xl"
          animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -left-16 bottom-10 h-64 w-64 rounded-full bg-celeste/20 blur-2xl"
          style={{ backgroundColor: "oklch(0.72 0.13 220 / 0.25)" }}
          animate={{ y: [0, 18, 0], x: [0, -8, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Cinta diagonal — detrás del contenido con blend mode sutil */}
        <div
          className="tape-stripe pointer-events-none absolute -left-10 top-1/4 h-5 w-[140%] -rotate-6 opacity-20 mix-blend-overlay sm:h-7"
          aria-hidden="true"
        />
        <div
          className="tape-stripe pointer-events-none absolute -left-10 bottom-16 h-5 w-[140%] rotate-3 opacity-15 mix-blend-overlay sm:h-7"
          aria-hidden="true"
        />
        {/* Números grandes de fondo */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 font-display text-[28vw] leading-none text-white/5 sm:text-[18vw]">
          {construction.housingCount}
        </div>
      </div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative mx-auto w-full max-w-6xl px-4 sm:px-6"
      >
        <div className="max-w-4xl">
          {/* Etiqueta superior */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 flex flex-wrap items-center gap-2"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-black">
              <MapPin className="h-3.5 w-3.5" />
              {construction.barrioName} · {construction.sede}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm">
              <CalendarDays className="h-3.5 w-3.5" />
              {construction.subtitle}
            </span>
          </motion.div>

          {/* Título principal */}
          <h1 className="font-display text-[15vw] uppercase leading-[0.85] tracking-tight sm:text-7xl md:text-8xl lg:text-9xl">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Construcción
            </motion.span>
            <motion.span
              className="block text-accent"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              Colectiva
            </motion.span>
            <motion.span
              className="block text-[10vw] sm:text-5xl md:text-6xl lg:text-7xl"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Las Lagunas
            </motion.span>
          </h1>

          {/* Frase emocional */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-6 max-w-xl text-lg font-medium text-white/90 sm:text-xl"
          >
            {construction.slogan}
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-2 flex items-center gap-1 text-sm italic text-accent/90 sm:text-base"
          >
            <span>{typewriterText.displayed}</span>
            {!typewriterText.done && typewriterText.started && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.6, repeat: Infinity }}
                className="inline-block h-4 w-0.5 bg-accent"
                aria-hidden="true"
              />
            )}
          </motion.div>

          {/* Cuenta regresiva */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85 }}
            className="mt-8"
          >
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-white/70">
              {time.phase === "before"
                ? "Falta para la construcción"
                : time.phase === "during"
                  ? "¡Estamos construyendo!"
                  : "Construcción finalizada 💙"}
            </p>
            {time.phase === "before" && (
            <div className="flex items-center gap-3 sm:gap-4">
              <CountdownUnit value={time.days} label="Días" />
              <span className="font-display text-3xl text-accent sm:text-4xl">:</span>
              <CountdownUnit value={time.hours} label="Horas" />
              <span className="font-display text-3xl text-accent sm:text-4xl">:</span>
              <CountdownUnit value={time.minutes} label="Min" />
              <span className="font-display text-3xl text-accent sm:text-4xl">:</span>
              <CountdownUnit value={time.seconds} label="Seg" />
            </div>
            )}
          </motion.div>

          {/* Botones */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Button
              size="lg"
              onClick={scrollToStart}
              className="group h-12 rounded-xl bg-accent px-6 text-base font-bold text-black hover:bg-accent/90"
            >
              <Hammer className="mr-2 h-5 w-5 transition-transform group-hover:rotate-12" />
              Prepararme para la construcción
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={scrollToChecklist}
              className="h-12 rounded-xl border-2 border-white/40 bg-white/5 px-6 text-base font-bold text-white backdrop-blur-sm hover:bg-white/15"
            >
              <PackageCheck className="mr-2 h-5 w-5" />
              Ver qué tengo que llevar
            </Button>
          </motion.div>

          {/* CTA secundario: credencial + indicador de duración */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.6 }}
            className="mt-4 flex flex-wrap items-center gap-3"
          >
            <button
              onClick={() => {
                vibrate(15);
                document.getElementById("compromiso")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
            >
              <BadgeCheck className="h-4 w-4" />
              Generar mi credencial →
            </button>
            <span className="hidden text-white/30 sm:inline">·</span>
            <span className="inline-flex items-center gap-1.5 text-xs text-white/50">
              <Clock className="h-3.5 w-3.5" />
              17 secciones · ~10 min de lectura
            </span>
          </motion.div>

          {/* Stats animadas */}
          <HeroStats />
        </div>
      </motion.div>

      {/* Indicador de scroll */}
      <motion.button
        onClick={() =>
          document.getElementById("que-vas-a-vivir")?.scrollIntoView({ behavior: "smooth" })
        }
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10 text-white/70 hover:text-white"
        aria-label="Bajar a la siguiente sección"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1"
        >
          <span className="text-[10px] font-bold uppercase tracking-widest">Scroll</span>
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.button>

      {/* Ticker inferior — banda editorial animada */}
      <div
        className="absolute inset-x-0 bottom-0 overflow-hidden border-t-2 border-accent/40 bg-primary/30 py-2 backdrop-blur-sm"
        aria-hidden="true"
      >
        <div className="animate-ticker flex w-max items-center gap-6 whitespace-nowrap font-display text-xs uppercase tracking-widest text-white/80">
          {Array.from({ length: 2 }).map((_, dup) => (
            <span key={dup} className="flex items-center gap-6">
              <span>✊ Construcción Colectiva</span>
              <span className="text-accent">●</span>
              <span>Las Lagunas · Salta</span>
              <span className="text-accent">●</span>
              <span>14 · 15 · 16 agosto 2026</span>
              <span className="text-accent">●</span>
              <span>{construction.housingCount} viviendas</span>
              <span className="text-accent">●</span>
              <span>Trabajamos a la par</span>
              <span className="text-accent">●</span>
              <span>Vivienda digna</span>
              <span className="text-accent">●</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
