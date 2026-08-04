"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BadgeCheck, X } from "lucide-react";
import { useVisitedSections } from "@/hooks/use-visited-sections";
import { NAV_ITEMS } from "@/data/nav-items";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useVibrate } from "@/hooks/use-vibrate";

const DISMISS_KEY = "techo-sticky-cta-dismissed-v1";

/** Sticky CTA que aparece al 80% de progreso de lectura, invitando a generar la credencial. */
export function StickyCredentialCTA() {
  const { visitedCount, totalCount, hydrated } = useVisitedSections(
    NAV_ITEMS.map((n) => n.id)
  );
  const [dismissed, setDismissed] = useLocalStorage<boolean>(DISMISS_KEY, false);
  const vibrate = useVibrate();

  const progress = totalCount > 0 ? visitedCount / totalCount : 0;
  const shouldShow = hydrated && progress >= 0.8 && progress < 1 && !dismissed;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-sm sm:left-1/2 sm:right-auto sm:w-96 sm:-translate-x-1/2"
        >
          <div className="flex items-center gap-3 rounded-2xl border-2 border-accent bg-card p-3 shadow-2xl">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent text-black">
              <BadgeCheck className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-foreground">
                ¡Ya estás casi listx!
              </p>
              <p className="text-xs text-muted-foreground">
                Generá tu credencial de voluntarix.
              </p>
            </div>
            <button
              onClick={() => {
                vibrate(15);
                document.getElementById("compromiso")?.scrollIntoView({ behavior: "smooth" });
                setDismissed(true);
              }}
              className="shrink-0 rounded-lg bg-accent px-3 py-2 text-xs font-bold text-black transition-colors hover:bg-accent/90"
            >
              Crear
            </button>
            <button
              onClick={() => {
                vibrate(10);
                setDismissed(true);
              }}
              aria-label="Cerrar"
              className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
