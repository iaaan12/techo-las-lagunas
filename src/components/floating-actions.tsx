"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUp, Share2, Download, MessageCircle, Hammer, Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { constructionConfig } from "@/data/constructionConfig";
import { usePWAInstall } from "@/hooks/use-pwa-install";
import { useVibrate } from "@/hooks/use-vibrate";
import { toast } from "sonner";

export function FloatingActions() {
  const [showTop, setShowTop] = React.useState(false);
  const { canInstall, promptInstall } = usePWAInstall();
  const vibrate = useVibrate();
  const { links } = constructionConfig;

  React.useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => {
    vibrate(10);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const share = async () => {
    vibrate(10);
    const shareData = {
      title: "Construcción Colectiva Las Lagunas",
      text: "Guía interactiva para el voluntariado nuevo — TECHO Salta",
      url: typeof window !== "undefined" ? window.location.href : "",
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // user cancelled
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareData.url);
        toast.success("Link copiado al portapapeles");
      } catch {
        toast.error("No se pudo copiar");
      }
    }
  };

  const install = async () => {
    vibrate(15);
    const ok = await promptInstall();
    if (ok) toast.success("¡Guía instalada!");
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {canInstall && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: 20 }}
          >
            <Button
              onClick={install}
              size="icon"
              aria-label="Instalar guía en tu dispositivo"
              className="h-12 w-12 rounded-full bg-accent text-black shadow-lg hover:bg-accent/90"
            >
              <Download className="h-5 w-5" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, scale: 0.8, x: 20 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
      >
        <Button
          asChild
          size="icon"
          aria-label="Abrir grupo de WhatsApp"
          className="h-12 w-12 rounded-full bg-green-600 text-white shadow-lg hover:bg-green-700"
        >
          <a
            href={links.whatsappGroup.startsWith("[") ? undefined : links.whatsappGroup}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              if (links.whatsappGroup.startsWith("[")) {
                e.preventDefault();
                toast.info("Link del grupo a confirmar");
              }
            }}
          >
            <MessageCircle className="h-5 w-5" />
          </a>
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8, x: 20 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
      >
        <Button
          onClick={share}
          size="icon"
          aria-label="Compartir esta guía"
          className="h-12 w-12 rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90"
        >
          <Share2 className="h-5 w-5" />
        </Button>
      </motion.div>

      <AnimatePresence>
        {showTop && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: 20 }}
          >
            <Button
              onClick={scrollTop}
              size="icon"
              aria-label="Volver arriba"
              className="h-12 w-12 rounded-full bg-foreground text-background shadow-lg hover:bg-foreground/90"
            >
              <ArrowUp className="h-5 w-5" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function SiteFooter() {
  const { construction, links } = constructionConfig;
  return (
    <footer className="mt-auto bg-blueprint text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div className="sm:col-span-2">
            <div className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-black">
                <Hammer className="h-5 w-5" />
              </span>
              <span className="font-display text-xl uppercase">
                Las Lagunas
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm text-white/80">
              {construction.slogan}
            </p>
            <p className="mt-2 text-xs text-white/60">{construction.organizer}</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="mb-3 font-display text-sm uppercase tracking-wider text-accent">
              TECHO
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href={links.website} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-accent">
                  Sitio web
                </a>
              </li>
              <li>
                <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-accent">
                  Instagram
                </a>
              </li>
              <li>
                <a href={links.facebook} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-accent">
                  Facebook
                </a>
              </li>
            </ul>
          </div>

          {/* Datos */}
          <div>
            <h4 className="mb-3 font-display text-sm uppercase tracking-wider text-accent">
              La construcción
            </h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li>{construction.barrioName}</li>
              <li>{construction.sede} · {construction.province}</li>
              <li>{construction.subtitle}</li>
              <li>{construction.housingCount} viviendas</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="flex items-center gap-1.5 text-xs text-white/60">
            Construido con <Heart className="h-3.5 w-3.5 fill-accent text-accent" /> por el voluntariado de TECHO Salta
          </p>
          <p className="text-xs text-white/40">
            Esta guía es editable. Configurá los datos en{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono">
              src/data/constructionConfig.ts
            </code>
          </p>
        </div>
      </div>
    </footer>
  );
}
