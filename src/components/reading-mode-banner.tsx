"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useReadingMode } from "@/hooks/use-reading-mode";
import { useVibrate } from "@/hooks/use-vibrate";

/** Banner que aparece cuando el modo lectura está activo. */
export function ReadingModeBanner() {
  const { enabled, setEnabled, mounted } = useReadingMode();
  const vibrate = useVibrate();

  if (!mounted || !enabled) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -60, opacity: 0 }}
        className="fixed inset-x-0 top-16 z-40 mx-auto flex max-w-2xl items-center gap-3 rounded-b-2xl border-2 border-t-0 border-accent bg-accent/95 px-4 py-2.5 shadow-lg backdrop-blur-sm sm:top-20"
      >
        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-black/20 text-black">
          <BookOpen className="h-4 w-4" />
        </div>
        <div className="flex-1">
          <p className="text-xs font-bold uppercase tracking-wider text-black">
            Modo lectura activo
          </p>
          <p className="text-[11px] text-black/70">
            Vista simplificada sin widgets interactivos. Ideal para leer tranquilo.
          </p>
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            vibrate(12);
            setEnabled(false);
          }}
          className="h-7 border-black/30 bg-transparent text-xs text-black hover:bg-black/10"
        >
          <X className="mr-1 h-3 w-3" />
          Salir
        </Button>
      </motion.div>
    </AnimatePresence>
  );
}
