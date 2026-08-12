"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Crown, Flame, Target, Trophy, TrendingUp } from "lucide-react";
import type { LeaderboardEntry, PlayerGlobalStats } from "@/types/minigame-competitive";
import { cn } from "@/lib/utils";

interface Props {
  localLeaderboard: LeaderboardEntry[];
  globalStats: PlayerGlobalStats;
  lastScore?: number;
}

export function LeaderboardPanel({ localLeaderboard, globalStats, lastScore }: Props) {
  const entries = localLeaderboard;
  const lastRank = lastScore !== undefined
    ? entries.filter((e) => e.score >= lastScore).findIndex((e) => e.score === lastScore) + 1
    : undefined;

  return (
    <div className="space-y-4">
      {/* Stats globales */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <StatCard icon={Crown} label="Mejor" value={globalStats.bestScore > 0 ? globalStats.bestScore.toLocaleString() : "—"} color="#f59e0b" />
        <StatCard icon={Trophy} label="Trofeos" value={`${globalStats.totalTrophies.length}`} color="#8b5cf6" />
        <StatCard icon={Target} label="Partidas" value={`${globalStats.totalGames}`} color="#2196F3" />
        <StatCard icon={Flame} label="Racha" value={`${globalStats.streak}d`} color="#FF4444" />
      </div>

      {/* AVG */}
      <div className="flex items-center justify-between rounded-xl bg-muted/40 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-primary" />
          <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Score promedio</span>
        </div>
        <span className="font-display text-lg tabular-nums text-primary">
          {globalStats.avgScore > 0 ? globalStats.avgScore.toLocaleString() : "—"}
        </span>
      </div>

      {/* Ranking local */}
      <div>
        <h3 className="mb-3 flex items-center gap-2 font-display text-lg uppercase text-foreground">
          <Crown className="h-5 w-5 text-accent" />
          Ranking en este dispositivo
        </h3>

        {entries.length === 0 ? (
          <div className="rounded-xl border-2 border-dashed border-border p-8 text-center">
            <Trophy className="mx-auto mb-2 h-8 w-8 text-muted-foreground/50" />
            <p className="text-sm text-muted-foreground">
              Todavía no hay partidas. ¡Jugá una para aparecer acá!
            </p>
          </div>
        ) : (
          <div className="space-y-1.5">
            {entries.slice(0, 20).map((entry, i) => {
              const rank = i + 1;
              const isLast = lastScore !== undefined && entry.score === lastScore && rank === lastRank;
              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all",
                    isLast
                      ? "bg-muted ring-2 ring-accent"
                      : rank <= 3
                        ? "bg-muted/60"
                        : "bg-muted/30"
                  )}
                >
                  <div className={cn(
                    "grid h-7 w-7 shrink-0 place-items-center rounded-full font-display text-xs font-bold",
                    rank === 1 && "bg-yellow-400 text-black",
                    rank === 2 && "bg-gray-300 text-black",
                    rank === 3 && "bg-amber-600 text-white",
                    rank > 3 && "bg-muted text-muted-foreground"
                  )}>
                    {rank}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm font-bold text-foreground">
                      {entry.name || "Voluntarix"}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {entry.mode === "career" ? "Trayectoria" : "Rápida"} · {entry.role}
                    </p>
                  </div>

                  {entry.trophies.length > 0 && (
                    <div className="hidden items-center gap-0.5 text-[10px] text-muted-foreground sm:flex">
                      <Trophy className="h-3 w-3 text-accent" />
                      {entry.trophies.length}
                    </div>
                  )}

                  <div className="text-right">
                    <span className="font-display text-base tabular-nums text-primary">
                      {entry.score.toLocaleString()}
                    </span>
                    <span className="ml-0.5 text-[10px] text-muted-foreground">pts</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {lastRank !== undefined && lastRank > 20 && (
          <div className="mt-2 flex items-center gap-3 rounded-lg bg-muted px-3 py-2.5 ring-2 ring-accent">
            <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent font-display text-xs font-bold text-accent-foreground">
              {lastRank}
            </div>
            <p className="flex-1 text-sm font-bold text-foreground">Tu posición</p>
            <span className="font-display text-base tabular-nums text-primary">
              {lastScore?.toLocaleString()}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; color: string }) {
  return (
    <div className="rounded-xl bg-muted/30 p-3">
      <div className="mb-1.5 grid h-8 w-8 place-items-center rounded-lg" style={{ backgroundColor: color + "15", color }}>
        <Icon className="h-4 w-4" />
      </div>
      <p className="text-[9px] font-bold uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="font-display text-lg tabular-nums text-foreground">{value}</p>
    </div>
  );
}
