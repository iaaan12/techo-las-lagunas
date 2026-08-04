"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Gamepad2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionShell, Reveal } from "@/components/section-block";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useVibrate } from "@/hooks/use-vibrate";

const DISMISS_KEY = "techo:minigame-invitation-dismissed:v1";

export function MinigameAccessCard() {
  const [dismissed, setDismissed] = useLocalStorage<boolean>(DISMISS_KEY, false);
  const vibrate = useVibrate();

  if (dismissed) return null;

  return (
    <SectionShell id="minijuego" className="bg-muted/30">
      <Reveal className="mx-auto max-w-2xl">
        <div className="relative overflow-hidden rounded-3xl border-2 border-primary/20 bg-card p-6 shadow-sm sm:p-8">
          {/* Decoración de fondo */}
          <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/5" />
          <div className="pointer-events-none absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-accent/10" />

          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                <Gamepad2 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-xl uppercase leading-tight text-foreground sm:text-2xl">
                  ¿Tenés unos minutos?
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Jugá a &ldquo;Construí tu historia&rdquo;: una experiencia ficticia donde
                  tomás decisiones de voluntariado. Tu partida se guarda automáticamente en
                  este dispositivo.
                </p>
                <p className="mt-1 text-xs italic text-muted-foreground/70">
                  Experiencia ficticia para entretener. Las actividades reales se desarrollan
                  con acompañamiento de cada sede.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-col gap-2 sm:items-end">
              <Link
                href="/minijuego"
                onClick={() => vibrate(15)}
                className="group flex h-12 items-center justify-center gap-2 rounded-xl bg-accent px-6 text-sm font-bold text-black transition-colors hover:bg-accent/90"
              >
                Jugar ahora
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <button
                onClick={() => {
                  vibrate(10);
                  setDismissed(true);
                }}
                className="text-xs text-muted-foreground underline-offset-2 hover:underline"
              >
                Ahora no
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}
