/**
 * Constantes y helpers compartidos para los componentes del minijuego.
 * Lenguaje: voseo argentino + lenguaje inclusivo con "x".
 */

import type {
  AchievementRarity,
  ChapterId,
  EventCondition,
  EventOption,
  OutcomeType,
  PlayerStatKey,
  Pronouns,
} from "@/types/minigame";
import { ROLE_BY_ID } from "@/data/minigame/roles";
import { ACHIEVEMENT_BY_ID } from "@/data/minigame/achievements";

/** Etiquetas legibles para cada estadística. */
export const STAT_LABELS: Record<PlayerStatKey, string> = {
  experiencia: "Experiencia",
  liderazgo: "Liderazgo",
  trabajoEquipo: "Trabajo en equipo",
  organizacion: "Organización",
  comunicacion: "Comunicación",
  vinculoTerritorial: "Vínculo territorial",
  energia: "Energía",
  confianzaEquipo: "Confianza equipo",
};

/** Descripciones cortas para cada estadística (tooltip/aria). */
export const STAT_DESCRIPTIONS: Record<PlayerStatKey, string> = {
  experiencia: "Lo que fuiste aprendiendo en la obra.",
  liderazgo: "Cuánto te siguen o te consultan.",
  trabajoEquipo: "Cómo coordinás con tu cuadrilla.",
  organizacion: "Planificar, anticipar, registrar.",
  comunicacion: "Escuchar y hacerse entender.",
  vinculoTerritorial: "Cercanía con las familias y el barrio.",
  energia: "Tu batería física y anímica.",
  confianzaEquipo: "Cuánto confía el equipo en vos.",
};

/** Etiquetas legibles para cada capítulo. */
export const CHAPTER_LABELS: Record<ChapterId | 0, string> = {
  0: "Partida rápida",
  1: "Capítulo 1 · Primer acercamiento",
  2: "Capítulo 2 · Preparación",
  3: "Capítulo 3 · Construcción",
  4: "Capítulo 4 · Seguimiento",
};

/** Etiquetas cortas para cada capítulo (para badges). */
export const CHAPTER_SHORT: Record<ChapterId | 0, string> = {
  0: "Rápida",
  1: "Cap. 1",
  2: "Cap. 2",
  3: "Cap. 3",
  4: "Cap. 4",
};

/** Etiquetas legibles para los pronombres. */
export const PRONOUN_LABELS: Record<Pronouns, string> = {
  elle: "Elle",
  ella: "Ella",
  él: "Él",
};

/** Colores de rareza de logros (Tailwind classes). */
export const RARITY_STYLES: Record<
  AchievementRarity,
  { label: string; badge: string; ring: string; icon: string; glow: string }
> = {
  comun: {
    label: "Común",
    badge: "bg-muted text-muted-foreground border-border",
    ring: "ring-border",
    icon: "text-muted-foreground",
    glow: "",
  },
  especial: {
    label: "Especial",
    badge: "bg-primary/10 text-primary border-primary/30",
    ring: "ring-primary/30",
    icon: "text-primary",
    glow: "",
  },
  destacado: {
    label: "Destacado",
    badge: "bg-accent text-accent-foreground border-accent/50",
    ring: "ring-accent/50",
    icon: "text-accent-foreground",
    glow: "shadow-[0_0_0_3px_oklch(0.83_0.18_88/0.15)]",
  },
  extraordinario: {
    label: "Extraordinario",
    badge:
      "bg-purple-100 text-purple-800 border-purple-300 dark:bg-purple-900/40 dark:text-purple-200 dark:border-purple-700",
    ring: "ring-purple-400/50",
    icon: "text-purple-700 dark:text-purple-300",
    glow: "shadow-[0_0_24px_-4px_oklch(0.6_0.2_300/0.4)]",
  },
};

/** Colores por tipo de resultado (outcome). */
export const OUTCOME_STYLES: Record<
  OutcomeType,
  { label: string; bg: string; border: string; text: string; icon: string }
