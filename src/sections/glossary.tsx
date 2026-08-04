"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookMarked, Search, ArrowRight } from "lucide-react";
import { SectionShell, SectionHeader, Reveal } from "@/components/section-block";
import { Input } from "@/components/ui/input";
import { constructionConfig } from "@/data/constructionConfig";
import { useVibrate } from "@/hooks/use-vibrate";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { id: "todas", label: "Todas", color: "#1B3A8C" },
  { id: "rol", label: "Roles", color: "#7C3AED" },
  { id: "construccion", label: "Construcción", color: "#B45309" },
  { id: "organizacion", label: "Organización", color: "#0EA5E9" },
  { id: "territorio", label: "Territorio", color: "#0F766E" },
] as const;

export function Glossary() {
  const { glossary } = constructionConfig;
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<string>("todas");
  const [expanded, setExpanded] = React.useState<string | null>(null);
  const vibrate = useVibrate();

  const filtered = React.useMemo(() => {
    let result = glossary;
    if (category !== "todas") {
      result = result.filter((g) => g.category === category);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (g) =>
          g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q)
      );
    }
    return result;
  }, [query, category, glossary]);

  return (
    <SectionShell id="glosario" className="bg-muted/40">
      <SectionHeader
        id="glosario-title"
        sectionId="glosario"
        kicker="Para no perderte"
        title={<>Glosario del voluntariado</>}
        subtitle="Los términos que vas a escuchar durante el fin de semana. Si alguien te dice algo que no entendés, consultá acá."
      />

      {/* Filtros + buscador */}
      <Reveal className="mb-8 space-y-3">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const isActive = category === cat.id;
            const count =
              cat.id === "todas"
                ? glossary.length
                : glossary.filter((g) => g.category === cat.id).length;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  vibrate(8);
                  setCategory(cat.id);
                }}
                aria-pressed={isActive}
                style={isActive ? { backgroundColor: cat.color, borderColor: cat.color } : undefined}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-bold uppercase tracking-wide transition-all",
                  isActive
                    ? "text-white"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40"
                )}
              >
                {cat.label}
                <span
                  className={cn(
                    "rounded-full px-1.5 text-[10px]",
                    isActive ? "bg-white/20" : "bg-muted"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative mx-auto max-w-xl">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar término..."
            className="h-12 rounded-xl border-2 border-border bg-card pl-11 pr-4"
            aria-label="Buscar en el glosario"
          />
        </div>
      </Reveal>

      {/* Grid de términos */}
      <Reveal className="mx-auto max-w-4xl">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-border p-8 text-center">
            <BookMarked className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              No encontramos términos para &ldquo;{query}&rdquo;.
            </p>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {filtered.map((item, i) => {
              const cat = CATEGORIES.find((c) => c.id === item.category);
              const isOpen = expanded === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.02 }}
                >
                  <button
                    onClick={() => {
                      vibrate(10);
                      setExpanded(isOpen ? null : item.id);
                    }}
                    aria-expanded={isOpen}
                    className={cn(
                      "w-full rounded-2xl border-2 bg-card p-4 text-left transition-all",
                      isOpen ? "border-primary shadow-editorial-yellow" : "border-border hover:border-primary/40"
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <span
                          className="inline-block rounded-md px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider"
                          style={{ backgroundColor: `${cat?.color}1a`, color: cat?.color }}
                        >
                          {cat?.label}
                        </span>
                        <h3 className="mt-1.5 font-display text-base uppercase leading-tight">
                          {item.term}
                        </h3>
                      </div>
                      <ArrowRight
                        className={cn(
                          "h-4 w-4 shrink-0 text-muted-foreground transition-transform",
                          isOpen && "rotate-90 text-primary"
                        )}
                      />
                    </div>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="mt-2 overflow-hidden text-sm leading-relaxed text-muted-foreground"
                        >
                          {item.definition}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </button>
                </motion.div>
              );
            })}
          </div>
        )}
      </Reveal>
    </SectionShell>
  );
}
