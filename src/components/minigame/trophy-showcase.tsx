"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Crown, Medal, Award, Zap, Scale, BatteryFull, Trophy, Star, Flame, ShieldCheck, Footprints } from "lucide-react";
import type { Trophy as TrophyType, TrophyCategory } from "@/types/minigame-competitive";
import { cn } from "@/lib/utils";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  footprints: Footprints,
  medal: Medal,
  award: Award,
  crown: Crown,
  zap: Zap,
  scale: Scale,
  "battery-full": BatteryFull,
  trophy: Trophy,
  star: Star,
  flame: Flame,
  "shield-check": ShieldCheck,
};

const CATEGORY_LABELS: Record<TrophyCategory, string> = {
  score: "Puntuación",
  speed: "Velocidad",
  balance: "Equilibrio",
  mastery: "Maestría",
  social: "Constancia",
  special: "Especiales",
};

interface Props {
  trophies: TrophyType[];
  unlockedIds: string[];
}

export function TrophyShowcase({ trophies, unlockedIds }: Props) {
  const [filter, setFilter] = React.useState<TrophyCategory | "all">("all");
  const unlockedSet = new Set(unlockedIds);

  const filtered = filter === "all" ? trophies : trophies.filter((t) => t.category === filter);
  const categories: (TrophyCategory | "all")[] = ["all", "score", "speed", "balance", "mastery", "social", "special"];

  return (
    <div>
      {/* Filtros */}
      <div className="mb-4 flex flex-wrap gap-1.5">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide transition-colors",
              filter === cat
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/70"
            )}
          >
            {cat === "all" ? "Todos" : CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      {/* Grid de trofeos */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((trophy, i) => {
          const isUnlocked = unlockedSet.has(trophy.id);
          const Icon = ICONS[trophy.icon] ?? Trophy;
          return (
            <motion.div
              key={trophy.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className={cn(
                "relative flex flex-col items-center rounded-2xl border-2 p-4 text-center transition-all",
                isUnlocked ? "border-border bg-card shadow-md" : "border-dashed border-border/50 bg-muted/20 opacity-60"
              )}
            >
              {/* Icono del trofeo */}
              <div
                className={cn(
                  "mb-2 grid h-12 w-12 place-items-center rounded-xl",
                  isUnlocked ? "shadow-lg" : "grayscale"
                )}
                style={{
                  backgroundColor: isUnlocked ? trophy.color + "20" : "rgba(0,0,0,0.1)",
                  color: isUnlocked ? trophy.color : undefined,
                }}
              >
                <Icon className="h-6 w-6" />
              </div>

              {/* Nombre */}
              <p className={cn(
                "text-xs font-bold uppercase leading-tight",
                isUnlocked ? "text-foreground" : "text-muted-foreground"
              )}>
                {trophy.name}
              </p>

              {/* Descripción */}
              <p className="mt-1 text-[10px] leading-tight text-muted-foreground">
                {isUnlocked ? trophy.description : trophy.condition}
              </p>

              {/* Badge de desbloqueo */}
              {isUnlocked && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.05 + 0.3, type: "spring" }}
                  className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-green-500 text-white shadow-md"
                >
                  <svg viewBox="0 0 24 24" className="h-3 w-3 fill-current">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Contador */}
      <p className="mt-4 text-center text-sm text-muted-foreground">
        <span className="font-bold text-foreground">{unlockedIds.length}</span>
        {" / "}
        {trophies.length} trofeos desbloqueados
      </p>
    </div>
  );
}
