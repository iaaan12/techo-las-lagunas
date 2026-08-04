"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check, Copy, Share2, RotateCcw, Backpack, X, ChevronLeft, ChevronRight,
  PartyPopper, CheckCheck, ListChecks, Link2,
} from "lucide-react";
import { SectionShell, SectionHeader, Reveal } from "@/components/section-block";
import { DynamicIcon } from "@/components/dynamic-icon";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { constructionConfig } from "@/data/constructionConfig";
import { usePackingChecklist } from "@/hooks/use-packing-checklist";
import { useVibrate } from "@/hooks/use-vibrate";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

/* ===== Confeti ligero ===== */
function Confetti({ show }: { show: boolean }) {
  const pieces = React.useMemo(
    () =>
      Array.from({ length: 40 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.5,
        duration: 1.5 + Math.random() * 1.5,
        color: ["#1B3A8C", "#F5B800", "#0EA5E9", "#10B981", "#EF4444"][i % 5],
        size: 6 + Math.random() * 8,
        rotate: Math.random() * 360,
      })),
    []
  );
  if (!show) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-[70]" aria-hidden="true">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className="absolute top-0"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: p.size > 10 ? "50%" : "2px",
          }}
          initial={{ y: -20, opacity: 1, rotate: 0 }}
          animate={{ y: "110vh", opacity: [1, 1, 0], rotate: p.rotate }}
          transition={{ duration: p.duration, delay: p.delay, ease: "easeIn" }}
        />
      ))}
    </div>
  );
}

