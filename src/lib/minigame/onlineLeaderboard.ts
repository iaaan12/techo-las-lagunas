/**
 * Cliente del leaderboard online del minijuego.
 * Se comunica con la API route /api/minigame/leaderboard.
 */

import type { LeaderboardEntry } from "@/types/minigame-competitive";

const API_URL = "/api/minigame/leaderboard";

/** Obtiene el leaderboard online (top 100). */
export async function fetchOnlineLeaderboard(): Promise<LeaderboardEntry[]> {
  try {
    const res = await fetch(API_URL, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    if (!Array.isArray(data.entries)) return [];
    return data.entries;
  } catch {
    return [];
  }
}

/** Envía una entrada al leaderboard online. Devuelve el rank o null si falla. */
export async function submitToOnlineLeaderboard(
  entry: Omit<LeaderboardEntry, "id">
): Promise<{ rank: number; total: number } | null> {
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry),
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (typeof data.rank === "number") {
      return { rank: data.rank, total: data.total };
    }
    return null;
  } catch {
    return null;
  }
}
