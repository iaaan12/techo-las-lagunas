/**
 * Tipos del sistema competitivo del minijuego.
 * Puntuación, trofeos, leaderboard local y estadísticas globales.
 */

/** Categoría de trofeo para display visual. */
export type TrophyCategory =
  | "score"
  | "speed"
  | "balance"
  | "mastery"
  | "social"
  | "special";

/** Trofeo desbloqueable por logros de puntuación/rendimiento. */
export interface Trophy {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: TrophyCategory;
  /** Color del trofeo (hex) */
  color: string;
  /** Condición legible para el jugador */
  condition: string;
}

/** Entrada en el leaderboard local. */
export interface LeaderboardEntry {
  id: string;
  name: string;
  score: number;
  mode: "quick" | "career";
  role: string;
  trophies: string[];
  date: number;
  /** Frase final de la partida */
  phrase: string;
}

/** Estadísticas globales del jugador (acumulativas). */
export interface PlayerGlobalStats {
  totalGames: number;
  quickGames: number;
  careerGames: number;
  bestScore: number;
  bestQuickScore: number;
  bestCareerScore: number;
  totalTrophies: string[];
  totalAchievements: string[];
  totalScore: number;
  avgScore: number;
  /** Racha de partidas jugadas en días consecutivos */
  streak: number;
  lastPlayedDate: string;
}
