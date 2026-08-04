"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Crown, Trophy, TrendingUp, Share2, RotateCcw, ArrowLeft, Zap } from "lucide-react";
import Link from "next/link";
import type { GameSession, FinalSummary } from "@/types/minigame";
import type { LeaderboardEntry, PlayerGlobalStats } from "@/types/minigame-competitive";
import { calculateScore, checkTrophies, saveToLeaderboard, updateGlobalStats, saveGlobalStats, loadLeaderboard, loadGlobalStats, getRank, formatRank } from "@/lib/minigame/scoring";
import { TROPHIES } from "@/data/minigame/trophies";
import { TrophyShowcase } from "@/components/minigame/trophy-showcase";
import { LeaderboardPanel } from "@/components/minigame/leaderboard-panel";
import { useVibrate } from "@/hooks/use-vibrate";

interface Props {
  session: GameSession;
  summary: FinalSummary;
  onPlayAgain: () => void;
}

export function CompetitiveResults({ session, summary, onPlayAgain }: Props) {
  const vibrate = useVibrate();
  const [tab, setTab] = React.useState<"results" | "trophies" | "ranking">("results");
  const [leaderboard, setLeaderboard] = React.useState<LeaderboardEntry[]>([]);
  const [globalStats, setGlobalStats] = React.useState<PlayerGlobalStats | null>(null);
  const [score, setScore] = React.useState(0);
  const [newTrophies, setNewTrophies] = React.useState<string[]>([]);
  const [allTrophies, setAllTrophies] = React.useState<string[]>([]);
  const [rank, setRank] = React.useState(0);
  const [isPersonalBest, setIsPersonalBest] = React.useState(false);

  // Calcular al montar
  React.useEffect(() => {
    const prevStats = loadGlobalStats();
    const calculatedScore = calculateScore(session, summary);
    const trophies = checkTrophies(session, summary, calculatedScore, prevStats);
    const updatedStats = updateGlobalStats(prevStats, session, calculatedScore, trophies, session.player.achievements);
    const entry: LeaderboardEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: session.player.name || "Voluntarix",
      score: calculatedScore,
      mode: session.mode,
      role: summary.roleProgression[summary.roleProgression.length - 1] || "Voluntarix",
      trophies,
      date: Date.now(),
      phrase: summary.finalPhrase,
    };
    const updatedBoard = saveToLeaderboard(entry);
    saveGlobalStats(updatedStats);

    const calculatedRank = getRank(calculatedScore, updatedBoard);

    setScore(calculatedScore);
    setNewTrophies(trophies.filter((t) => !prevStats.totalTrophies.includes(t)));
    setAllTrophies(updatedStats.totalTrophies);
    setLeaderboard(updatedBoard);
    setGlobalStats(updatedStats);
    setRank(calculatedRank);
    setIsPersonalBest(calculatedScore > prevStats.bestScore && prevStats.totalGames > 0);

    // Vibración celebratoria
    if (calculatedScore > 800) {
      vibrate([30, 50, 30, 50, 60]);
    } else if (calculatedScore > 500) {
      vibrate([20, 40, 20]);
    } else {
      vibrate(30);
    }
  }, []);

  if (!globalStats) return null;

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-1 rounded-xl border-2 border-border bg-muted/30 p-1">
        {([
          { id: "results" as const, label: "Resultados" },
          { id: "trophies" as const, label: `Trofeos (${allTrophies.length})` },
          { id: "ranking" as const, label: "Ranking" },
        ]).map((t) => (
          <button
            key={t.id}
            onClick={() => { vibrate(10); setTab(t.id); }}
            className={`flex-1 rounded-lg py-2 text-xs font-bold uppercase tracking-wide transition-colors sm:text-sm ${
              tab === t.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab: Results */}
      {tab === "results" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {/* Score principal */}
          <div className="relative overflow-hidden rounded-3xl border-2 border-primary bg-gradient-to-br from-primary to-primary/70 p-6 text-center text-white shadow-lg">
            {isPersonalBest && (
              <motion.div
                initial={{ scale: 0, rotate: -10 }}
                animate={{ scale: 1, rotate: -5 }}
                transition={{ delay: 0.3, type: "spring" }}
                className="absolute right-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase text-black"
              >
                ¡Nuevo récord!
              </motion.div>
            )}
            <p className="text-xs font-bold uppercase tracking-widest text-white/60">Score final</p>
            <motion.p
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="font-display text-6xl tabular-nums leading-none sm:text-7xl"
            >
              {score.toLocaleString()}
            </motion.p>
            <p className="mt-2 text-sm text-white/70">
              Posición: <span className="font-bold text-accent">{formatRank(rank)}</span> de {leaderboard.length} partidas
            </p>
            {/* Comparación con promedio */}
            {globalStats.totalGames > 1 && (
              <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs">
                <TrendingUp className="h-3.5 w-3.5" />
                Tu promedio: {globalStats.avgScore.toLocaleString()} pts
              </div>
            )}
          </div>

          {/* Stats rápidas */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl border-2 border-border bg-card p-3 text-center">
              <p className="text-[10px] font-bold uppercase text-muted-foreground">Modo</p>
              <p className="font-display text-sm uppercase">{session.mode === "career" ? "Trayectoria" : "Rápida"}</p>
            </div>
            <div className="rounded-2xl border-2 border-border bg-card p-3 text-center">
              <p className="text-[10px] font-bold uppercase text-muted-foreground">Rol final</p>
              <p className="font-display text-sm uppercase truncate">{summary.roleProgression[summary.roleProgression.length - 1] || "—"}</p>
            </div>
            <div className="rounded-2xl border-2 border-border bg-card p-3 text-center">
              <p className="text-[10px] font-bold uppercase text-muted-foreground">Logros</p>
              <p className="font-display text-sm uppercase">{session.player.achievements.length}</p>
            </div>
          </div>

          {/* Frase final */}
          <div className="rounded-2xl border-l-4 border-accent bg-accent/5 px-5 py-4">
            <p className="text-sm italic text-foreground">&ldquo;{summary.finalPhrase}&rdquo;</p>
          </div>

          {/* Trofeos nuevos */}
          {newTrophies.length > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="rounded-2xl border-2 border-accent bg-accent/10 p-4"
            >
              <p className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-foreground">
                <Trophy className="h-4 w-4 text-accent" />
                {newTrophies.length === 1 ? "¡Nuevo trofeo!" : `¡${newTrophies.length} nuevos trofeos!`}
              </p>
              <div className="flex flex-wrap gap-2">
                {newTrophies.map((tid) => {
                  const t = TROPHIES.find((tr) => tr.id === tid);
                  if (!t) return null;
                  return (
                    <div
                      key={tid}
                      className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold"
                      style={{ backgroundColor: t.color + "20", color: t.color }}
                    >
                      <Trophy className="h-3.5 w-3.5" />
                      {t.name}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Acciones */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            <button
              onClick={() => { vibrate(15); onPlayAgain(); }}
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-accent text-sm font-bold text-black transition-colors hover:bg-accent/90"
            >
              <RotateCcw className="h-4 w-4" />
              Jugar de nuevo
            </button>
            <button
              onClick={() => { vibrate(10); setTab("ranking"); }}
              className="flex h-12 items-center justify-center gap-2 rounded-xl border-2 border-primary/30 bg-primary/10 text-sm font-bold text-primary transition-colors hover:bg-primary/20"
            >
              <Crown className="h-4 w-4" />
              Ver ranking
            </button>
            <Link
              href="/"
              className="flex h-12 items-center justify-center gap-2 rounded-xl border-2 border-border bg-card text-sm font-bold text-foreground transition-colors hover:bg-muted"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver
            </Link>
          </div>
        </motion.div>
      )}

      {/* Tab: Trofeos */}
      {tab === "trophies" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <TrophyShowcase trophies={TROPHIES} unlockedIds={allTrophies} />
        </motion.div>
      )}

      {/* Tab: Ranking */}
      {tab === "ranking" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <LeaderboardPanel
            leaderboard={leaderboard}
            globalStats={globalStats}
            lastScore={score}
          />
        </motion.div>
      )}
    </div>
  );
}
