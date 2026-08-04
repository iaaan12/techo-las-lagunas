"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart, Download, Share2, Check, Sparkles, BadgeCheck, Pencil, CheckCheck,
} from "lucide-react";
import { SectionShell, SectionHeader, Reveal } from "@/components/section-block";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { constructionConfig } from "@/data/constructionConfig";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { usePackingChecklist } from "@/hooks/use-packing-checklist";
import { useVibrate } from "@/hooks/use-vibrate";
import { toast } from "sonner";
import { toPng } from "html-to-image";

export function CommitmentCard() {
  const { construction, commitment } = constructionConfig;
  const [committed, setCommitted] = useLocalStorage<boolean>(
    "techo-las-lagunas-commitment-v1",
    false
  );
  const [name, setName] = useLocalStorage<string>("techo-las-lagunas-name-v1", "");
  const [tempName, setTempName] = React.useState("");
  const [hydrated, setHydrated] = React.useState(false);
  const { progress } = usePackingChecklist();
  const vibrate = useVibrate();
  const cardRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => setHydrated(true), []);

  const handleCommit = () => {
    vibrate([15, 40, 15, 40, 30]);
    setCommitted((v) => !v);
    if (!committed) toast.success("¡Compromiso asumido! 🏗️");
  };

  const handleDownload = async () => {
    if (!cardRef.current) return;
    vibrate(20);
    try {
      const dataUrl = await toPng(cardRef.current, {
        quality: 0.95,
        pixelRatio: 2,
        cacheBust: true,
      });
      const link = document.createElement("a");
      link.download = `listx-para-las-lagunas${name ? `-${name}` : ""}.png`;
      link.href = dataUrl;
      link.click();
      toast.success("Tarjeta descargada");
    } catch {
      toast.error("No se pudo generar la imagen");
    }
  };

  const handleShare = () => {
    const text = `✊ ${name || "Estoy"} listx para la Construcción Colectiva Las Lagunas 🏗️\n14, 15 y 16 de agosto · Salta\n${commitment.badgeText}\nProgreso del checklist: ${progress}%`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  const saveName = () => {
    vibrate(10);
    setName(tempName.trim());
    toast.success("Nombre guardado");
  };

  return (
    <SectionShell id="compromiso" className="bg-blueprint text-white">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-widest text-black">
          <Sparkles className="h-3.5 w-3.5" />
          Cierre
        </div>
        <h2 className="font-display text-4xl uppercase leading-[0.95] sm:text-5xl md:text-6xl">
          Tu compromiso
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-white/85 sm:text-lg">
          Marcar este compromiso es decirte a vos mismx que venís dispuestx a
          cuidar y a construir. No es un trámite: es un sello.
        </p>
      </div>

      {/* Checkbox de compromiso */}
      <Reveal className="mx-auto mt-10 max-w-2xl">
        <label className="flex cursor-pointer items-start gap-4 rounded-3xl border-2 border-white/30 bg-white/5 p-5 backdrop-blur-sm transition-all hover:border-accent sm:p-6">
          <Checkbox
            checked={hydrated && committed}
            onCheckedChange={handleCommit}
            className="mt-1 h-6 w-6 rounded-md border-2 border-white/50 data-[state=checked]:border-accent data-[state=checked]:bg-accent data-[state=checked]:text-black"
          />
          <span className="flex-1 text-left text-base font-medium text-white sm:text-lg">
            {commitment.text}
          </span>
        </label>
      </Reveal>

      {/* Input de nombre opcional */}
      <Reveal className="mx-auto mt-6 max-w-2xl" delay={0.1}>
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Pencil className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
            <Input
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              placeholder="Tu nombre (opcional, para la tarjeta)"
              className="h-12 rounded-xl border-2 border-white/30 bg-white/5 pl-11 pr-4 text-white placeholder:text-white/40"
              maxLength={30}
            />
          </div>
          <Button
            onClick={saveName}
            variant="outline"
            className="h-12 border-white/30 bg-white/5 text-white hover:bg-white/15"
          >
            <CheckCheck className="mr-2 h-4 w-4" /> Guardar nombre
          </Button>
        </div>
      </Reveal>

      {/* Tarjeta digital + acciones */}
      <AnimatePresence>
        {hydrated && committed && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="mx-auto mt-10 max-w-md"
          >
            {/* Confeti de celebración */}
            <CelebrationConfetti />

            {/* La tarjeta */}
            <div
              ref={cardRef}
              className="relative overflow-hidden rounded-3xl border-4 border-accent bg-background p-6 text-foreground shadow-2xl"
            >
              {/* Número de fondo */}
              <div className="pointer-events-none absolute -right-4 -top-8 font-display text-[10rem] leading-none text-primary/5">
                {construction.housingCount}
              </div>
              <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />

              <div className="relative">
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    {commitment.badgeText}
                  </span>
                  <span className="font-display text-2xl tabular-nums text-accent-foreground" style={{ color: "#B45309" }}>
                    {progress}%
                  </span>
                </div>

                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  Voluntarix
                </p>
                <h3 className="font-display text-3xl uppercase leading-none text-foreground">
                  {name || "Voluntarix nuevx"}
                </h3>

                <div className="my-4 h-px bg-border" />

                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  Construcción Colectiva
                </p>
                <h4 className="font-display text-xl uppercase leading-tight text-primary">
                  {construction.barrioName}
                </h4>
                <p className="text-sm text-foreground">{construction.subtitle}</p>
                <p className="text-sm text-muted-foreground">
                  {construction.sede} · {construction.province}
                </p>

                <div className="my-4 h-px bg-border" />

                <div className="flex items-center gap-2">
                  <Heart className="h-4 w-4 fill-accent text-accent" />
                  <span className="text-xs font-medium text-muted-foreground">
                    Construyendo vivienda digna junto a las familias
                  </span>
                </div>
              </div>
            </div>

            {/* Acciones */}
            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <Button
                onClick={handleDownload}
                className="h-12 flex-1 bg-accent text-black hover:bg-accent/90"
              >
                <Download className="mr-2 h-5 w-5" /> Descargar tarjeta
              </Button>
              <Button
                onClick={handleShare}
                variant="outline"
                className="h-12 flex-1 border-white/30 bg-white/5 text-white hover:bg-white/15"
              >
                <Share2 className="mr-2 h-5 w-5" /> Compartir
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionShell>
  );
}

function CelebrationConfetti() {
  const pieces = React.useMemo(
    () =>
      Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.3,
        duration: 1.2 + Math.random() * 1,
        color: ["#1B3A8C", "#F5B800", "#0EA5E9", "#10B981"][i % 4],
        size: 6 + Math.random() * 6,
      })),
    []
  );
  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-visible" aria-hidden="true">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{
            left: `${p.left}%`,
            top: "-10px",
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: "2px",
          }}
          initial={{ y: -10, opacity: 1, rotate: 0 }}
          animate={{ y: 400, opacity: [1, 1, 0], rotate: 360 }}
          transition={{ duration: p.duration, delay: p.delay, ease: "easeIn" }}
        />
      ))}
    </div>
  );
}
