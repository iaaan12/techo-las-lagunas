/**
 * Sistema de puntuación y trofeos del minijuego.
 * Calcula score multifactorial, verifica trofeos y maneja el leaderboard local.
 */

import type { GameSession, FinalSummary, PlayerStats, PlayerStatKey } from "@/types/minigame";
import type { Trophy, LeaderboardEntry, PlayerGlobalStats } from "@/types/minigame-competitive";
import { TROPHIES } from "@/data/minigame/trophies";
import { ROLES } from "@/data/minigame/roles";
import { ACHIEVEMENTS } from "@/data/minigame/achievements";

const LEADERBOARD_KEY = "techo:minigame:leaderboard:v1";
const GLOBAL_STATS_KEY = "techo:minigame:global-stats:v1";

/* ============================================================
 * CÁLCULO DE PUNTUACIÓN
 * ============================================================ */

/**
 * Calcula el score final de una partida (0-1200 aprox).
 * Multifactorial: stats + logros + roles + energía + bonuses.
 */
export function calculateScore(session: GameSession, summary: FinalSummary): number {
  const stats = session.player.stats;
  const statKeys: PlayerStatKey[] = [
    "experiencia", "liderazgo", "trabajoEquipo", "organizacion",
    "comunicacion", "vinculoTerritorial", "energia", "confianzaEquipo",
  ];

  // 1. Suma de todas las stats (0-800)
  const statsTotal = statKeys.reduce((sum, key) => sum + stats[key], 0);

  // 2. Bonus por logros desbloqueados (50 c/u, max 17 = 850)
  const achievementsCount = session.player.achievements.length;
  const achievementsBonus = achievementsCount * 50;

  // 3. Bonus por roles desbloqueados (100 c/u, max ~5 = 500)
  const rolesCount = session.player.currentRoles.length;
  const rolesBonus = rolesCount * 100;

  // 4. Bonus por energía alta (hasta 100)
  const energyBonus = Math.round(stats.energia * 0.5);

  // 5. Bonus por partida completa (career mode)
  const modeBonus = session.mode === "career" ? 150 : 50;

  // 6. Bonus por balance (si todas las stats > 40)
  const allAbove40 = statKeys.every((k) => stats[k] >= 40);
  const balanceBonus = allAbove40 ? 100 : 0;

  // 7. Bonus por stat máxima alta (> 80)
  const maxStat = Math.max(...statKeys.map((k) => stats[k]));
  const maxStatBonus = maxStat > 80 ? 80 : 0;

  const total = statsTotal + achievementsBonus + rolesBonus + energyBonus + modeBonus + balanceBonus + maxStatBonus;
  return Math.round(total);
}

/* ============================================================
 * VERIFICACIÓN DE TROFEOS
 * ============================================================ */

/** Verifica qué trofeos desbloqueó el jugador en esta partida. */
export function checkTrophies(
  session: GameSession,
  summary: FinalSummary,
  score: number,
  globalStats: PlayerGlobalStats
): string[] {
  const unlocked: string[] = [];
  const stats = session.player.stats;
  const statKeys: PlayerStatKey[] = [
    "experiencia", "liderazgo", "trabajoEquipo", "organizacion",
    "comunicacion", "vinculoTerritorial", "energia", "confianzaEquipo",
  ];

  // first-game
  if (globalStats.totalGames >= 1) unlocked.push("first-game");

  // score-500
  if (score >= 500) unlocked.push("score-500");

  // score-800
  if (score >= 800) unlocked.push("score-800");

  // score-1000
  if (score >= 1000) unlocked.push("score-1000");

  // speed-run (quick mode en < 3 min)
  if (session.mode === "quick") {
    const elapsed = (Date.now() - session.startedAt) / 1000;
    if (elapsed < 180) unlocked.push("speed-run");
  }

  // all-balanced
  if (statKeys.every((k) => stats[k] >= 50)) unlocked.push("all-balanced");

  // max-energy
  if (stats.energia >= 100) unlocked.push("max-energy");

  // all-achievements
  if (session.player.achievements.length >= ACHIEVEMENTS.length) unlocked.push("all-achievements");

  // role-max
  const track = session.player.startingArea;
  const trackRoles = ROLES.filter((r) => r.track === track);
  const maxRole = trackRoles[trackRoles.length - 1];
  if (maxRole && session.player.currentRoles.includes(maxRole.id)) unlocked.push("role-max");

  // streak-3
  if (globalStats.streak >= 3) unlocked.push("streak-3");

  // streak-7
  if (globalStats.streak >= 7) unlocked.push("streak-7");

  // games-10
  if (globalStats.totalGames >= 10) unlocked.push("games-10");

  return unlocked;
}

