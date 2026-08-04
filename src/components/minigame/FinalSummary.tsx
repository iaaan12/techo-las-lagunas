"use client";

/**
 * FinalSummary — Pantalla de cierre del juego.
 *
 * - Resumen visual: nombre, progresión de roles, stat destacada,
 *   logros, decisión clave, estilo de liderazgo y frase final.
 * - 3 estilos visuales para la tarjeta descargable (blueprint / celebración / minimal).
 * - Botones: Descargar PNG, Compartir, Nueva trayectoria, Volver a la guía.
 * - Tono celebratorio pero comedido.
 */

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { toPng } from "html-to-image";
import {
  Download,
  Share2,
  RotateCcw,
  ArrowLeft,
  Trophy,
  Sparkles,
  ChevronRight,
  Check,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { DynamicIcon } from "@/components/dynamic-icon";
import type {
  FinalSummary as FinalSummaryData,
  GameSession,
  Role,
} from "@/types/minigame";
import {
  ROLE_BY_ID,
  getStartingRole,
} from "@/data/minigame/roles";
import { ACHIEVEMENT_BY_ID } from "@/data/minigame/achievements";
import { QUICK_EVENTS } from "@/data/minigame/quickEvents";
import { CAREER_EVENTS } from "@/data/minigame/careerEvents";
import { LEADERSHIP_STYLE_LABELS } from "@/lib/minigame/engine";
import { AchievementCard } from "./AchievementCard";
import { STAT_LABELS } from "./constants";

const ALL_EVENTS = [...QUICK_EVENTS, ...CAREER_EVENTS];

type CardStyleId = "blueprint" | "celebration" | "minimal";

const CARD_STYLES: {
  id: CardStyleId;
  label: string;
  description: string;
}[] = [
  {
    id: "blueprint",
    label: "Blueprint",
    description: "Fondo azul obra, acentos amarillos.",
  },
  {
    id: "celebration",
    label: "Celebración",
    description: "Fondo amarillo vibrante, texto azul.",
  },
  {
    id: "minimal",
    label: "Minimal",
    description: "Fondo claro, tipografía limpia.",
  },
];

export interface FinalSummaryProps {
  /** Resumen calculado por el engine. */
  summary: FinalSummaryData;
  /** Sesión finalizada (para acceder al personaje). */
  session: GameSession;
  /** Callback para empezar de nuevo. */
  onReset: () => void;
  /** Callback para volver a la guía (link a /). */
  onBackToGuide: () => void;
  /** Clase extra. */
  className?: string;
}

export function FinalSummary({
  summary,
  session,
  onReset,
  onBackToGuide,
  className,
}: FinalSummaryProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = React.useRef<HTMLDivElement>(null);
  const [cardStyle, setCardStyle] = React.useState<CardStyleId>("blueprint");
  const [downloading, setDownloading] = React.useState(false);
  const [shareStatus, setShareStatus] = React.useState<"idle" | "ok" | "err">(
    "idle",
  );

  /* ---------- Derived data ---------- */
  const player = session.player;
  const startingRole: Role = getStartingRole(player.startingArea);
  const finalRole: Role | null = summary.roleProgression.length > 0
    ? ROLE_BY_ID[summary.roleProgression[summary.roleProgression.length - 1]] ?? null
    : null;

  const topStatLabel = STAT_LABELS[summary.topStat];
  const topStatValue = player.stats[summary.topStat];
  const leadershipLabel = LEADERSHIP_STYLE_LABELS[summary.leadershipStyle];

  const keyDecisionEvent = React.useMemo(() => {
    return ALL_EVENTS.find((e) => e.id === summary.keyDecision) ?? null;
  }, [summary.keyDecision]);

  const unlockedAchievements = React.useMemo(() => {
    return summary.achievements
      .map((id) => ACHIEVEMENT_BY_ID[id])
      .filter((a): a is NonNullable<typeof a> => Boolean(a));
  }, [summary.achievements]);

  /* ---------- Download PNG ---------- */
  const handleDownload = React.useCallback(async () => {
    if (!cardRef.current) return;
    setDownloading(true);
    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#ffffff",
      });
      const link = document.createElement("a");
      const safeName = player.name.replace(/[^a-zA-Z0-9-_]/g, "_") || "voluntarix";
      link.download = `techo-trayectoria-${safeName}.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      // Silencioso: en entorno restringido puede fallar.
    } finally {
      setDownloading(false);
    }
  }, [player.name]);

  /* ---------- Share ---------- */
  const handleShare = React.useCallback(async () => {
    const text = `Jugué "Construí tu historia" de TECHO y terminé con estilo "${leadershipLabel}". Mi stat destacada fue ${topStatLabel} (${topStatValue}). ${summary.finalPhrase}`;
    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({
          title: "Mi trayectoria en TECHO",
          text,
        });
        setShareStatus("ok");
      } else if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        setShareStatus("ok");
      } else {
        setShareStatus("err");
      }
    } catch {
      setShareStatus("err");
    }
    window.setTimeout(() => setShareStatus("idle"), 2500);
  }, [leadershipLabel, topStatLabel, topStatValue, summary.finalPhrase]);

  /* ---------- Card style classes ---------- */
  const cardStyleClasses: Record<CardStyleId, string> = {
    blueprint: "bg-blueprint text-white",
    celebration: "bg-accent text-accent-foreground",
    minimal: "bg-card text-card-foreground border border-border",
  };
  const cardAccentClasses: Record<CardStyleId, string> = {
    blueprint: "text-accent",
    celebration: "text-primary",
    minimal: "text-primary",
  };
  const cardSubtleClasses: Record<CardStyleId, string> = {
    blueprint: "text-white/70",
    celebration: "text-accent-foreground/70",
    minimal: "text-muted-foreground",
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn("flex flex-col gap-5", className)}
    >
      {/* Header */}
      <header className="flex flex-col gap-1.5 text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          Cierre de tu trayectoria
        </p>
        <h2 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
          ¡Listo, {player.name}!
        </h2>
        <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">
          Este es tu recorrido en la Construcción Colectiva Las Lagunas. Una
          experiencia ficticia para entretener y aprender.
        </p>
      </header>

      {/* ===== Downloadable card ===== */}
      <div className="flex flex-col gap-3">
        {/* Style picker */}
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-muted-foreground">
            Estilo de la tarjeta
          </span>
          <div className="grid grid-cols-3 gap-2">
            {CARD_STYLES.map((style) => {
              const selected = cardStyle === style.id;
              return (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => setCardStyle(style.id)}
                  aria-pressed={selected}
                  aria-label={`${style.label}. ${style.description}`}
                  className={cn(
                    "flex min-h-[44px] flex-col items-start justify-center rounded-lg border px-2.5 py-2 text-left transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    selected
                      ? "border-primary bg-primary/5 ring-1 ring-primary"
                      : "border-border bg-card hover:bg-accent/30",
                  )}
                >
                  <span className="text-xs font-semibold leading-tight">
                    {style.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* The card itself */}
        <div className="overflow-hidden rounded-xl shadow-sm">
          <div
            ref={cardRef}
            className={cn(
              "flex flex-col gap-4 p-5 sm:p-6",
              cardStyleClasses[cardStyle],
            )}
          >
            {/* Top: badge + name */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Sparkles
                  className={cn("size-4", cardAccentClasses[cardStyle])}
                  aria-hidden="true"
                />
                <span
                  className={cn(
                    "text-[10px] font-semibold uppercase tracking-widest",
                    cardSubtleClasses[cardStyle],
                  )}
                >
                  TECHO · Construí tu historia
                </span>
              </div>
              <span
                className={cn(
                  "rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase",
                  cardStyle === "blueprint"
                    ? "border-white/20 bg-white/10 text-white"
                    : cardStyle === "celebration"
                      ? "border-primary/30 bg-primary/10 text-primary"
                      : "border-border bg-muted text-muted-foreground",
                )}
              >
                {session.mode === "quick" ? "Partida rápida" : "Trayectoria"}
              </span>
            </div>

            {/* Name + leadership */}
            <div className="flex flex-col gap-1">
              <h3 className="font-display text-3xl leading-none sm:text-4xl">
                {player.name}
              </h3>
              <p
                className={cn(
                  "text-sm font-medium",
                  cardAccentClasses[cardStyle],
                )}
              >
                {leadershipLabel}
              </p>
            </div>

            {/* Role progression */}
            <div className="flex flex-col gap-1">
              <span
                className={cn(
                  "text-[10px] font-semibold uppercase tracking-wider",
                  cardSubtleClasses[cardStyle],
                )}
              >
                Progresión de roles
              </span>
              <div className="flex flex-wrap items-center gap-1.5 text-sm">
                <span className="font-semibold">{startingRole.name}</span>
                {finalRole && finalRole.id !== startingRole.id && (
                  <>
                    <ChevronRight
                      className={cn("size-3.5", cardSubtleClasses[cardStyle])}
                      aria-hidden="true"
                    />
                    <span className="font-semibold">{finalRole.name}</span>
                  </>
                )}
              </div>
            </div>

            {/* Top stat + achievements count */}
            <div className="grid grid-cols-2 gap-3">
              <div
                className={cn(
                  "flex flex-col gap-0.5 rounded-lg p-2.5",
                  cardStyle === "blueprint"
                    ? "bg-white/10"
                    : cardStyle === "celebration"
                      ? "bg-primary/10"
                      : "bg-muted",
                )}
              >
                <span
                  className={cn(
                    "text-[10px] font-semibold uppercase tracking-wider",
                    cardSubtleClasses[cardStyle],
                  )}
                >
                  Stat destacada
                </span>
                <span className="font-display text-xl leading-none">
                  {topStatLabel}
                </span>
                <span
                  className={cn(
                    "text-xs font-mono tabular-nums",
                    cardSubtleClasses[cardStyle],
                  )}
                >
                  {topStatValue}/100
                </span>
              </div>
              <div
                className={cn(
                  "flex flex-col gap-0.5 rounded-lg p-2.5",
                  cardStyle === "blueprint"
                    ? "bg-white/10"
                    : cardStyle === "celebration"
                      ? "bg-primary/10"
                      : "bg-muted",
                )}
              >
                <span
                  className={cn(
                    "text-[10px] font-semibold uppercase tracking-wider",
                    cardSubtleClasses[cardStyle],
                  )}
                >
                  Logros
                </span>
                <span className="font-display text-xl leading-none">
                  {unlockedAchievements.length}
                </span>
                <span
                  className={cn(
                    "text-xs",
                    cardSubtleClasses[cardStyle],
                  )}
                >
                  desbloqueados
                </span>
              </div>
            </div>

            {/* Final phrase */}
            <p
              className={cn(
                "border-t pt-3 text-sm leading-relaxed",
                cardStyle === "blueprint"
                  ? "border-white/15"
                  : cardStyle === "celebration"
                    ? "border-primary/15"
                    : "border-border",
              )}
            >
              {summary.finalPhrase}
            </p>
          </div>
        </div>

        {/* Action buttons for the card */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className="h-11"
          >
            <Download className="size-4" aria-hidden="true" />
            {downloading ? "Generando..." : "Descargar PNG"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={handleShare}
            className="h-11"
          >
            {shareStatus === "ok" ? (
              <>
                <Check className="size-4" aria-hidden="true" />
                Copiado
              </>
            ) : (
              <>
                <Share2 className="size-4" aria-hidden="true" />
                Compartir
              </>
            )}
          </Button>
        </div>
      </div>

      {/* ===== Detailed breakdown ===== */}
      <section className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 shadow-sm">
        <h3 className="font-display text-lg leading-tight text-foreground">
          Tu recorrido en detalle
        </h3>

        {/* Key decision */}
        {keyDecisionEvent && (
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Decisión clave
            </span>
            <p className="text-sm leading-snug text-foreground">
              {keyDecisionEvent.title}
            </p>
          </div>
        )}

        {/* Leadership style */}
        <div className="flex flex-col gap-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Estilo de liderazgo
          </span>
          <p className="text-sm leading-snug text-foreground">
            {leadershipLabel}
          </p>
        </div>

        {/* Achievements list */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-1.5">
            <Trophy className="size-4 text-primary" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Logros ({unlockedAchievements.length})
            </span>
          </div>
          {unlockedAchievements.length > 0 ? (
            <div className="flex flex-col gap-2">
              {unlockedAchievements.map((ach) => (
                <AchievementCard
                  key={ach.id}
                  achievement={ach}
                  unlocked
                  compact
                />
              ))}
            </div>
          ) : (
            <p className="text-sm italic text-muted-foreground">
              Esta vez no desbloqueaste logros. ¡La próxima suma más!
            </p>
          )}
        </div>
      </section>

      {/* ===== Bottom actions ===== */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <Button
          type="button"
          size="lg"
          onClick={onReset}
          className="h-12 text-base font-semibold"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Nueva trayectoria
        </Button>
        <Button
          type="button"
          size="lg"
          variant="outline"
          onClick={onBackToGuide}
          className="h-12 text-base font-semibold"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Volver a la guía
        </Button>
      </div>
    </motion.div>
  );
}
