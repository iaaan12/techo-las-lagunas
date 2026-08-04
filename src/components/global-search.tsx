"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, X, CornerDownLeft, Hash, FileText, HelpCircle, BookMarked,
  Shield, Hammer, Heart, MapPin, Users, ArrowRight, Clock,
} from "lucide-react";
import { constructionConfig } from "@/data/constructionConfig";
import { NAV_ITEMS } from "@/data/nav-items";
import { useVibrate } from "@/hooks/use-vibrate";
import { cn } from "@/lib/utils";

interface SearchEntry {
  id: string;
  type: "seccion" | "faq" | "glosario" | "rol" | "norma";
  title: string;
  subtitle?: string;
  href: string;
  icon: React.ReactNode;
}

function buildIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];

  // Secciones
  NAV_ITEMS.forEach((item) => {
    const icons: Record<string, React.ReactNode> = {
      inicio: <Hash className="h-4 w-4" />,
      "que-vas-a-vivir": <Users className="h-4 w-4" />,
      "video-roles": <Users className="h-4 w-4" />,
      "fin-de-semana": <Hammer className="h-4 w-4" />,
      checklist: <FileText className="h-4 w-4" />,
      "antes-de-venir": <Clock className="h-4 w-4" />,
      "no-llevar": <X className="h-4 w-4" />,
      vivienda: <Heart className="h-4 w-4" />,
      seguridad: <Shield className="h-4 w-4" />,
      cuidado: <Heart className="h-4 w-4" />,
      familias: <Heart className="h-4 w-4" />,
      convivencia: <Users className="h-4 w-4" />,
      barrio: <MapPin className="h-4 w-4" />,
      acudir: <HelpCircle className="h-4 w-4" />,
      faq: <HelpCircle className="h-4 w-4" />,
      glosario: <BookMarked className="h-4 w-4" />,
      simulador: <Hammer className="h-4 w-4" />,
      voces: <Heart className="h-4 w-4" />,
      logros: <Shield className="h-4 w-4" />,
      minijuego: <Shield className="h-4 w-4" />,
      compromiso: <Heart className="h-4 w-4" />,
    };
    entries.push({
      id: `sec-${item.id}`,
      type: "seccion",
      title: item.label,
      subtitle: "Sección",
      href: `#${item.id}`,
      icon: icons[item.id] ?? <Hash className="h-4 w-4" />,
    });
  });

  // FAQ
  constructionConfig.faq.forEach((f) => {
    entries.push({
      id: `faq-${f.id}`,
      type: "faq",
      title: f.question,
      subtitle: `Pregunta frecuente${f.category ? ` · ${f.category}` : ""}`,
      href: `#faq`,
      icon: <HelpCircle className="h-4 w-4" />,
    });
  });

  // Glosario
  constructionConfig.glossary.forEach((g) => {
    entries.push({
      id: `glo-${g.id}`,
      type: "glosario",
      title: g.term,
      subtitle: `Glosario · ${g.category}`,
      href: `#glosario`,
      icon: <BookMarked className="h-4 w-4" />,
    });
  });

  // Roles
  constructionConfig.roles.forEach((r) => {
    entries.push({
      id: `rol-${r.id}`,
      type: "rol",
      title: r.name,
      subtitle: `Rol · ${r.short}`,
      href: `#que-vas-a-vivir`,
      icon: <Users className="h-4 w-4" />,
    });
  });

  // Normas de seguridad
  constructionConfig.safetyRules.forEach((s) => {
    entries.push({
      id: `seg-${s.id}`,
      type: "norma",
      title: s.title,
      subtitle: "Norma de seguridad",
      href: `#seguridad`,
      icon: <Shield className="h-4 w-4" />,
    });
  });

  return entries;
}

const TYPE_LABELS: Record<SearchEntry["type"], string> = {
  seccion: "Sección",
  faq: "FAQ",
  glosario: "Glosario",
  rol: "Rol",
  norma: "Seguridad",
};