/* ============================================================
 * LEADERBOARD LOCAL
 * ============================================================ */

/** Carga el leaderboard desde localStorage. */
export function loadLeaderboard(): LeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(LEADERBOARD_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidEntry);
  } catch {
    return [];
  }
}

/** Guarda una entrada en el leaderboard (mantiene top 50). */
export function saveToLeaderboard(entry: LeaderboardEntry): LeaderboardEntry[] {
  const current = loadLeaderboard();
  const updated = [...current, entry]
    .sort((a, b) => b.score - a.score)
    .slice(0, 50);
  try {
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
  return updated;
}

/** Borra todo el leaderboard. */
export function clearLeaderboard(): void {
  try {
    localStorage.removeItem(LEADERBOARD_KEY);
  } catch {
    // ignore
  }
}

function isValidEntry(e: unknown): e is LeaderboardEntry {
  if (typeof e !== "object" || e === null) return false;
  const obj = e as Record<string, unknown>;
  return (
    typeof obj.id === "string" &&
    typeof obj.name === "string" &&
    typeof obj.score === "number" &&
    (obj.mode === "quick" || obj.mode === "career") &&
    typeof obj.date === "number"
  );
}

/* ============================================================
 * ESTADÍSTICAS GLOBALES
 * ============================================================ */

const DEFAULT_GLOBAL_STATS: PlayerGlobalStats = {
  totalGames: 0,
  quickGames: 0,
  careerGames: 0,
  bestScore: 0,
  bestQuickScore: 0,
  bestCareerScore: 0,
  totalTrophies: [],
  totalAchievements: [],
  totalScore: 0,
  avgScore: 0,
  streak: 0,
  lastPlayedDate: "",
};

/** Carga las estadísticas globales desde localStorage. */
export function loadGlobalStats(): PlayerGlobalStats {
  try {
    const raw = localStorage.getItem(GLOBAL_STATS_KEY);
    if (!raw) return { ...DEFAULT_GLOBAL_STATS };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_GLOBAL_STATS, ...parsed };
  } catch {
    return { ...DEFAULT_GLOBAL_STATS };
  }
}

/** Actualiza las estadísticas globales tras una partida. */
export function updateGlobalStats(
  current: PlayerGlobalStats,
  session: GameSession,
  score: number,
  newTrophies: string[],
  newAchievements: string[]
): PlayerGlobalStats {
  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);

  // Calcular racha
  let streak = current.streak;
  if (current.lastPlayedDate === today) {
    // Ya jugó hoy, mantener racha
  } else if (current.lastPlayedDate === yesterday) {
    streak = current.streak + 1;
  } else {
    streak = 1;
  }

  const totalGames = current.totalGames + 1;
  const totalScore = current.totalScore + score;
  const isQuick = session.mode === "quick";

  // Fusionar trofeos y logros
  const totalTrophies = Array.from(new Set([...current.totalTrophies, ...newTrophies]));
  const totalAchievements = Array.from(new Set([...current.totalAchievements, ...newAchievements]));

  return {
    totalGames,
    quickGames: current.quickGames + (isQuick ? 1 : 0),
    careerGames: current.careerGames + (isQuick ? 0 : 1),
    bestScore: Math.max(current.bestScore, score),
    bestQuickScore: isQuick ? Math.max(current.bestQuickScore, score) : current.bestQuickScore,
    bestCareerScore: !isQuick ? Math.max(current.bestCareerScore, score) : current.bestCareerScore,
    totalTrophies,
    totalAchievements,
    totalScore,
    avgScore: Math.round(totalScore / totalGames),
    streak,
    lastPlayedDate: today,
  };
}

/** Guarda las estadísticas globales en localStorage. */
export function saveGlobalStats(stats: PlayerGlobalStats): void {
  try {
    localStorage.setItem(GLOBAL_STATS_KEY, JSON.stringify(stats));
  } catch {
    // ignore
  }
}

/** Borra las estadísticas globales. */
export function clearGlobalStats(): void {
  try {
    localStorage.removeItem(GLOBAL_STATS_KEY);
  } catch {
    // ignore
  }
}

/* ============================================================
 * HELPER: RANK de una entrada
 * ============================================================ */

/** Calcula el rank (posición) de un score en el leaderboard. */
export function getRank(score: number, leaderboard: LeaderboardEntry[]): number {
  const higher = leaderboard.filter((e) => e.score > score).length;
  return higher + 1;
}

/** Formatea el rank con sufijo (1º, 2º, 3º...). */
export function formatRank(rank: number): string {
  if (rank === 1) return "1º";
  if (rank === 2) return "2º";
  if (rank === 3) return "3º";
  return `${rank}º`;
}
