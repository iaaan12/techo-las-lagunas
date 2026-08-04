"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Home, Users, Calendar, Hammer } from "lucide-react";
import { constructionConfig } from "@/data/constructionConfig";
import { useCountUp } from "@/hooks/use-count-up";

interface Stat {
  icon: React.ReactNode;
  value: number;
  suffix?: string;
  label: string;
}

function StatItem({ stat, delay }: { stat: Stat; delay: number }) {
  const { ref, display } = useCountUp(stat.value);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="flex flex-col items-center gap-1 rounded-2xl border border-white/20 bg-white/5 p-3 backdrop-blur-sm sm:flex-row sm:gap-3 sm:p-4"
    >
      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent/20 text-accent">
        {stat.icon}
      </div>
      <div className="text-center sm:text-left">
        <div className="font-display text-2xl tabular-nums leading-none text-white sm:text-3xl">
          <span ref={ref}>{display}</span>
          {stat.suffix}
        </div>
        <div className="mt-0.5 text-[10px] font-bold uppercase tracking-widest text-white/70 sm:text-xs">
          {stat.label}
        </div>
      </div>
    </motion.div>
  );
}

export function HeroStats() {
  const { construction } = constructionConfig;
  const stats: Stat[] = [
    { icon: <Calendar className="h-5 w-5" />, value: 3, label: "Días" },
    { icon: <Home className="h-5 w-5" />, value: construction.housingCount, label: "Viviendas" },
    { icon: <Users className="h-5 w-5" />, value: 6, label: "Roles" },
    { icon: <Hammer className="h-5 w-5" />, value: 1, suffix: " barrio", label: "Las Lagunas" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.6 }}
      className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3"
    >
      {stats.map((s, i) => (
        <StatItem key={i} stat={s} delay={i * 0.1} />
      ))}
    </motion.div>
  );
}
