/**
 * Motor del minijuego — Construcción Colectiva Las Lagunas
 *
 * Funciones puras para gestionar eventos, efectos, condiciones y resultados.
 * Sin estado propio: recibe la sesión y devuelve una nueva sesión.
 * Lenguaje: voseo argentino + lenguaje inclusivo con "x".
 */

import type {
  ChapterId,
  EventCondition,
  EventOption,
  FinalSummary,
  GameEffects,
  GameEvent,
  GameSession,
  LeadershipStyle,
  OptionOutcome,
  PlayerCharacter,
  PlayerStatKey,
  PlayerStats,
  WeightedOutcome,
} from "@/types/minigame";

import { ROLES } from "@/data/minigame/roles";
import { ACHIEVEMENTS, ACHIEVEMENT_BY_ID } from "@/data/minigame/achievements";

/* ============================================================
 * UTILIDADES BÁSICAS
 * ============================================================ */

/** Clamp de un valor entre 0 y 100. */
export function clampStat(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

/** Crea un set de stats inicial neutro (todas en 50). */
export function createDefaultStats(): PlayerStats {
  return {
    experiencia: 30,
    liderazgo: 20,
    trabajoEquipo: 30,
    organizacion: 25,
    comunicacion: 25,
    vinculoTerritorial: 20,
    energia: 80,
    confianzaEquipo: 25,
  };
}

/** Aplica clamp a todas las stats de un personaje. */
export function clampAllStats(stats: PlayerStats): PlayerStats {
  const result: PlayerStats = { ...stats };
  (Object.keys(result) as PlayerStatKey[]).forEach((k) => {
    result[k] = clampStat(result[k]);
  });
  return result;
}

/* ============================================================
 * CONDICIONES
 * ============================================================ */

/** Verifica si una condición individual se cumple para la sesión. */
export function checkCondition(condition: EventCondition, session: GameSession): boolean {
  const { player } = session;
  switch (condition.type) {
    case "stat_min":
      return player.stats[condition.stat] >= condition.value;
    case "has_role":
      return player.currentRoles.includes(condition.roleId);
    case "has_flag":
      return Boolean(player.flags[condition.flag]);
    case "achievement_unlocked":
      return player.achievements.includes(condition.achievementId);
    default:
      return false;
  }
}

/** Verifica si todas las condiciones de una lista se cumplen. */
export function checkConditions(
  conditions: EventCondition[] | undefined,
  session: GameSession,
): boolean {
  if (!conditions || conditions.length === 0) return true;
  return conditions.every((c) => checkCondition(c, session));
}

/* ============================================================
 * DISPONIBILIDAD DE EVENTOS
 * ============================================================ */

/**
 * Filtra los eventos disponibles para la sesión actual:
 * - Respeta el capítulo (career) o incluye todos los de chapter 0 (quick).
 * - Respeta el rol requerido si el evento lo define.
 * - Verifica condiciones.
 * - Excluye eventos ya vistos (todos los eventos son de una sola vez por partida).
 */
export function getAvailableEvents(
  session: GameSession,
  allEvents: GameEvent[],
): GameEvent[] {
  const isQuick = session.mode === "quick";
  const seen = new Set(session.player.history);

  return allEvents.filter((event) => {
    // Filtro por modo:
    if (isQuick) {
      if (event.chapter !== 0) return false;
    } else {
      // Modo carrera: chapter 0 no aplica; respeta chapter actual.
      if (event.chapter === 0) return false;
      if (event.chapter !== session.player.chapter) return false;
    }

    // Todos los eventos son de una sola vez por partida (no se repiten).
    if (seen.has(event.id)) return false;

    // Rol requerido.
    if (event.role && !session.player.currentRoles.includes(event.role)) {
      return false;
    }

    // Condiciones del evento.
    if (!checkConditions(event.conditions, session)) return false;

    return true;
  });
}

/**
 * Elige el próximo evento:
 * - Si no hay disponibles, devuelve null.
 * - En modo quick: elige al azar entre los disponibles.
 * - En modo career: elige al azar entre los disponibles del capítulo actual.
 *   Si no hay eventos disponibles en el capítulo, devuelve null (avanzar capítulo).
 */
export function pickNextEvent(
  session: GameSession,
  allEvents: GameEvent[],
): GameEvent | null {
  const available = getAvailableEvents(session, allEvents);
  if (available.length === 0) return null;

  // Selección aleatoria uniforme.
  const idx = Math.floor(Math.random() * available.length);
  return available[idx] ?? null;
}

/* ============================================================
 * APLICACIÓN DE EFECTOS
 * ============================================================ */

/**
 * Aplica los efectos al personaje y la sesión.
 * Devuelve una NUEVA sesión (no muta la original).
 */
export function applyEffects(session: GameSession, effects: GameEffects): GameSession {
  const player: PlayerCharacter = {
    ...session.player,
    stats: { ...session.player.stats },
    flags: { ...session.player.flags },
    achievements: [...session.player.achievements],
    currentRoles: [...session.player.currentRoles],
    history: [...session.player.history],
  };

  // Stats.
  if (effects.stats) {
    (Object.keys(effects.stats) as PlayerStatKey[]).forEach((key) => {
      const delta = effects.stats?.[key] ?? 0;
      player.stats[key] = clampStat(player.stats[key] + delta);
    });
  }

  // Energy shortcut.
  if (typeof effects.energy === "number") {
    player.stats.energia = clampStat(player.stats.energia + effects.energy);
  }

  // Flags.
  if (effects.flags) {
    Object.entries(effects.flags).forEach(([key, value]) => {
      if (value) {
        player.flags[key] = true;
      } else {
        delete player.flags[key];
      }
    });
  }

  // Achievements (dedupe).
  if (effects.achievements && effects.achievements.length > 0) {
    effects.achievements.forEach((id) => {
      if (!player.achievements.includes(id)) {
        player.achievements.push(id);
      }
    });
  }

  // Unlock roles (dedupe).
  if (effects.unlockRoles && effects.unlockRoles.length > 0) {
    effects.unlockRoles.forEach((id) => {
      if (!player.currentRoles.includes(id)) {
        player.currentRoles.push(id);
      }
    });
  }

  // Sincroniza energy del personaje con la stat.
  player.energy = player.stats.energia;

  return {
    ...session,
    player,
    savedAt: Date.now(),
  };
}

/* ============================================================
 * RESOLUCIÓN DE OUTCOMES
 * ============================================================ */

/** Marca si una OptionOutcome es ponderada (array) o fija (objeto). */
function isWeighted(outcome: OptionOutcome): outcome is WeightedOutcome[] {
  return Array.isArray(outcome);
}

/** Selecciona un outcome ponderado basándose en los pesos (puede no sumar 100). */
function pickWeightedOutcome(weighted: WeightedOutcome[]): WeightedOutcome["outcome"] {
  const totalWeight = weighted.reduce((sum, w) => sum + Math.max(0, w.weight), 0);
  if (totalWeight <= 0) {
    return weighted[0]?.outcome ?? { text: "Algo pasó.", type: "neutral" };
  }
  let roll = Math.random() * totalWeight;
  for (const entry of weighted) {
    roll -= Math.max(0, entry.weight);
    if (roll <= 0) {
      return entry.outcome;
    }
  }
  return weighted[weighted.length - 1]?.outcome ?? {
    text: "Algo pasó.",
    type: "neutral",
  };
}

/**
 * Resuelve el outcome de una opción elegida.
 * Si es ponderado, elige según los pesos. Si es fijo, lo devuelve tal cual.
 * Devuelve el texto narrativo del resultado.
 */
export function resolveOutcome(option: EventOption, session: GameSession): {
  text: string;
  type: WeightedOutcome["outcome"]["type"];
} {
  if (isWeighted(option.outcome)) {
    const picked = pickWeightedOutcome(option.outcome);
    return { text: picked.text, type: picked.type };
  }
  // Outcome fijo: ignora sesión, pero la firma la incluye por extensibilidad futura.
  void session;
  return { text: option.outcome.text, type: option.outcome.type };
}

/* ============================================================
 * ESTILO DE LIDERAZGO
 * ============================================================ */

/**
 * Calcula el estilo de liderazgo a partir de las estadísticas.
 * Mira las stats dominantes y devuelve un estilo.
 */
export function getLeadershipStyle(stats: PlayerStats): LeadershipStyle {
  const entries = (Object.entries(stats) as [PlayerStatKey, number][]).sort(
    (a, b) => b[1] - a[1],
  );
  const top = entries[0]?.[0];
  const second = entries[1]?.[0];

  // Liderazgo horizontal: liderazgo + trabajoEquipo + comunicacion altos.
  if (
    stats.liderazgo >= 60 &&
    stats.trabajoEquipo >= 60 &&
    stats.comunicacion >= 60
  ) {
    return "liderazgo_horizontal";
  }

  switch (top) {
    case "vinculoTerritorial":
      return "liderazgo_territorial";
    case "organizacion":
      return "liderazgo_estrategico";
    case "liderazgo":
      // Si liderazgo es alto pero comunicación también, es motivador; si no, directivo.
      if (second === "comunicacion" && stats.comunicacion >= 50) {
        return "liderazgo_motivador";
      }
      return "liderazgo_directivo";
    case "comunicacion":
      return "liderazgo_motivador";
    default:
      return "liderazgo_en_construccion";
  }
}

/* ============================================================
 * RESUMEN FINAL
 * ============================================================ */

/** Mapa legible de estilos de liderazgo. */
export const LEADERSHIP_STYLE_LABELS: Record<LeadershipStyle, string> = {
  liderazgo_horizontal: "Liderazgo horizontal",
  liderazgo_directivo: "Liderazgo directivo",
  liderazgo_motivador: "Liderazgo motivador",
  liderazgo_estrategico: "Liderazgo estratégico",
  liderazgo_territorial: "Liderazgo territorial",
  liderazgo_en_construccion: "Liderazgo en construcción",
};

/**
 * Genera una frase final motivadora en base al resumen de la partida.
 * Variaciones según estilo de liderazgo y stats destacadas.
 */
export function generateFinalPhrase(summary: FinalSummary): string {
  const styleLabel = LEADERSHIP_STYLE_LABELS[summary.leadershipStyle] ?? "";
  const achCount = summary.achievements.length;

  const phrases: Record<LeadershipStyle, string[]> = {
    liderazgo_horizontal: [
      `Volviste con un equipo que confía. Tu estilo fue ${styleLabel.toLowerCase()}: coordinar sin imponer, escuchar antes de decidir.`,
      `Lideraste desde el lado, no desde adelante. ${styleLabel} puro, y eso se nota en cómo te recuerda el equipo.`,
    ],
    liderazgo_directivo: [
      `Tomaste decisiones y el equipo las siguió. Tu ${styleLabel.toLowerCase()} dejó marca en la obra.`,
      `Cuando había que definir, vos estabas. ${styleLabel} al servicio del colectivo.`,
    ],
    liderazgo_motivador: [
      `El equipo cantó porque vos encendiste la llama. ${styleLabel}: levantar ánimos cuando hace falta.`,
      `Tu palabra empujó paredes. ${styleLabel} con energía de sobra.`,
    ],
    liderazgo_estrategico: [
      `Plan B, plan C y todo salió. Tu ${styleLabel.toLowerCase()} hizo que la obra fluya aunque lloviera.`,
      `Pensaste dos pasos adelante. ${styleLabel} en cada decisión.`,
    ],
    liderazgo_territorial: [
      `Las familias te recordarán. Tu ${styleLabel.toLowerCase()} priorizó vínculos por sobre ladrillos.`,
      `Escuchaste antes de proponer. ${styleLabel} con respeto y escucha.`,
    ],
    liderazgo_en_construccion: [
      `Estás en camino. Tu liderazgo todavía se está armando, ladrillo a ladrillo.`,
      `Volveste con más preguntas que respuestas, y eso es bueno. ${styleLabel}.`,
    ],
  };

  const options = phrases[summary.leadershipStyle];
  const base = options[Math.floor(Math.random() * options.length)];

  if (achCount >= 5) {
    return `${base} Te llevaste ${achCount} logros: un finde para enmarcar.`;
  }
  if (achCount >= 2) {
    return `${base} Desbloqueaste ${achCount} logros.`;
  }
  return `${base} La próxima suma más logros todavía.`;
}

/**
 * Calcula el resumen final de una sesión cerrada.
 * Identifica la estadística top, los logros, una decisión clave (primer evento con effects),
 * el estilo de liderazgo y genera la frase final.
 */
export function calculateFinalSummary(session: GameSession): FinalSummary {
  const { player } = session;

  // Top stat.
  const statEntries = (Object.entries(player.stats) as [PlayerStatKey, number][]).sort(
    (a, b) => b[1] - a[1],
  );
  const topStat: PlayerStatKey = statEntries[0]?.[0] ?? "experiencia";

  // Role progression: ordenar por orden de rol si está disponible.
  const roleProgression = [...player.currentRoles].sort((a, b) => {
    const ra = ROLES.find((r) => r.id === a);
    const rb = ROLES.find((r) => r.id === b);
    const oa = ra?.order ?? 0;
    const ob = rb?.order ?? 0;
    return oa - ob;
  });

  // Key decision: último evento del historial con un label claro.
  const keyDecision = player.history[player.history.length - 1] ?? "—";

  // Leadership style.
  const leadershipStyle = getLeadershipStyle(player.stats);

  // Summary sin frase aún.
  const summary: FinalSummary = {
    roleProgression,
    topStat,
    achievements: [...player.achievements],
    keyDecision,
    leadershipStyle,
    finalPhrase: "",
  };

  // Frase final.
  summary.finalPhrase = generateFinalPhrase(summary);

  return summary;
}

/* ============================================================
 * AVANCE DE CAPÍTULO
 * ============================================================ */

/** Avanza el capítulo del jugador al siguiente (1→2→3→4). Devuelve nueva sesión. */
export function advanceChapter(session: GameSession): GameSession {
  const current = session.player.chapter;
  // Si está en el último capítulo, no avanza.
  if (current >= 4) return session;
  const nextChapter = (current + 1) as ChapterId;
  return {
    ...session,
    player: {
      ...session.player,
      chapter: nextChapter,
    },
    savedAt: Date.now(),
  };
}

/* ============================================================
 * METADATOS ÚTILES PARA UI
 * ============================================================ */

/** Lista de logros desbloqueados (objetos completos) para una sesión. */
export function getUnlockedAchievements(session: GameSession) {
  return session.player.achievements
    .map((id) => ACHIEVEMENT_BY_ID[id])
    .filter((a): a is (typeof ACHIEVEMENTS)[number] => Boolean(a));
}

/** Lista de logros bloqueados para una sesión. */
export function getLockedAchievements(session: GameSession) {
  return ACHIEVEMENTS.filter((a) => !session.player.achievements.includes(a.id));
}
