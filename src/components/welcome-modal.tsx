"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  X, Hammer, Users, Shield, Heart, ArrowRight, Check, MapPin, Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogContent, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import { constructionConfig } from "@/data/constructionConfig";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useVibrate } from "@/hooks/use-vibrate";

interface Step {
  icon: LucideIcon;
  title: string;
  text: string;
  color: string;
  /** Si el fondo es claro (amarillo), usar texto negro */
  isLight?: boolean;
}

const STEPS: Step[] = [
  {
    icon: Hammer,
    title: "Vas a construir",
    text: "Tres días levantando viviendas de emergencia junto a las familias del barrio Las Lagunas. No hace falta experiencia.",
    color: "#1B3A8C",
  },
  {
    icon: Users,
    title: "En colectivo",
    text: "Trabajás en una cuadrilla con un Jefx de Cuadrilla y Monitorxs que te enseñan todo. Nadie queda solx.",
    color: "#F5B800",
    isLight: true,
  },
  {
    icon: Shield,
    title: "Con cuidado",
    text: "Hay normas de seguridad y convivencia que existen para cuidarnos entre todes. Esta guía te las explica.",
    color: "#0EA5E9",
  },
  {
    icon: Heart,
    title: "A la par",
    text: "No venimos a ayudar. Venimos a construir junto a las familias. Compartimos el territorio y el saber.",
    color: "#10B981",
  },
];

export function WelcomeModal() {
  const [seen, setSeen] = useLocalStorage<boolean>(
    "techo-las-lagunas-welcomed-v1",
    false
  );
  const [open, setOpen] = React.useState(false);
  const [step, setStep] = React.useState(0);
  const vibrate = useVibrate();
  const { construction } = constructionConfig;

  React.useEffect(() => {
    if (!seen) {
      // Retrasar a 3.5s para no bloquear el hero inmediatamente
      const t = setTimeout(() => setOpen(true), 3500);
      return () => clearTimeout(t);
    }
  }, [seen]);

  const close = () => {
    vibrate(15);
    setSeen(true);
    setOpen(false);
    setStep(0);
  };

  const next = () => {
    vibrate(10);
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      close();
    }
  };

  const current = STEPS[step];
  const StepIcon = current.icon;
  const textColorClass = current.isLight ? "text-black" : "text-white";
  const subTextOpacity = current.isLight ? "text-black/70" : "text-white/70";
  const subTextBoldOpacity = current.isLight ? "text-black/80" : "text-white/80";

  return (
    <Dialog open={open} onOpenChange={(o) => !o && close()}>
      <DialogContent className="max-w-md overflow-hidden border-2 border-primary p-0 sm:rounded-3xl">
        <DialogTitle className="sr-only">Bienvenida a la guía</DialogTitle>
        <DialogDescription className="sr-only">
          Onboarding de 4 pasos para preparar al voluntariado nuevo.
        </DialogDescription>

        {/* Header con color dinámico — texto adaptado para contraste WCAG AA */}
        <div
          className={`relative overflow-hidden p-6 transition-colors duration-500 ${textColorClass}`}
          style={{ backgroundColor: current.color }}
        >
          <button
            onClick={close}
            aria-label="Cerrar"
            className={`absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-white/20 transition-colors hover:bg-white/30 ${textColorClass}`}
          >
            <X className="h-4 w-4" />
          </button>

          {/* Patrón de fondo */}
          <div
            className="pointer-events-none absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, currentColor 0, currentColor 1px, transparent 1px, transparent 12px)",
            }}
            aria-hidden="true"
          />

          <div className="relative">
            <div className={`mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${subTextBoldOpacity}`}>
              <MapPin className="h-3.5 w-3.5" />
              {construction.barrioName} · {construction.sede}
            </div>
            <div className={`mb-4 flex items-center gap-1.5 text-xs ${subTextOpacity}`}>
              <Calendar className="h-3.5 w-3.5" />
              {construction.subtitle}
            </div>

            <motion.div
              key={step}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="grid h-16 w-16 place-items-center rounded-2xl bg-white/20 backdrop-blur-sm"
            >
              <StepIcon className="h-8 w-8" />
            </motion.div>

            <h2 className="mt-3 font-display text-3xl uppercase leading-none">
              {current.title}
            </h2>
          </div>
        </div>

        {/* Cuerpo */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            <motion.p
              key={step}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="text-base leading-relaxed text-foreground"
            >
              {current.text}
            </motion.p>
          </AnimatePresence>

          {/* Indicador de pasos */}
          <div className="mt-6 flex items-center gap-1.5">
            {STEPS.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  vibrate(8);
                  setStep(i);
                }}
                aria-label={`Ir al paso ${i + 1}`}
                className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted"
              >
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: current.color }}
                  initial={false}
                  animate={{ width: i <= step ? "100%" : "0%" }}
                  transition={{ duration: 0.3 }}
                />
              </button>
            ))}
          </div>

          {/* Botones */}
          <div className="mt-6 flex items-center justify-between gap-3">
            <button
              onClick={close}
              className="grid h-11 min-w-[140px] place-items-center rounded-lg text-xs font-medium text-muted-foreground underline-offset-2 transition-colors hover:bg-muted hover:text-foreground hover:underline"
            >
              Saltar introducción
            </button>
            <Button
              onClick={next}
              className={`h-11 px-5 ${current.isLight ? "text-black" : "text-white"}`}
              style={{ backgroundColor: current.color }}
            >
              {step === STEPS.length - 1 ? (
                <>
                  <Check className="mr-1.5 h-4 w-4" /> Empezar
                </>
              ) : (
                <>
                  Siguiente <ArrowRight className="ml-1.5 h-4 w-4" />
                </>
              )}
            </Button>
          </div>

          <p className="mt-4 text-center text-[11px] text-muted-foreground">
            Paso {step + 1} de {STEPS.length}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
