/**
 * Tipos del módulo de minijuego — Construcción Colectiva Las Lagunas
 *
 * Sistema de simulación de carrera de voluntarix en TECHO Argentina.
 * Toda la data es ficticia y ligera, sin temas sensibles ni datos reales.
 * Lenguaje: voseo argentino + lenguaje inclusivo con "x".
 */

/* ============================================================
 * ESTADÍSTICAS DE PERSONAJE
 * ============================================================ */

/** Claves de las 8 estadísticas del personaje (todas 0-100). */
export type PlayerStatKey =
  | "experiencia"
  | "liderazgo"
  | "trabajoEquipo"
  | "organizacion"
  | "comunicacion"
  | "vinculoTerritorial"
  | "energia"
  | "confianzaEquipo";

/** Mapa de estadísticas del personaje. Todas deben estar entre 0 y 100. */
export type PlayerStats = Record<PlayerStatKey, number>;

/** Etiquetas legibles en español argentino para cada estadística. */
export type StatLabel = { key: PlayerStatKey; label: string; description: string };

/* ============================================================
 * ROLES Y CARRERAS
 * ============================================================ */

/** Pista de carrera del voluntarix. */
export type CareerTrack =
  | "construccion"
  | "logistica"
  | "intendencia"
  | "territorial";

/** Rol dentro de una pista de carrera. */
export interface Role {
  /** Identificador único (kebab-case). */
  id: string;
  /** Nombre legible en español argentino inclusivo. */
  name: string;
  /** Pista de carrera a la que pertenece. */
  track: CareerTrack;
  /** Descripción corta del rol. */
  description: string;
  /** Orden dentro de la pista (0 = rol inicial). */
  order: number;
}

/* ============================================================
 * LOGROS
 * ============================================================ */

/** Rareza del logro. */
export type AchievementRarity =
  | "comun"
  | "especial"
  | "destacado"
  | "extraordinario";

/** Logro desbloqueable durante la partida. */
export interface Achievement {
  /** Identificador único (kebab-case). */
  id: string;
  /** Nombre corto legible. */
  name: string;
  /** Descripción del logro. */
  description: string;
  /** Nombre del ícono Lucide (string), para mapear en el frontend. */
  icon: string;
  /** Nivel de rareza. */
  rarity: AchievementRarity;
  /** Descripción legible de la condición para desbloquearlo. */
  condition: string;
}

/* ============================================================
 * EFECTOS Y CONDICIONES
 * ============================================================ */

/** Cambios que aplica una opción sobre el personaje y la sesión. */
export interface GameEffects {
  /** Ajustes a las estadísticas (suma o resta). */
  stats?: Partial<PlayerStats>;
  /** Flags que se activan (true) o desactivan (false). */
  flags?: Record<string, boolean>;
  /** Logros que se desbloquean. */
  achievements?: string[];
  /** Roles que se desbloquean o asignan. */
  unlockRoles?: string[];
  /** Cambio puntual de energía (alias corto de stats.energia). */
  energy?: number;
}

/** Condición que debe cumplirse para que un evento u opción esté disponible. */
export type EventCondition =
  | { type: "stat_min"; stat: PlayerStatKey; value: number }
  | { type: "has_role"; roleId: string }
  | { type: "has_flag"; flag: string }
  | { type: "achievement_unlocked"; achievementId: string };

/* ============================================================
 * RESULTADOS (OUTCOMES)
 * ============================================================ */

/** Tono del resultado, usado para styling y feedback visual. */
export type OutcomeType = "positive" | "negative" | "neutral" | "mixed";

/** Resultado de una opción elegida. */
export interface EventOutcome {
  /** Texto narrativo del resultado. */
  text: string;
  /** Tono del resultado. */
  type: OutcomeType;
}

/** Resultado ponderado: cada opción puede tener varios con peso. */
export interface WeightedOutcome {
  outcome: EventOutcome;
  /** Probabilidad relativa (no necesita sumar 100). */
  weight: number;
}

/** Resultado de una opción: fijo o ponderado. */
export type OptionOutcome = EventOutcome | WeightedOutcome[];

/* ============================================================
 * EVENTOS
 * ============================================================ */

