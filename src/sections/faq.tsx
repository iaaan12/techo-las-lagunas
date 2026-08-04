"use client";

import * as React from "react";
import { HelpCircle, Search } from "lucide-react";
import { SectionShell, SectionHeader, Reveal } from "@/components/section-block";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { constructionConfig } from "@/data/constructionConfig";
import { motion } from "framer-motion";
import { useVibrate } from "@/hooks/use-vibrate";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { id: "todas", label: "Todas" },
  { id: "general", label: "General" },
  { id: "construccion", label: "Construcción" },
  { id: "logistica", label: "Logística" },
  { id: "cuidado", label: "Cuidado" },
] as const;

export function FAQ() {
  const { faq } = constructionConfig;
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<string>("todas");
  const vibrate = useVibrate();

  const filtered = React.useMemo(() => {
    let result = faq;
    if (category !== "todas") {
      result = result.filter((f) => f.category === category);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (f) =>
          f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
      );
    }
    return result;
  }, [query, category, faq]);

  return (
    <SectionShell id="faq" className="bg-muted/40">
      <SectionHeader
        id="faq-title"
        sectionId="faq"
        kicker="Dudas frecuentes"
        title={<>Preguntas frecuentes</>}
        subtitle="Lo que casi todos se preguntan antes de su primera construcción. Si te falta algo, preguntá a tu JC."
      />

      {/* Filtros por categoría + buscador */}
      <Reveal className="mb-6 space-y-3">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const isActive = category === cat.id;
            const count =
              cat.id === "todas"
                ? faq.length
                : faq.filter((f) => f.category === cat.id).length;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  vibrate(8);
                  setCategory(cat.id);
                }}
                aria-pressed={isActive}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-bold uppercase tracking-wide transition-all",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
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
            placeholder="Buscar pregunta..."
            className="h-12 rounded-xl border-2 border-border bg-card pl-11 pr-4"
            aria-label="Buscar preguntas frecuentes"
          />
        </div>
      </Reveal>

      {/* Lista */}
      <Reveal className="mx-auto max-w-3xl">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-border p-8 text-center">
            <HelpCircle className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              No encontramos preguntas para &ldquo;{query}&rdquo;. Probá con otra palabra o cambiá de categoría.
            </p>
          </div>
        ) : (
          <Accordion type="single" collapsible className="space-y-3">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.02 }}
              >
                <AccordionItem
                  value={item.id}
                  className="overflow-hidden rounded-2xl border-2 border-border bg-card px-5 data-[state=open]:border-primary data-[state=open]:shadow-editorial-yellow"
                >
                  <AccordionTrigger className="py-4 text-left font-display text-base uppercase leading-tight hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        )}
      </Reveal>
    </SectionShell>
  );
}
