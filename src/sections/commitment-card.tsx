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
  const [theme, setTheme] = useLocalStorage<string>("techo-las-lagunas-card-theme-v1", "blue");
  const [phrase, setPhrase] = useLocalStorage<string>("techo-las-lagunas-card-phrase-v1", "default");
  const [tempName, setTempName] = React.useState("");
  const [hydrated, setHydrated] = React.useState(false);
  const { progress } = usePackingChecklist();
  const vibrate = useVibrate();
  const cardRef = React.useRef<HTMLDivElement>(null);

  const CARD_THEMES: Record<string, { gradient: string; accent: string; label: string }> = {
    blue: {
      gradient: "linear-gradient(135deg, #0a1628 0%, #1B3A8C 50%, #2dd4bf 100%)",
      accent: "#F5B800",
      label: "Azul TECHO",
    },
    sunset: {
      gradient: "linear-gradient(135deg, #7c2d12 0%, #dc2626 50%, #F5B800 100%)",
      accent: "#ffffff",
      label: "Atardecer",
    },
    forest: {
      gradient: "linear-gradient(135deg, #064e3b 0%, #0F766E 50%, #2dd4bf 100%)",
      accent: "#F5B800",
      label: "Comunidad",
    },
    night: {
      gradient: "linear-gradient(135deg, #000000 0%, #1e1b4b 50%, #4c1d95 100%)",
      accent: "#F5B800",
      label: "Noche",
    },
  };

  const CARD_PHRASES: Record<string, { text: string; label: string }> = {
    default: { text: commitment.badgeText, label: "Listx para Las Lagunas" },
    construir: { text: "Construyo a la par", label: "Construyo a la par" },
    cuidar: { text: "Cuido a mi cuadrilla", label: "Cuido a mi cuadrilla" },
    barrio: { text: "Entro al barrio con respeto", label: "Respeto al barrio" },
  };

  const currentTheme = CARD_THEMES[theme] ?? CARD_THEMES.blue;
  const currentPhrase = CARD_PHRASES[phrase] ?? CARD_PHRASES.default;

  const getCardGradient = () => currentTheme.gradient;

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

      {/* Selectores de personalización de tarjeta (solo si comprometido) */}
      <AnimatePresence>
        {hydrated && committed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-auto mt-6 max-w-md overflow-hidden"
          >
            <div className="rounded-2xl border-2 border-white/20 bg-white/5 p-4 backdrop-blur-sm">
              <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/70">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                Personalizá tu tarjeta
              </p>

              {/* Selector de gradiente */}
              <p className="mb-1.5 text-[11px] text-white/60">Color de fondo</p>
              <div className="mb-3 flex flex-wrap gap-2">
                {Object.entries(CARD_THEMES).map(([key, t]) => (
                  <button
                    key={key}
                    onClick={() => {
                      vibrate(10);
                      setTheme(key);
                    }}
                    aria-label={`Tema ${t.label}`}
                    aria-pressed={theme === key}
                    className="relative h-9 w-9 rounded-lg border-2 transition-all"
                    style={{
                      background: t.gradient,
                      borderColor: theme === key ? t.accent : "rgba(255,255,255,0.2)",
                      boxShadow: theme === key ? `0 0 0 2px ${t.accent}` : "none",
                    }}
                  />
                ))}
              </div>

              {/* Selector de frase */}
              <p className="mb-1.5 text-[11px] text-white/60">Frase del badge</p>
              <div className="flex flex-wrap gap-2">
                {Object.entries(CARD_PHRASES).map(([key, p]) => (
                  <button
                    key={key}
                    onClick={() => {
                      vibrate(10);
                      setPhrase(key);
                    }}
                    aria-pressed={phrase === key}
                    className="rounded-full border px-3 py-1 text-xs font-medium transition-all"
                    style={{
                      backgroundColor: phrase === key ? "var(--accent)" : "rgba(255,255,255,0.1)",
                      borderColor: phrase === key ? "var(--accent)" : "rgba(255,255,255,0.2)",
                      color: phrase === key ? "#000" : "rgba(255,255,255,0.8)",
                    }}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tarjeta digital + acciones — estilo credential pass */}
      <AnimatePresence>
        {hydrated && committed && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="mx-auto mt-10 max-w-sm"
          >
            {/* Confeti de celebración */}
            <CelebrationConfetti />

            {/* Stack effect: tarjeta trasera */}
            <div className="relative" style={{ perspective: "1000px" }}>
              {/* Tarjeta trasera (blanca, visible por izquierda) */}
              <div
                className="absolute inset-0 -left-2 -top-2 rounded-2xl border-2 opacity-30"
                style={{
                  backgroundColor: "rgba(255,255,255,0.1)",
                  borderColor: "rgba(255,255,255,0.2)",
                  transform: "rotate(-3deg)",
                }}
                aria-hidden="true"
              />

              {/* La tarjeta principal — inclinada con gradiente */}
              <div
                ref={cardRef}
                className="relative overflow-hidden rounded-2xl shadow-2xl"
                style={{
                  transform: "rotate(-5deg)",
                  background: getCardGradient(),
                  aspectRatio: "0.63",
                }}
              >
                {/* Highlight especular sutil */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 40%, transparent 60%, rgba(255,255,255,0.05) 100%)",
                  }}
                  aria-hidden="true"
                />

                {/* Contenido de la tarjeta */}
                <div className="relative flex h-full flex-col justify-between p-5 text-white">
                  {/* Header: labels extremos */}
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/60">
                        Identity Pass
                      </p>
                      <p className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.2em] text-white/60">
                        Permanent Card
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/60">
                        TECHO
                      </p>
                      <p className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.2em] text-white/60">
                        Salta
                      </p>
                    </div>
                  </div>

                  {/* Centro: nombre + rol */}
                  <div className="my-3">
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/50">
                      Voluntarix
                    </p>
                    <h3 className="font-display text-2xl uppercase leading-none text-white sm:text-3xl">
                      {name || "Voluntarix nuevx"}
                    </h3>
                    {/* Línea separadora */}
                    <div className="my-2 h-px bg-white/20" />
                    <p className="text-[11px] font-light text-white/80">
                      {currentPhrase.text}
                    </p>
                  </div>

                  {/* Metadata en grid 2x2 */}
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <p className="text-[8px] font-bold uppercase tracking-wider text-white/50">
                        Reference ID
                      </p>
                      <p className="font-mono text-[10px] text-white/90">
                        #{construction.barrioName.replace(/\s/g, "").toUpperCase().slice(0, 4)}
                        {String(progress).padStart(2, "0")}
                        {construction.housingCount}
                      </p>
                    </div>
                    <div>
                      <p className="text-[8px] font-bold uppercase tracking-wider text-white/50">
                        Progreso
                      </p>
                      <p className="font-mono text-[10px] text-white/90">{progress}%</p>
                    </div>
                    <div>
                      <p className="text-[8px] font-bold uppercase tracking-wider text-white/50">
                        Barrio
                      </p>
                      <p className="text-[10px] text-white/90">{construction.barrioName}</p>
                    </div>
                    <div>
                      <p className="text-[8px] font-bold uppercase tracking-wider text-white/50">
                        Fechas
                      </p>
                      <p className="text-[10px] text-white/90">14-16 ago 2026</p>
                    </div>
                  </div>

                  {/* Footer: logo + tagline */}
                  <div className="mt-3 flex items-end justify-between">
                    <div>
                      <p className="font-display text-sm uppercase text-white">
                        TECHO Argentina
                      </p>
                      <p className="text-[7px] uppercase tracking-[0.2em] text-white/50">
                        Construyendo dignidad
                      </p>
                    </div>
                    <Heart className="h-4 w-4 fill-accent text-accent" />
                  </div>
                </div>
              </div>
            </div>

            {/* Acciones */}
            <div className="mt-8 flex flex-col gap-2 sm:flex-row">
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