/** Identificador de capítulo de la carrera. */
export type ChapterId = 1 | 2 | 3 | 4;

/** Opción que el jugador puede elegir dentro de un evento. */
export interface EventOption {
  /** Identificador único dentro del evento. */
  id: string;
  /** Etiqueta corta de la opción. */
  label: string;
  /** Descripción opcional ampliando la opción. */
  description?: string;
  /** Efectos que se aplican al elegir la opción. */
  effects: GameEffects;
  /** Resultado fijo o ponderado. */
  outcome: OptionOutcome;
  /** Condiciones opcionales para que la opción esté disponible. */
  conditions?: EventCondition[];
}

/** Evento del juego (situación a resolver). */
export interface GameEvent {
  /** Identificador único (kebab-case). */
  id: string;
  /** Capítulo al que pertenece (1-4). Para eventos rápidos usar 0. */
  chapter: ChapterId | 0;
  /** Título corto del evento. */
  title: string;
  /** Descripción narrativa de la situación. */
  description: string;
  /** Rol requerido para que el evento aparezca (opcional). */
  role?: string;
  /** Condiciones para que el evento esté disponible (opcional). */
  conditions?: EventCondition[];
  /** Opciones disponibles para el jugador. */
  options: EventOption[];
  /** Si solo puede aparecer una vez por partida. */
  once?: boolean;
}

/* ============================================================
 * PERSONAJE Y SESIÓN
 * ============================================================ */

/** Pronombres inclusivos elegibles. */
export type Pronouns = "elle" | "ella" | "él";

/** Personaje del jugador. */
export interface PlayerCharacter {
  /** Nombre elegido por el jugador. */
  name: string;
  /** Pronombres preferidos. */
  pronouns: Pronouns;
  /** Área inicial elegida (track). */
  startingArea: CareerTrack;
  /** Estadísticas actuales. */
  stats: PlayerStats;
  /** Roles actuales del personaje (puede tener varios). */
  currentRoles: string[];
  /** Flags activados (claves arbitrarias). */
  flags: Record<string, boolean>;
  /** Logros desbloqueados (ids). */
  achievements: string[];
  /** Historial de eventos ya vistos (ids). */
  history: string[];
  /** Capítulo actual. */
  chapter: ChapterId;
  /** Nivel de energía (alias de stats.energia, pero independiente si se quiere). */
  energy: number;
}

/** Modo de juego. */
export type GameMode = "quick" | "career";

/** Sesión de juego persistida. */
export interface GameSession {
  /** Personaje del jugador. */
  player: PlayerCharacter;
  /** Evento actual en curso (id) o null si está entre eventos. */
  currentEventId: string | null;
  /** Modo de juego. */
  mode: GameMode;
  /** Timestamp de inicio (ms). */
  startedAt: number;
  /** Timestamp del último guardado (ms). */
  savedAt: number;
}

/* ============================================================
 * RESUMEN FINAL
 * ============================================================ */

/** Estilo de liderazgo derivado de las estadísticas. */
export type LeadershipStyle =
  | "liderazgo_horizontal"
  | "liderazgo_directivo"
  | "liderazgo_motivador"
  | "liderazgo_estrategico"
  | "liderazgo_territorial"
  | "liderazgo_en_construccion";

/** Resumen final de la partida para la pantalla de cierre. */
export interface FinalSummary {
  /** Roles desbloqueados en orden (progresión visible). */
  roleProgression: string[];
  /** Estadística más alta al cierre. */
  topStat: PlayerStatKey;
  /** Logros desbloqueados (ids). */
  achievements: string[];
  /** Decisión clave recordada (id o texto corto). */
  keyDecision: string;
  /** Estilo de liderazgo calculado. */
  leadershipStyle: LeadershipStyle;
  /** Frase final motivadora generada. */
  finalPhrase: string;
}

/* ============================================================
 * NOTIFICACIONES (UI)
 * ============================================================ */

/** Tipo de notificación para feedback visual. */
export type NotificationType = "info" | "success" | "warning" | "achievement";

/** Notificación temporal mostrada en la UI. */
export interface GameNotification {
  /** Identificador único de la notificación. */
  id: string;
  /** Texto a mostrar. */
  text: string;
  /** Tipo visual. */
  type: NotificationType;
}
