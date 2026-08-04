"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Lock, Sparkles, Check, Share2 } from "lucide-react";
import { SectionShell, SectionHeader, Reveal } from "@/components/section-block";
import { DynamicIcon } from "@/components/dynamic-icon";
import { useAchievements } from "@/hooks/use-achievements";
import { useVibrate } from "@/hooks/use-vibrate";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function AchievementsGallery() {
  const { all, unlocked, unlockedCount, totalCount, hydrated } = useAchievements();
  const vibrate = useVibrate();
  const [newlyUnlocked, setNewlyUnlocked] = React.useState<string | null>(null);
  const prevUnlocked = React.useRef<Record<string, boolean>>({});

  // Detectar logros recién desbloqueados para celebrar
  React.useEffect(() => {
    if (!hydrated) return;
    const newOnes = all.filter(
      (a) => unlocked[a.id] && !prevUnlocked.current[a.id]
    );
    if (newOnes.length > 0 && Object.keys(prevUnlocked.current).length > 0) {
      const first = newOnes[0];
      setNewlyUnlocked(first.id);
      vibrate([20, 40, 20]);
      toast.success(`¡Logro desbloqueado: ${first.title}!`, {
        description: first.description,
        duration: 4000,
      });
    }
    prevUnlocked.current = { ...unlocked };
  }, [unlocked, all, hydrated, vibrate]);

  const progress = totalCount > 0 ? Math.round((unlockedCount / totalCount) * 100) : 0;

  return (
    <SectionShell id="logros" className="bg-background">
      <SectionHeader
        id="logros-title"
        sectionId="logros"
        kicker="Tu recorrido"
        title={<>Logros desbloqueados</>}
        subtitle="A medida que recorrés la guía y te preparás, vas sumando logros. Es una forma de acompañarte en el camino hacia Las Lagunas."
      />

      {/* Resumen de progreso */}
      <Reveal className="mb-8 rounded-3xl border-2 border-primary bg-card p-5 shadow-editorial-blue/20 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-editorial-yellow">
              <Trophy className="h-7 w-7" />
            </div>
            <div>
              <p className="font-display text-3xl uppercase leading-none tabular-nums">
                {hydrated ? unlockedCount : 0}
                <span className="text-muted-foreground">/{totalCount}</span>
              </p>
              <p className="text-sm text-muted-foreground">logros desbloqueados</p>
            </div>
          </div>
          <div className="flex-1 min-w-[150px]">
            <div className="mb-1 flex justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
              <span>Progreso total</span>
              <span className="tabular-nums text-primary">{progress}%</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-muted">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-primary via-primary to-accent"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>
      </Reveal>

      {/* Grid de logros */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {all.map((achievement, i) => {
          const isUnlocked = hydrated && !!unlocked[achievement.id];
          const isNew = newlyUnlocked === achievement.id;
          return (
            <Reveal key={achievement.id} delay={i * 0.05}>
              <motion.div
                whileHover={{ y: -3 }}
                className={cn(
                  "relative h-full overflow-hidden rounded-2xl border-2 p-5 transition-all",
                  isUnlocked
                    ? "border-primary bg-card shadow-editorial-yellow"
                    : "border-border bg-muted/30"
                )}
              >
                {/* Badge de "nuevo" */}
                <AnimatePresence>
                  {isNew && (
                    <motion.span
                      initial={{ scale: 0, rotate: -20 }}
                      animate={{ scale: 1, rotate: -8 }}
                      exit={{ scale: 0 }}
                      className="absolute -right-1 -top-1 grid h-10 w-10 place-items-center rounded-full bg-accent text-black shadow-lg"
                    >
                      <Sparkles className="h-4 w-4" />
                    </motion.span>
                  )}
                </AnimatePresence>

                {/* Icono */}
                <div className="mb-3 flex items-center justify-between">
                  <div
                    className={cn(
                      "grid h-12 w-12 place-items-center rounded-xl transition-all",
                      isUnlocked
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground/50"
                    )}
                  >
                    {isUnlocked ? (
                      <DynamicIcon name={achievement.icon} className="h-6 w-6" />
                    ) : (
                      <Lock className="h-5 w-5" />
                    )}
                  </div>
                  {isUnlocked && (
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-green-600 text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>

                {/* Texto */}
                <h3
                  className={cn(
                    "font-display text-base uppercase leading-tight",
                    !isUnlocked && "text-muted-foreground"
                  )}
                >
                  {achievement.title}
                </h3>
                <p
                  className={cn(
                    "mt-1 text-xs leading-relaxed",
                    isUnlocked ? "text-muted-foreground" : "text-muted-foreground/60"
                  )}
                >
                  {isUnlocked ? achievement.description : "Seguí preparándote para desbloquear este logro."}
                </p>

                {/* Botón compartir (solo si desbloqueado) */}
                {isUnlocked && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      vibrate(12);
                      const text = `🏆 ¡Desbloqueé el logro "${achievement.title}" en la guía de la Construcción Colectiva Las Lagunas!\n\n${achievement.description}\n\n¿Te sumás? 🏗️`;
                      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
                    }}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-green-600/30 bg-green-600/10 px-2.5 py-1 text-[11px] font-bold text-green-700 transition-colors hover:bg-green-600/20 dark:text-green-400"
                    aria-label={`Compartir logro ${achievement.title} por WhatsApp`}
                  >
                    <Share2 className="h-3 w-3" />
                    Compartir
                  </button>
                )}
              </motion.div>
            </Reveal>
          );
        })}
      </div>

      {/* Mensaje si todos desbloqueados */}
      <AnimatePresence>
        {hydrated && unlockedCount === totalCount && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 flex items-center gap-4 rounded-2xl border-2 border-accent bg-accent/20 p-5"
          >
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent text-black">
              <Trophy className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-lg uppercase">
                ¡Te preparaste por completo!
              </h3>
              <p className="text-sm text-foreground">
                Desbloqueaste los {totalCount} logros. Estás listx para Las Lagunas. 🏗️
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionShell>
  );
}