export function GlobalSearch() {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [activeIdx, setActiveIdx] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const listRef = React.useRef<HTMLDivElement>(null);
  const vibrate = useVibrate();

  const index = React.useMemo(() => buildIndex(), []);

  const results = React.useMemo(() => {
    if (!query.trim()) return index.slice(0, 8);
    const q = query.toLowerCase();
    return index
      .filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          (e.subtitle?.toLowerCase().includes(q) ?? false)
      )
      .slice(0, 12);
  }, [query, index]);

  // Atajo de teclado Cmd/Ctrl+K
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        vibrate(12);
        setOpen((v) => !v);
      }
      if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, vibrate]);

  // Focus input al abrir
  React.useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  // Reset active idx cuando cambia query
  React.useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  // Scroll active item into view
  React.useEffect(() => {
    const el = listRef.current?.querySelector(`[data-idx="${activeIdx}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [activeIdx]);

  const selectResult = (entry: SearchEntry) => {
    vibrate(15);
    setOpen(false);
    const target = document.querySelector(entry.href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (results[activeIdx]) selectResult(results[activeIdx]);
    }
  };

  return (
    <>
      {/* Trigger button (visible en nav) */}
      <button
        onClick={() => {
          vibrate(10);
          setOpen(true);
        }}
        aria-label="Abrir buscador (Ctrl+K)"
        className="hidden items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground md:flex"
      >
        <Search className="h-4 w-4" />
        <span>Buscar...</span>
        <kbd className="ml-2 rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] font-bold">
          ⌘K
        </kbd>
      </button>

      {/* Botón móvil */}
      <button
        onClick={() => {
          vibrate(10);
          setOpen(true);
        }}
        aria-label="Buscar"
        className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground md:hidden"
      >
        <Search className="h-4 w-4" />
      </button>

      {/* Dialog */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-start justify-center bg-black/50 p-4 pt-[10vh] backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.15 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl overflow-hidden rounded-2xl border-2 border-primary bg-card shadow-2xl"
            >
              {/* Input */}
              <div className="flex items-center gap-3 border-b border-border p-4">
                <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder="Buscar sección, término, pregunta..."
                  className="flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
                  aria-label="Buscar en la guía"
                  aria-autocomplete="list"
                  aria-controls="search-results"
                  aria-expanded="true"
                  role="combobox"
                />
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Cerrar"
                  className="grid h-7 w-7 place-items-center rounded-md text-muted-foreground hover:bg-muted"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Resultados */}
              <div
                id="search-results"
                ref={listRef}
                className="max-h-[50vh] overflow-y-auto scroll-area-techo p-2"
                role="listbox"
              >
                {results.length === 0 ? (
                  <div className="p-8 text-center">
                    <Search className="mx-auto mb-2 h-8 w-8 text-muted-foreground/50" />
                    <p className="text-sm text-muted-foreground">
                      No encontramos nada para &ldquo;{query}&rdquo;.
                    </p>
                  </div>
                ) : (
                  results.map((entry, i) => (
                    <button
                      key={entry.id}
                      data-idx={i}
                      onClick={() => selectResult(entry)}
                      onMouseEnter={() => setActiveIdx(i)}
                      role="option"
                      aria-selected={i === activeIdx}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors",
                        i === activeIdx ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                      )}
                    >
                      <div
                        className={cn(
                          "grid h-8 w-8 shrink-0 place-items-center rounded-lg",
                          i === activeIdx ? "bg-white/20" : "bg-primary/10 text-primary"
                        )}
                      >
                        {entry.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="truncate text-sm font-medium">{entry.title}</p>
                        {entry.subtitle && (
                          <p
                            className={cn(
                              "truncate text-xs",
                              i === activeIdx ? "text-primary-foreground/70" : "text-muted-foreground"
                            )}
                          >
                            {entry.subtitle}
                          </p>
                        )}
                      </div>
                      <span
                        className={cn(
                          "shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                          i === activeIdx ? "bg-white/20" : "bg-muted text-muted-foreground"
                        )}
                      >
                        {TYPE_LABELS[entry.type]}
                      </span>
                      {i === activeIdx && (
                        <CornerDownLeft className="h-3.5 w-3.5 shrink-0 opacity-70" />
                      )}
                    </button>
                  ))
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-border bg-muted/30 px-4 py-2 text-[11px] text-muted-foreground">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <kbd className="rounded border border-border bg-background px-1 py-0.5 font-mono">↑↓</kbd>
                    navegar
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="rounded border border-border bg-background px-1 py-0.5 font-mono">↵</kbd>
                    abrir
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="rounded border border-border bg-background px-1 py-0.5 font-mono">esc</kbd>
                    cerrar
                  </span>
                </div>
                <span className="flex items-center gap-1">
                  <ArrowRight className="h-3 w-3" />
                  {results.length} resultados
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
