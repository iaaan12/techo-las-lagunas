"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Crown, Flame, Target, Trophy, TrendingUp, Globe, RefreshCw } from "lucide-react";
import type { LeaderboardEntry, PlayerGlobalStats } from "@/types/minigame-competitive";
import { formatRank } from "@/lib/minigame/scoring";
import { fetchOnlineLeaderboard } from "@/lib/minigame/onlineLeaderboard";
import { cn } from "@/lib/utils";

interface Props {
  localLeaderboard: LeaderboardEntry[];
  globalStats: PlayerGlobalStats;
  lastScore?: number;
}

export function LeaderboardPanel({ localLeaderboard, globalStats, lastScore }: Props) {
  const [onlineEntries, setOnlineEntries] = React.useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [view, setView] = React.useState<"online" | "local">("online");

  const loadOnline = React.useCallback(async () => {
    setLoading(true);
    const entries = await fetchOnlineLeaderboard();
    setOnlineEntries(entries);
    setLoading(false);
  }, []);

  React.useEffect(() => {
    loadOnline();
  }, [loadOnline]);

  const entries = view === "online" ? onlineEntries : localLeaderboard;
  const lastRank = lastScore !== undefined
    ? entries.filter((e) => e.score >= lastScore).findIndex((e) => e.score === lastScore) + 1
    : undefined;

  return (
    <div className="space-y-4">
      {/* Stats globales */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <StatCard icon={Crown} label="Mejor" value={globalStats.bestScore > 0 ? globalStats.bestScore.toLocaleString() : "—"} color="#FF8C00" />
        <StatCard icon={Trophy} label="Trofeos" value={`${globalStats.totalTrophies.length}`} color="#8b5cf6" />
        <StatCard icon={Target} label="Partidas" value={`${globalStats.totalGames}`} color="#2196F3" />
        <StatCard icon={Flame} label="Racha" value={`${globalStats.streak}d`} color="#FF4444" />
      </div>

      {/* AVG */}
      <div className="flex items-center justify-between rounded-xl bg-[#1E2026] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-[#FF8C00]" />
          <span className="text-xs font-bold uppercase tracking-wide text-[#8B8F98]">Score promedio</span>
        </div>
        <span className="font-display text-lg tabular-nums text-[#FF8C00]">
          {globalStats.avgScore > 0 ? globalStats.avgScore.toLocaleString() : "—"}
        </span>
      </div>

      {/* Toggle online/local */}
      <div className="flex gap-1 rounded-xl bg-[#16181D] p-1">
        <button
          onClick={() => setView("online")}
          className={cn(
            "flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold uppercase tracking-wide transition-colors",
            view === "online" ? "bg-[#FF8C00] text-black" : "text-[#8B8F98] hover:text-white"
          )}
        >
          <Globe className="h-3.5 w-3.5" />
          Global
        </button>
        <button
          onClick={() => setView("local")}
          className={cn(
            "flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold uppercase tracking-wide transition-colors",
            view === "local" ? "bg-[#FF8C00] text-black" : "text-[#8B8F98] hover:text-white"
          )}
        >
          <Trophy className="h-3.5 w-3.5" />
          Local
        </button>
      </div>

      {view === "online" && (
        <button
          onClick={loadOnline}
          disabled={loading}
          className="flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-xs text-[#8B8F98] transition-colors hover:text-white"
        >
          <RefreshCw className={cn("h-3 w-3", loading && "animate-spin")} />
          {loading ? "Cargando..." : "Actualizar ranking"}
        </button>
      )}

      {/* Ranking list */}
      {entries.length === 0 ? (
        <div className="rounded-xl border border-[#2C2F36] bg-[#16181D] p-8 text-center">
          <Trophy className="mx-auto mb-2 h-8 w-8 text-[#2C2F36]" />
          <p className="text-sm text-[#8B8F98]">
            {view === "online" ? "Todavía no hay partidas globales. ¡Sé el primero!" : "Todavía no hay partidas locales."}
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
                    ? "bg-[#1E2026] ring-1 ring-[#FF8C00]"
                    : rank <= 3
                      ? "bg-[#1E2026]"
                      : "bg-[#16181D]"
                )}
              >
                {/* Rank */}
                <div className={cn(
                  "grid h-7 w-7 shrink-0 place-items-center rounded-full font-display text-xs font-bold",
                  rank === 1 && "bg-[#FFD700] text-black",
                  rank === 2 && "bg-[#C0C0C0] text-black",
                  rank === 3 && "bg-[#CD7F32] text-white",
                  rank > 3 && "bg-[#2C2F36] text-[#8B8F98]"
                )}>
                  {rank}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-bold text-white">
                    {entry.name || "Voluntarix"}
                  </p>
                  <p className="text-[10px] text-[#8B8F98]">
                    {entry.mode === "career" ? "Trayectoria" : "Rápida"} · {entry.role}
                  </p>
                </div>

                {/* Trofeos */}
                {entry.trophies.length > 0 && (
                  <div className="hidden items-center gap-0.5 text-[10px] text-[#8B8F98] sm:flex">
                    <Trophy className="h-3 w-3 text-[#FF8C00]" />
                    {entry.trophies.length}
                  </div>
                )}

                {/* Score */}
                <div className="text-right">
                  <span className="font-display text-base tabular-nums text-[#FF8C00]">
                    {entry.score.toLocaleString()}
                  </span>
                  <span className="ml-0.5 text-[10px] text-[#8B8F98]">pts</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Tu posición si no estás en top 20 */}
      {lastRank !== undefined && lastRank > 20 && (
        <div className="flex items-center gap-3 rounded-lg bg-[#1E2026] px-3 py-2.5 ring-1 ring-[#FF8C00]">
          <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#FF8C00] font-display text-xs font-bold text-black">
            {lastRank}
          </div>
          <p className="flex-1 text-sm font-bold text-white">Tu posición</p>
          <span className="font-display text-base tabular-nums text-[#FF8C00]">
            {lastScore?.toLocaleString()}
          </span>
        </div>
      )}
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; color: string }) {
  return (
    <div className="rounded-xl bg-[#16181D] p-3">
      <div className="mb-1.5 grid h-8 w-8 place-items-center rounded-lg" style={{ backgroundColor: color + "15", color }}>
        <Icon className="h-4 w-4" />
      </div>
      <p className="text-[9px] font-bold uppercase tracking-wide text-[#8B8F98]">{label}</p>
      <p className="font-display text-lg tabular-nums text-white">{value}</p>
    </div>
  );
}
