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

export function FAQ() {
  const { faq } = constructionConfig;
  const [query, setQuery] = React.useState("");

  const filtered = React.useMemo(() => {
    if (!query.trim()) return faq;
    const q = query.toLowerCase();
    return faq.filter(
      (f) =>
        f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
    );
  }, [query, faq]);

  return (
    <SectionShell id="faq" className="bg-muted/40">
      <SectionHeader
        id="faq-title"
        kicker="Dudas frecuentes"
        title={<>Preguntas frecuentes</>}
        subtitle="Lo que casi todos se preguntan antes de su primera construcción. Si te falta algo, preguntá a tu JC."
      />

      {/* Buscador */}
      <Reveal className="mb-6">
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
              No encontramos preguntas para &ldquo;{query}&rdquo;. Probá con otra palabra.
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
