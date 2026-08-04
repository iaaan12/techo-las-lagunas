"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Crown, TrendingUp, Calendar, Flame, Trophy, Target, Zap } from "lucide-react";
import type { LeaderboardEntry, PlayerGlobalStats } from "@/types/minigame-competitive";
import { formatRank } from "@/lib/minigame/scoring";
import { cn } from "@/lib/utils";

interface Props {
  leaderboard: LeaderboardEntry[];
  globalStats: PlayerGlobalStats;
  lastScore?: number;
}

export function LeaderboardPanel({ leaderboard, globalStats, lastScore }: Props) {
  const lastRank = lastScore !== undefined
    ? leaderboard.filter((e) => e.score >= lastScore).findIndex((e) => e.score === lastScore) + 1
    : undefined;

  return (
    <div className="space-y-6">
      {/* Stats globales del jugador */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard
          icon={Crown}
          label="Mejor score"
          value={globalStats.bestScore > 0 ? globalStats.bestScore.toLocaleString() : "—"}
          color="#f59e0b"
        />
        <StatCard
          icon={Trophy}
          label="Trofeos"
          value={`${globalStats.totalTrophies.length}`}
          color="#8b5cf6"
        />
        <StatCard
          icon={Target}
          label="Partidas"
          value={`${globalStats.totalGames}`}
          color="#3b82f6"
        />
        <StatCard
          icon={Flame}
          label="Racha"
          value={`${globalStats.streak} días`}
          color="#ef4444"
        />
      </div>

      {/* AVG score */}
      <div className="flex items-center justify-between rounded-2xl border-2 border-primary/20 bg-primary/5 px-5 py-3">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          <span className="text-sm font-bold uppercase tracking-wide text-primary">Score promedio</span>
        </div>
        <span className="font-display text-2xl tabular-nums text-primary">
          {globalStats.avgScore > 0 ? globalStats.avgScore.toLocaleString() : "—"}
        </span>
      </div>

      {/* Tabla de clasificación */}
      <div>
        <h3 className="mb-3 flex items-center gap-2 font-display text-lg uppercase text-foreground">
          <Crown className="h-5 w-5 text-accent" />
          Ranking local
        </h3>

        {leaderboard.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-border p-8 text-center">
            <Trophy className="mx-auto mb-2 h-8 w-8 text-muted-foreground/50" />
            <p className="text-sm text-muted-foreground">
              Todavía no hay partidas. ¡Jugá una para aparecer acá!
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {leaderboard.slice(0, 10).map((entry, i) => {
              const isLast = lastScore !== undefined && entry.score === lastScore && i === (lastRank ?? 0) - 1;
              const rank = i + 1;
              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border-2 px-4 py-3 transition-all",
                    isLast
                      ? "border-accent bg-accent/10 shadow-md"
                      : rank <= 3
                        ? "border-primary/20 bg-card"
                        : "border-border bg-card/50"
                  )}
                >
                  {/* Rank */}
                  <div className={cn(
                    "grid h-8 w-8 shrink-0 place-items-center rounded-full font-display text-sm font-bold",
                    rank === 1 && "bg-yellow-400 text-black",
                    rank === 2 && "bg-gray-300 text-black",
                    rank === 3 && "bg-amber-600 text-white",
                    rank > 3 && "bg-muted text-muted-foreground"
                  )}>
                    {rank}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm font-bold text-foreground">
                      {entry.name || "Voluntarix"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {entry.mode === "career" ? "Trayectoria" : "Rápida"} · {entry.role}
                    </p>
                  </div>

                  {/* Trofeos count */}
                  {entry.trophies.length > 0 && (
                    <div className="hidden items-center gap-1 text-xs text-muted-foreground sm:flex">
                      <Trophy className="h-3.5 w-3.5" />
                      {entry.trophies.length}
                    </div>
                  )}

                  {/* Score */}
                  <div className="text-right">
                    <p className="font-display text-lg tabular-nums text-foreground">
                      {entry.score.toLocaleString()}
                    </p>
                    <p className="text-[10px] text-muted-foreground">pts</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Tu posición si no estás en top 10 */}
        {lastRank !== undefined && lastRank > 10 && (
          <div className="mt-2 flex items-center gap-3 rounded-xl border-2 border-accent bg-accent/10 px-4 py-3">
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent font-display text-sm font-bold text-black">
              {lastRank}
            </div>
            <p className="flex-1 text-sm font-bold text-foreground">Tu posición</p>
            <p className="font-display text-lg tabular-nums text-foreground">
              {lastScore?.toLocaleString()}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; color: string }) {
  return (
    <div className="rounded-2xl border-2 border-border bg-card p-4">
      <div className="mb-2 grid h-9 w-9 place-items-center rounded-lg" style={{ backgroundColor: color + "20", color }}>
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="font-display text-xl tabular-nums text-foreground">{value}</p>
    </div>
  );
}
