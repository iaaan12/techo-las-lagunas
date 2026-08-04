"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap, Phone, MapPin, Shield, Droplet, X, ChevronUp, ChevronDown,
} from "lucide-react";
import { constructionConfig } from "@/data/constructionConfig";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useVibrate } from "@/hooks/use-vibrate";
import { cn } from "@/lib/utils";

const DISMISS_KEY = "techo-las-lagunas-quickaccess-dismissed-v1";

export function QuickAccessWidget() {
  const [open, setOpen] = React.useState(false);
  const [dismissed, setDismissed] = useLocalStorage<boolean>(DISMISS_KEY, false);
  const [mounted, setMounted] = React.useState(false);
  const vibrate = useVibrate();
  const { emergencyPhones } = constructionConfig;

  React.useEffect(() => setMounted(true), []);
  if (!mounted || dismissed) return null;

  const quickActions = [
    {
      icon: Phone,
      label: "Emergencias",
      sublabel: "107 · 911 · 100",
      href: "tel:107",
      color: "#DC2626",
    },
    {
      icon: MapPin,
      label: "Escuela sede",
      sublabel: "Cómo llegar",
      href: "#barrio",
      color: "#1B3A8C",
    },
    {
      icon: Shield,
      label: "Seguridad",
      sublabel: "Normas clave",
      href: "#seguridad",
      color: "#0EA5E9",
    },
    {
      icon: Droplet,
      label: "Hidratate",
      sublabel: "Recordatorio",
      href: "#cuidado",
      color: "#0F766E",
    },
  ];

  return (
    <div className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 sm:left-4 sm:translate-x-0">
      <AnimatePresence mode="wait">
        {open ? (
          <motion.div
            key="expanded"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="w-[min(92vw,360px)] overflow-hidden rounded-2xl border-2 border-primary bg-card shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-primary p-3 text-primary-foreground">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-accent" />
                <span className="font-display text-sm uppercase tracking-wide">
                  Acceso rápido
                </span>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => {
                    vibrate(10);
                    setOpen(false);
                  }}
                  aria-label="Contraer"
                  className="grid h-6 w-6 place-items-center rounded hover:bg-white/20"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
                <button
                  onClick={() => {
                    vibrate(15);
                    setDismissed(true);
                  }}
                  aria-label="Cerrar widget"
                  className="grid h-6 w-6 place-items-center rounded hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Quick actions */}
            <div className="grid grid-cols-2 gap-2 p-3">
              {quickActions.map((a) => (
                <a
                  key={a.label}
                  href={a.href}
                  onClick={() => vibrate(10)}
                  className="group flex flex-col items-start gap-1 rounded-xl border-2 border-border p-3 transition-all hover:-translate-y-0.5 hover:border-primary/40"
                >
                  <div
                    className="grid h-9 w-9 place-items-center rounded-lg"
                    style={{ backgroundColor: `${a.color}1a`, color: a.color }}
                  >
                    <a.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-foreground">
                      {a.label}
                    </p>
                    <p className="text-[10px] text-muted-foreground">{a.sublabel}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Emergency numbers */}
            <div className="border-t border-border bg-muted/50 p-3">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Teléfonos de emergencia
              </p>
              <div className="flex flex-wrap gap-1.5">
                {emergencyPhones.slice(0, 3).map((e, i) => (
                  <a
                    key={i}
                    href={e.number.startsWith("[") ? undefined : `tel:${e.number}`}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full bg-card px-2 py-1 text-xs font-medium border border-border",
                      !e.number.startsWith("[") && "hover:border-destructive/40"
                    )}
                  >
                    <Phone className="h-3 w-3 text-destructive" />
                    <span className="text-muted-foreground">{e.label}:</span>
                    <span className="font-mono font-bold text-foreground">{e.number}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.button
            key="collapsed"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => {
              vibrate(15);
              setOpen(true);
            }}
            aria-label="Abrir acceso rápido"
            className="flex items-center gap-2 rounded-full border-2 border-accent bg-card px-4 py-2.5 shadow-lg transition-transform hover:scale-105"
          >
            <div className="grid h-7 w-7 place-items-center rounded-full bg-accent text-black">
              <Zap className="h-4 w-4" />
            </div>
            <div className="text-left">
              <p className="text-[10px] font-bold uppercase leading-none tracking-widest text-muted-foreground">
                Durante la construcción
              </p>
              <p className="font-display text-sm uppercase leading-none">
                Acceso rápido
              </p>
            </div>
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
