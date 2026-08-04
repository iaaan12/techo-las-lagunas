import { NextRequest, NextResponse } from "next/server";

/**
 * API de leaderboard online del minijuego.
 * Usa almacenamiento en memoria (volátil por restart del server).
 * Para producción, conectar a una base de datos real (Vercel KV, Supabase, etc).
 */

interface LeaderboardEntry {
  id: string;
  name: string;
  score: number;
  mode: "quick" | "career";
  role: string;
  trophies: string[];
  date: number;
  phrase: string;
}

// Almacenamiento en memoria (se reinicia al reiniciar el server)
let leaderboard: LeaderboardEntry[] = [];
const MAX_ENTRIES = 200;

export async function GET() {
  const sorted = [...leaderboard].sort((a, b) => b.score - a.score).slice(0, 100);
  return NextResponse.json({ entries: sorted });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Validación básica
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid body" }, { status: 400 });
    }

    const entry: LeaderboardEntry = {
      id: String(body.id ?? `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`),
      name: String(body.name ?? "Voluntarix").slice(0, 30),
      score: Math.max(0, Math.min(9999, Number(body.score) || 0)),
      mode: body.mode === "career" ? "career" : "quick",
      role: String(body.role ?? "Voluntarix").slice(0, 50),
      trophies: Array.isArray(body.trophies) ? body.trophies.slice(0, 20) : [],
      date: Number(body.date) || Date.now(),
      phrase: String(body.phrase ?? "").slice(0, 200),
    };

    // Añadir y mantener max entries
    leaderboard.push(entry);
    if (leaderboard.length > MAX_ENTRIES) {
      leaderboard = leaderboard
        .sort((a, b) => b.score - a.score)
        .slice(0, MAX_ENTRIES);
    }

    // Calcular rank del nuevo entry
    const sorted = [...leaderboard].sort((a, b) => b.score - a.score);
    const rank = sorted.findIndex((e) => e.id === entry.id) + 1;

    return NextResponse.json({ success: true, rank, total: leaderboard.length });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
