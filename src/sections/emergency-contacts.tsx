"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Phone, MessageCircle, Copy, Siren, ChevronRight, LifeBuoy,
} from "lucide-react";
import { SectionShell, SectionHeader, Reveal } from "@/components/section-block";
import { DynamicIcon } from "@/components/dynamic-icon";
import { Button } from "@/components/ui/button";
import { constructionConfig } from "@/data/constructionConfig";
import { useVibrate } from "@/hooks/use-vibrate";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function EmergencyContacts() {
  const { contacts, emergencyPhones, whoToTurnTo, links } = constructionConfig;
  const vibrate = useVibrate();
  const hasWhatsAppGroup = Boolean(links.whatsappGroup?.trim());

  const copyContact = async (name: string, phone: string) => {
    vibrate(10);
    try {
      await navigator.clipboard.writeText(`${name}: ${phone}`);
      toast.success(`Contacto copiado: ${name}`);
    } catch {
      toast.error("No se pudo copiar");
    }
  };

  return (
    <SectionShell id="acudir" className="bg-background">
      <SectionHeader
        id="acudir-title"
        sectionId="acudir"
        kicker="No estás solx"
        title={<>A quién acudir</>}
        subtitle="Para cada situación hay una persona responsable. Conocé a quién buscar según lo que necesites."
      />

      {/* Tabla rápida: situación → rol */}
      <Reveal className="mb-10 rounded-3xl border-2 border-primary bg-card p-5 shadow-editorial-blue sm:p-6">
        <h3 className="mb-4 flex items-center gap-2 font-display text-lg uppercase text-primary">
          <LifeBuoy className="h-5 w-5" /> Guía rápida
        </h3>
        <div className="grid gap-2 sm:grid-cols-2">
          {whoToTurnTo.map((w, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-xl bg-muted/60 p-3"
            >
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                <DynamicIcon name={w.icon} className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">{w.situation}</p>
                <p className="text-sm font-bold text-foreground">{w.role}</p>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </div>
          ))}
        </div>
      </Reveal>

      {/* Contactos detallados */}
      <div className="mb-10">
        <h3 className="mb-4 font-display text-xl uppercase">Contactos del equipo</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contacts.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.04}>
              <motion.div
                whileHover={{ y: -2 }}
                className="flex h-full flex-col rounded-2xl border-2 border-border bg-card p-5"
              >
                <div className="mb-3">
                  <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-primary">
                    {c.role}
                  </span>
                </div>
                <p className="font-display text-lg uppercase leading-tight">{c.name}</p>

                <div className="mt-3 space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Situaciones
                  </p>
                  <ul className="space-y-0.5">
                    {c.situations.map((s, j) => (
                      <li key={j} className="flex items-start gap-1.5 text-xs text-foreground">
                        <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto flex flex-wrap gap-2 pt-4">
                  {c.phone && !c.phone.startsWith("[") && (
                    <Button
                      asChild
                      size="sm"
                      className="bg-primary"
                    >
                      <a href={`tel:${c.phone}`}>
                        <Phone className="mr-1 h-3.5 w-3.5" /> Llamar
                      </a>
                    </Button>
                  )}
                  {c.whatsapp && !c.whatsapp.startsWith("[") && (
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="border-green-600/40 text-green-700 dark:text-green-400"
                    >
                      <a href={c.whatsapp} target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="mr-1 h-3.5 w-3.5" /> WhatsApp
                      </a>
                    </Button>
                  )}
                  {c.phone && (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => copyContact(c.role, c.phone!)}
                    >
                      <Copy className="mr-1 h-3.5 w-3.5" /> Copiar
                    </Button>
                  )}
                </div>

                {c.placeholder && (
                  <p className="mt-3 text-xs text-amber-600 dark:text-amber-400">
                    ⚠️ Contacto a confirmar
                  </p>
                )}
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Teléfonos de emergencia */}
      <Reveal className="rounded-3xl border-2 border-destructive/40 bg-destructive/5 p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-destructive text-white animate-pulse-ring">
            <Siren className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-display text-xl uppercase text-destructive">
              Emergencias
            </h3>
            <p className="text-sm text-muted-foreground">
              Si hay una emergencia médica o de seguridad, llamá primero acá y avisá a la JT.
            </p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {emergencyPhones.map((e, i) => (
            <a
              key={i}
              href={e.number.startsWith("[") ? undefined : `tel:${e.number}`}
              className={cn(
                "flex items-center justify-between gap-2 rounded-xl border-2 border-border bg-card p-3 transition-all hover:border-destructive/40",
                e.number.startsWith("[") && "opacity-60"
              )}
            >
              <div>
                <p className="text-xs text-muted-foreground">{e.label}</p>
                <p className="font-mono text-lg font-bold text-foreground">{e.number}</p>
              </div>
              {!e.number.startsWith("[") && (
                <Phone className="h-4 w-4 text-destructive" />
              )}
            </a>
          ))}
        </div>
      </Reveal>

      {/* Grupo de WhatsApp */}
      <Reveal className="mt-6 flex flex-col items-center gap-3 rounded-2xl border-2 border-green-600/30 bg-green-600/5 p-5 text-center sm:flex-row sm:text-left">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-green-600 text-white">
          <MessageCircle className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <h3 className="font-display text-lg uppercase">Grupo del voluntariado</h3>
          <p className="text-sm text-muted-foreground">
            {hasWhatsAppGroup
              ? "Sumate al grupo de WhatsApp para estar al tanto de novedades."
              : "Pedí el enlace del grupo a tu equipo de roles (JT, JE o JC)."}
          </p>
        </div>
        {hasWhatsAppGroup ? (
          <Button asChild className="bg-green-600 hover:bg-green-700">
            <a href={links.whatsappGroup} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-4 w-4" /> Unirme al grupo
            </a>
          </Button>
        ) : null}
      </Reveal>
    </SectionShell>
  );
}