export function SmartPackingChecklist() {
  const { packingCategories } = constructionConfig;
  const {
    checked, toggle, uncheckAll, checkedCount, totalCount, progress, isComplete,
    pendingItems, pendingRequiredCount, requiredCount, importFromUrl, hydrated,
  } = usePackingChecklist();
  const vibrate = useVibrate();
  const [mochilaMode, setMochilaMode] = React.useState(false);
  const [mochilaIdx, setMochilaIdx] = React.useState(0);

  // Importar estado desde URL si viene con parámetro `s`
  React.useEffect(() => {
    if (!hydrated) return;
    const imported = importFromUrl();
    if (imported) {
      toast.success("Lista importada desde el link compartido");
    }
  }, [hydrated, importFromUrl]);

  const flatItems = React.useMemo(
    () =>
      packingCategories.flatMap((c) =>
        c.items.map((i) => ({ ...i, categoryTitle: c.title, categoryIcon: c.icon }))
      ),
    [packingCategories]
  );

  React.useEffect(() => {
    if (mochilaMode && mochilaIdx >= flatItems.length) setMochilaIdx(0);
  }, [mochilaMode, mochilaIdx, flatItems.length]);

  const handleToggle = (id: string) => {
    vibrate(id && !checked[id] ? 18 : 10);
    toggle(id);
  };

  const handleCopyPending = async () => {
    if (pendingItems.length === 0) {
      toast.success("¡Todo listo! No te falta nada.");
      return;
    }
    const text = `Falta para la Construcción Colectiva Las Lagunas:\n\n${pendingItems
      .map((i) => `☐ ${i.label} (${i.category})`)
      .join("\n")}`;
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Lista copiada al portapapeles");
    } catch {
      toast.error("No se pudo copiar");
    }
  };

  const handleShareWhatsApp = () => {
    const text =
      pendingItems.length === 0
        ? "¡Ya tengo todo listo para la Construcción Colectiva Las Lagunas! 🏗️"
        : `Me falta para la Construcción Colectiva Las Lagunas:\n\n${pendingItems
            .map((i) => `☐ ${i.label}`)
            .join("\n")}`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  const handleShareLink = async () => {
    vibrate(10);
    // Codificar estado del checklist en URL (base64 de los ids pendientes)
    const pendingIds = pendingItems.map((i) => i.id);
    if (pendingIds.length === 0) {
      toast.success("¡Todo listo! No hay nada para compartir.");
      return;
    }
    const state = btoa(encodeURIComponent(JSON.stringify(pendingIds)));
    const shareUrl = `${window.location.origin}${window.location.pathname}#checklist&s=${state}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast.success("Link con tu lista copiado", {
        description: "Pegalo en WhatsApp para que alguien vea qué te falta.",
      });
    } catch {
      toast.error("No se pudo copiar el link");
    }
  };

  return (
    <SectionShell id="checklist" className="bg-background">
      <SectionHeader
        id="checklist-title"
        sectionId="checklist"
        kicker="Checklist inteligente"
        title={<>Qué llevar</>}
        subtitle="Marcá lo que ya tenés listo. Se guarda solo en tu navegador, así podés volver a consultarlo cuando quieras."
      />

      {/* Barra de progreso general + acciones */}
      <Reveal className="mb-8 rounded-3xl border-2 border-border bg-card p-5 shadow-editorial-blue/20 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex-1 min-w-[200px]">
            <div className="mb-2 flex items-baseline justify-between">
              <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                Progreso
              </span>
              <span className="font-display text-2xl tabular-nums text-primary">
                {progress}%
              </span>
            </div>
            <Progress value={progress} className="h-3 bg-muted" />
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
              <span className="text-muted-foreground">
                {checkedCount} de {totalCount} elementos listos
              </span>
              {hydrated && pendingRequiredCount > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-destructive/10 px-2 py-0.5 font-bold text-destructive">
                  ⚠ {pendingRequiredCount} obligatorio{pendingRequiredCount > 1 ? "s" : ""} pendiente{pendingRequiredCount > 1 ? "s" : ""}
                </span>
              )}
              {hydrated && pendingRequiredCount === 0 && requiredCount > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-green-600/15 px-2 py-0.5 font-bold text-green-700 dark:text-green-400">
                  ✓ Obligatorios listos
                </span>
              )}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                vibrate(10);
                setMochilaMode((v) => !v);
              }}
              className="border-primary/40"
            >
              <Backpack className="mr-1.5 h-4 w-4" />
              {mochilaMode ? "Salir del modo mochila" : "Modo mochila"}
            </Button>
            <Button size="sm" variant="ghost" onClick={handleCopyPending}>
              <Copy className="mr-1.5 h-4 w-4" />
              Copiar pendientes
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={handleShareWhatsApp}
              className="text-green-700 dark:text-green-400"
            >
              <Share2 className="mr-1.5 h-4 w-4" />
              WhatsApp
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={handleShareLink}
              className="text-primary"
            >
              <Link2 className="mr-1.5 h-4 w-4" />
              Copiar link
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                vibrate([10, 30, 10]);
                uncheckAll();
                toast.info("Checklist reiniciado");
              }}
            >
              <RotateCcw className="mr-1.5 h-4 w-4" />
              Desmarcar todo
            </Button>
          </div>
        </div>
      </Reveal>

      {/* Mensaje de celebración */}
      <AnimatePresence>
        {hydrated && isComplete && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="mb-8 flex items-center gap-4 rounded-2xl border-2 border-accent bg-accent/20 p-5"
          >
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent text-black">
              <PartyPopper className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-xl uppercase">¡Tenés todo listo!</h3>
              <p className="text-sm text-foreground">
                Tu mochila está completa. Nos vemos en Las Lagunas. 🏗️
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modo mochila o vista completa */}
      {mochilaMode ? (
        <MochilaMode
          items={flatItems}
          idx={mochilaIdx}
          setIdx={setMochilaIdx}
          checked={checked}
          onToggle={handleToggle}
          vibrate={vibrate}
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {packingCategories.map((cat) => (
            <Reveal key={cat.id}>
              <div className="h-full rounded-3xl border-2 border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                    <DynamicIcon name={cat.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl uppercase leading-tight">
                    {cat.title}
                  </h3>
                </div>
                <p className="mb-4 text-sm text-muted-foreground">{cat.description}</p>
                <ul className="space-y-2">
                  {cat.items.map((item) => {
                    const isChecked = !!checked[item.id];
                    return (
                      <li key={item.id}>
                        <label
                          className={cn(
                            "flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-all",
                            isChecked
                              ? "border-primary/30 bg-primary/5"
                              : item.required
                                ? "border-destructive/30 bg-destructive/5 hover:bg-destructive/10"
                                : "border-transparent hover:bg-muted"
                          )}
                        >
                          <Checkbox
                            checked={isChecked}
                            onCheckedChange={() => handleToggle(item.id)}
                            className="mt-0.5 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                          />
                          <span className="flex-1">
                            <span className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={cn(
                                  "block text-sm font-medium",
                                  isChecked && "text-muted-foreground line-through"
                                )}
                              >
                                {item.label}
                              </span>
                              {item.required && !isChecked && (
                                <span className="rounded bg-destructive px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                                  Obligatorio
                                </span>
                              )}
                              {item.required && isChecked && (
                                <span className="rounded bg-green-600 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                                  ✓ Listo
                                </span>
                              )}
                            </span>
                            {item.hint && (
                              <span className="mt-0.5 block text-xs text-muted-foreground">
                                {item.hint}
                              </span>
                            )}
                          </span>
                          {isChecked && (
                            <Check className="h-4 w-4 shrink-0 text-primary" />
                          )}
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      )}

      <Confetti show={hydrated && isComplete} />
    </SectionShell>
  );
}

/* ===== Modo mochila: un elemento a la vez ===== */
function MochilaMode({
  items, idx, setIdx, checked, onToggle, vibrate,
}: {
  items: { id: string; label: string; hint?: string; categoryTitle: string; categoryIcon: string }[];
  idx: number;
  setIdx: (n: number) => void;
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  vibrate: (p: number | number[]) => void;
}) {
  const item = items[idx];
  const next = () => {
    vibrate(10);
    setIdx(Math.min(idx + 1, items.length - 1));
  };
  const prev = () => {
    vibrate(10);
    setIdx(Math.max(idx - 1, 0));
  };

  if (!item) return null;

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-3 flex items-center justify-between text-sm text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <ListChecks className="h-4 w-4" />
          Elemento {idx + 1} de {items.length}
        </span>
        <span className="font-mono">
          {items.filter((i) => checked[i.id]).length}/{items.length} ✓
        </span>
      </div>

      <motion.div
        key={item.id}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border-2 border-primary bg-card p-8 shadow-editorial-yellow text-center"
      >
        <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-primary/10 text-primary">
          <DynamicIcon name={item.categoryIcon} className="h-8 w-8" />
        </div>
        <span className="inline-block rounded-md bg-primary/10 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-primary">
          {item.categoryTitle}
        </span>
        <h3 className="mt-3 font-display text-2xl uppercase leading-tight">
          {item.label}
        </h3>
        {item.hint && (
          <p className="mt-2 text-sm text-muted-foreground">{item.hint}</p>
        )}

        <div className="mt-6 flex items-center justify-center gap-3">
          <Button
            size="lg"
            onClick={() => onToggle(item.id)}
            className={cn(
              "h-12 px-6",
              checked[item.id]
                ? "bg-green-600 text-white hover:bg-green-700"
                : "bg-primary text-primary-foreground hover:bg-primary/90"
            )}
          >
            {checked[item.id] ? (
              <>
                <CheckCheck className="mr-2 h-5 w-5" /> Listo
              </>
            ) : (
              <>
                <Check className="mr-2 h-5 w-5" /> Lo tengo
              </>
            )}
          </Button>
        </div>
      </motion.div>

      <div className="mt-4 flex items-center justify-between">
        <Button variant="outline" onClick={prev} disabled={idx === 0}>
          <ChevronLeft className="h-4 w-4" /> Anterior
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIdx(0)}
          className="text-xs"
        >
          Reiniciar
        </Button>
        <Button
          variant="outline"
          onClick={next}
          disabled={idx === items.length - 1}
        >
          Siguiente <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
