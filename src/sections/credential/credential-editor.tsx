"use client";

import * as React from "react";
import { Sparkles, Palette } from "lucide-react";
import { RoleSelector } from "./role-selector";
import { PhotoCropper } from "./photo-cropper";
import { VARIANT_LABELS, VARIANT_DESCRIPTIONS, type CredentialData, type CredentialVariant } from "./types";
import { cn } from "@/lib/utils";

interface Props {
  data: CredentialData;
  onChange: (patch: Partial<CredentialData>) => void;
}

export function CredentialEditor({ data, onChange }: Props) {
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-accent" />
        <h3 className="font-display text-sm uppercase tracking-wider text-white">
          Personalizá tu credencial
        </h3>
      </div>

      {/* Nombre y Apellido */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-white/60">
            Nombre
          </label>
          <input
            type="text"
            value={data.firstName}
            onChange={(e) => onChange({ firstName: e.target.value })}
            maxLength={20}
            placeholder="Tu nombre"
            className="h-12 w-full rounded-xl border-2 border-white/20 bg-white/5 px-4 text-white placeholder:text-white/40 backdrop-blur-sm transition-colors hover:border-white/30 focus:border-accent focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-white/60">
            Apellido
          </label>
          <input
            type="text"
            value={data.lastName}
            onChange={(e) => onChange({ lastName: e.target.value })}
            maxLength={20}
            placeholder="Tu apellido"
            className="h-12 w-full rounded-xl border-2 border-white/20 bg-white/5 px-4 text-white placeholder:text-white/40 backdrop-blur-sm transition-colors hover:border-white/30 focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      {/* Rol */}
      <div>
        <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-white/60">
          Rol
        </label>
        <RoleSelector value={data.role} onChange={(role) => onChange({ role })} />
      </div>

      {/* Empresa y Cuadrilla */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-white/60">
            Empresa <span className="text-white/30">(opcional)</span>
          </label>
          <input
            type="text"
            value={data.company}
            onChange={(e) => onChange({ company: e.target.value })}
            maxLength={30}
            placeholder="Ej: Universidad"
            className="h-12 w-full rounded-xl border-2 border-white/20 bg-white/5 px-4 text-white placeholder:text-white/40 backdrop-blur-sm transition-colors hover:border-white/30 focus:border-accent focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-white/60">
            Cuadrilla <span className="text-white/30">(opcional)</span>
          </label>
          <input
            type="text"
            value={data.cuadrilla}
            onChange={(e) => onChange({ cuadrilla: e.target.value })}
            maxLength={10}
            placeholder="Ej: 3"
            className="h-12 w-full rounded-xl border-2 border-white/20 bg-white/5 px-4 text-white placeholder:text-white/40 backdrop-blur-sm transition-colors hover:border-white/30 focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      {/* Pronombres */}
      <div>
        <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-white/60">
          Pronombres <span className="text-white/30">(opcional)</span>
        </label>
        <input
          type="text"
          value={data.pronouns}
          onChange={(e) => onChange({ pronouns: e.target.value })}
          maxLength={20}
          placeholder="Ej: elle/ella/él"
          className="h-12 w-full rounded-xl border-2 border-white/20 bg-white/5 px-4 text-white placeholder:text-white/40 backdrop-blur-sm transition-colors hover:border-white/30 focus:border-accent focus:outline-none"
        />
      </div>

      {/* Foto */}
      <div>
        <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-white/60">
          Foto <span className="text-white/30">(opcional · se convierte a B&N)</span>
        </label>
        <PhotoCropper photo={data.photo ?? ""} onChange={(photo) => onChange({ photo })} />
      </div>

      {/* Frase */}
      <div>
        <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-white/60">
          Frase corta <span className="text-white/30">(opcional)</span>
        </label>
        <input
          type="text"
          value={data.phrase}
          onChange={(e) => onChange({ phrase: e.target.value })}
          maxLength={60}
          placeholder="Ej: Construyo a la par"
          className="h-12 w-full rounded-xl border-2 border-white/20 bg-white/5 px-4 text-white placeholder:text-white/40 backdrop-blur-sm transition-colors hover:border-white/30 focus:border-accent focus:outline-none"
        />
      </div>

      {/* Variante */}
      <div>
        <label className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/60">
          <Palette className="h-3.5 w-3.5" />
          Estilo
        </label>
        <div className="grid grid-cols-3 gap-2">
          {(Object.keys(VARIANT_LABELS) as CredentialVariant[]).map((v) => (
            <button
              key={v}
              onClick={() => onChange({ variant: v })}
              className={cn(
                "rounded-xl border-2 p-3 text-left transition-all",
                data.variant === v
                  ? "border-accent bg-accent/10"
                  : "border-white/20 bg-white/5 hover:border-white/30"
              )}
            >
              <p className={cn(
                "text-xs font-bold uppercase",
                data.variant === v ? "text-accent" : "text-white/80"
              )}>
                {VARIANT_LABELS[v]}
              </p>
              <p className="mt-0.5 text-[10px] text-white/50">
                {VARIANT_DESCRIPTIONS[v]}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