> = {
  positive: {
    label: "Positivo",
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
    border: "border-emerald-300 dark:border-emerald-800",
    text: "text-emerald-800 dark:text-emerald-200",
    icon: "text-emerald-600 dark:text-emerald-400",
  },
  negative: {
    label: "Difícil",
    bg: "bg-rose-50 dark:bg-rose-950/30",
    border: "border-rose-300 dark:border-rose-800",
    text: "text-rose-800 dark:text-rose-200",
    icon: "text-rose-600 dark:text-rose-400",
  },
  neutral: {
    label: "Neutro",
    bg: "bg-muted",
    border: "border-border",
    text: "text-muted-foreground",
    icon: "text-muted-foreground",
  },
  mixed: {
    label: "Mixto",
    bg: "bg-amber-50 dark:bg-amber-950/30",
    border: "border-amber-300 dark:border-amber-800",
    text: "text-amber-800 dark:text-amber-200",
    icon: "text-amber-600 dark:text-amber-400",
  },
};

/** Nivel de riesgo derivado del outcome de una opción. */
export type RiskLevel = "bajo" | "medio" | "alto";

/**
 * Calcula el nivel de riesgo de una opción en base a su outcome.
 * - Si tiene outcomes ponderados, mira el peor tipo posible.
 * - Si es fijo, mira su tipo.
 * Devuelve null si no aplica mostrar riesgo (por ejemplo, puro positivo).
 */
export function getRiskLevel(option: EventOption): RiskLevel | null {
  let worst: OutcomeType = "positive";
  if (Array.isArray(option.outcome)) {
    const types = option.outcome.map((o) => o.outcome.type);
    if (types.includes("negative")) worst = "negative";
    else if (types.includes("mixed")) worst = "mixed";
    else if (types.includes("neutral")) worst = "neutral";
    else worst = "positive";
  } else {
    worst = option.outcome.type;
  }

  switch (worst) {
    case "negative":
      return "alto";
    case "mixed":
      return "medio";
    case "neutral":
      return "medio";
    case "positive":
      return null; // No mostramos "bajo" para no ensuciar la UI.
  }
}

/** Etiquetas legibles para el nivel de riesgo. */
export const RISK_LABELS: Record<RiskLevel, string> = {
  bajo: "Riesgo bajo",
  medio: "Riesgo medio",
  alto: "Riesgo alto",
};

/** Estilos (Tailwind) para cada nivel de riesgo. */
export const RISK_STYLES: Record<RiskLevel, string> = {
  bajo: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200",
  medio: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200",
  alto: "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200",
};

/** Devuelve un color (Tailwind) según el valor de una stat (0-100). */
export function getStatColor(value: number): string {
  if (value < 30) return "bg-rose-500";
  if (value <= 60) return "bg-amber-500";
  return "bg-emerald-500";
}

/** Devuelve un color de texto suave según el valor de una stat. */
export function getStatTextColor(value: number): string {
  if (value < 30) return "text-rose-600 dark:text-rose-400";
  if (value <= 60) return "text-amber-600 dark:text-amber-400";
  return "text-emerald-600 dark:text-emerald-400";
}

/** Lista ordenada de las 8 stats para iterar de forma consistente. */
export const STAT_ORDER: PlayerStatKey[] = [
  "energia",
  "experiencia",
  "liderazgo",
  "trabajoEquipo",
  "organizacion",
  "comunicacion",
  "vinculoTerritorial",
  "confianzaEquipo",
];

/* ============================================================
 * EXPLICACIONES DE CONDICIONES (locked options)
 * ============================================================ */

/**
 * Devuelve un texto legible y amigable para una condición no cumplida.
 * Ej: { type: "stat_min", stat: "organizacion", value: 60 } →
 *     "Necesitás 60 de Organización"
 */
export function describeCondition(condition: EventCondition): string {
  switch (condition.type) {
    case "stat_min":
      return `Necesitás ${condition.value} de ${STAT_LABELS[condition.stat]}`;
    case "has_role": {
      const role = ROLE_BY_ID[condition.roleId];
      return role
        ? `Necesitás el rol: ${role.name}`
        : "Necesitás un rol específico";
    }
    case "has_flag":
      return "Te falta algo por hacer antes";
    case "achievement_unlocked": {
      const ach = ACHIEVEMENT_BY_ID[condition.achievementId];
      return ach
        ? `Necesitás el logro: ${ach.name}`
        : "Necesitás un logro específico";
    }
    default:
      return "No disponible todavía";
  }
}

/** Devuelve la lista de textos explicativos para todas las condiciones. */
export function describeConditions(
  conditions: EventCondition[] | undefined,
): string[] {
  if (!conditions || conditions.length === 0) return [];
  return conditions.map(describeCondition);
}
