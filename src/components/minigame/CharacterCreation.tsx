"use client";

/**
 * CharacterCreation — Pantalla de creación del personaje.
 *
 * - Nombre (opcional, default "Voluntarix").
 * - Pronombres (opcional, default "elle").
 * - Selector de área inicial: 4 cards con ícono, nombre y descripción.
 * - Botón "Comenzar".
 * - Tono cálido y divertido, voseo argentino + lenguaje inclusivo con "x".
 */

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DynamicIcon } from "@/components/dynamic-icon";
import type { CareerTrack, Pronouns } from "@/types/minigame";
import { CAREER_TRACKS } from "@/data/minigame/roles";
import { PRONOUN_LABELS } from "./constants";

export interface CharacterCreationProps {
  /** Modo de juego (afecta el copy del botón). */
  mode: "quick" | "career";
  /** Callback al iniciar la sesión. */
  onStart: (params: {
    name: string;
    pronouns: Pronouns;
    startingArea: CareerTrack;
  }) => void;
  /** Clase extra. */
  className?: string;
}

const PRONOUN_OPTIONS: Pronouns[] = ["elle", "ella", "él"];

export function CharacterCreation({
  mode,
  onStart,
  className,
}: CharacterCreationProps) {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = React.useState("");
  const [pronouns, setPronouns] = React.useState<Pronouns>("elle");
  const [startingArea, setStartingArea] = React.useState<CareerTrack | null>(
    null,
  );

  const canStart = startingArea !== null;

  const handleSubmit = React.useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!canStart || !startingArea) return;
      onStart({
        name: name.trim() || "Voluntarix",
        pronouns,
        startingArea,
      });
    },
    [canStart, startingArea, name, pronouns, onStart],
  );

  const ctaLabel =
    mode === "quick" ? "Arrancar partida rápida" : "Empezar mi trayectoria";

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn("flex flex-col gap-6", className)}
      aria-label="Creación de personaje"
    >
      {/* Saludo inicial */}
      <header className="flex flex-col gap-1.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          Paso 1 de 1 · Tu personaje
        </p>
        <h2 className="font-display text-2xl leading-tight text-foreground sm:text-3xl">
          ¡Bienvenidx al barrio!
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Antes de arrancar, contanos un poco sobre vos. Todo es ficticio y
          local: lo que pongas acá no se compparte con nadie más.
        </p>
      </header>

      {/* Nombre */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="char-name" className="text-sm font-medium">
          ¿Cómo te llamás?{" "}
          <span className="text-xs font-normal text-muted-foreground">
            (opcional)
          </span>
        </Label>
        <Input
          id="char-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Voluntarix"
          maxLength={30}
          autoComplete="off"
          className="h-11"
          aria-describedby="char-name-help"
        />
        <p id="char-name-help" className="text-xs text-muted-foreground">
          Si lo dejás vacío, te ponemos "Voluntarix".
        </p>
      </div>

      {/* Pronombres */}
      <fieldset className="flex flex-col gap-1.5">
        <legend className="mb-1 text-sm font-medium">
          Pronombres{" "}
          <span className="text-xs font-normal text-muted-foreground">
            (opcional)
          </span>
        </legend>
        <div
          className="grid grid-cols-3 gap-2"
          role="radiogroup"
          aria-label="Pronombres"
        >
          {PRONOUN_OPTIONS.map((p) => {
            const selected = pronouns === p;
            return (
              <button
                key={p}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setPronouns(p)}
                className={cn(
                  "flex min-h-[44px] items-center justify-center rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:bg-accent/50",
                )}
              >
                {PRONOUN_LABELS[p]}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Área inicial */}
      <fieldset className="flex flex-col gap-2">
        <legend className="text-sm font-medium">
          ¿Por dónde querés arrancar?{" "}
          <span className="text-xs font-normal text-muted-foreground">
            (obligatorio)
          </span>
        </legend>
        <p className="text-xs text-muted-foreground">
          Cada área tiene su propio recorrido. No te preocupes: después podés
          sumar roles de otras áreas también.
        </p>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {CAREER_TRACKS.map((track) => {
            const selected = startingArea === track.id;
            return (
              <motion.button
                key={track.id}
                type="button"
                onClick={() => setStartingArea(track.id)}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.01 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                aria-pressed={selected}
                aria-label={`Área: ${track.label}. ${track.description}`}
                className={cn(
                  "flex min-h-[88px] items-start gap-3 rounded-lg border p-3 text-left transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  selected
                    ? "border-primary bg-primary/5 ring-1 ring-primary"
                    : "border-border bg-card hover:border-primary/50 hover:bg-accent/30",
                )}
              >
                <div
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-md border",
                    selected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-muted text-muted-foreground",
                  )}
                >
                  <DynamicIcon name={track.emoji} className="size-5" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-sm font-semibold leading-tight text-foreground">
                    {track.label}
                  </span>
                  <span className="text-xs leading-snug text-muted-foreground">
                    {track.description}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </fieldset>

      {/* Submit */}
      <Button
        type="submit"
        size="lg"
        disabled={!canStart}
        className="h-12 w-full text-base font-semibold"
      >
        {ctaLabel}
      </Button>
    </motion.form>
  );
}
