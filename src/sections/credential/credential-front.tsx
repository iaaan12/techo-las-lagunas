"use client";

import * as React from "react";
import { QRCodeSVG } from "qrcode.react";
import type { CredentialData } from "./types";
import { VARIANT_STYLES } from "./variants";
import { constructionConfig } from "@/data/constructionConfig";

interface Props {
  data: CredentialData;
  ref?: React.Ref<HTMLDivElement>;
}

export function CredentialFront({ data, ref }: Props) {
  const s = VARIANT_STYLES[data.variant];
  const fullName = `${data.firstName} ${data.lastName}`.trim() || "Voluntarix";
  const initials =
    `${data.firstName.charAt(0)}${data.lastName.charAt(0)}`.trim().toUpperCase() || "V";

  return (
    <div
      ref={ref}
      className="relative flex flex-col overflow-hidden"
      style={{
        backgroundColor: s.cardBg,
        color: s.text,
        width: 340,
        height: 540,
        borderRadius: 20,
      }}
    >
      {/* Foto de fondo — sutil, con overlay del color de la tarjeta */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(/images/vivienda-ejemplo.webp)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "grayscale(1) opacity(0.12)",
        }}
      />
      {/* Overlay del color de tarjeta para asegurar legibilidad */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: s.cardBg, opacity: 0.85 }}
      />

      {/* Header */}
      <div
        className="relative flex items-center justify-between px-5 py-3"
        style={{ backgroundColor: s.headerBg, borderRadius: "18px 18px 0 0" }}
      >
        <img
          src="/techo-logo.svg"
          alt="TECHO"
          style={{ height: 16, width: "auto", filter: data.variant === "obra" ? "brightness(0)" : "brightness(0) invert(1)" }}
        />
        <div className="text-right">
          <p className="text-[8px] font-bold uppercase tracking-widest opacity-70" style={{ color: data.variant === "obra" ? "#000" : "#fff" }}>
            CCAGO26
          </p>
          <p className="font-mono text-[9px]" style={{ color: data.variant === "obra" ? "#000" : "#fff" }}>
            #{data.firstName.slice(0, 3).toUpperCase().padEnd(3, "X")}
            {String(data.checklistProgress).padStart(2, "0")}
            {constructionConfig.construction.housingCount}
          </p>
        </div>
      </div>

      {/* Sub-header: construction info */}
      <div className="relative px-5 pt-3">
        <p className="text-[8px] font-bold uppercase tracking-[0.25em]" style={{ color: s.textSecondary }}>
          Construcción Colectiva
        </p>
        <p className="font-display text-2xl font-black uppercase leading-none" style={{ color: s.accent }}>
          {constructionConfig.construction.barrioName}
        </p>
        <p className="text-[10px] font-medium" style={{ color: s.textSecondary }}>
          {constructionConfig.construction.sede} · {constructionConfig.construction.subtitle}
        </p>
      </div>

      {/* Photo area */}
      <div className="relative flex items-center gap-4 px-5 py-4">
        <div
          className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden border-2"
          style={{ borderColor: s.photoRing, backgroundColor: s.photoRing + "20", borderRadius: 12 }}
        >
          {data.photo ? (
            <img src={data.photo} alt={fullName} className="h-full w-full object-cover" style={{ filter: "grayscale(1)" }} />
          ) : (
            <span className="font-display text-2xl font-black" style={{ color: s.accent }}>
              {initials}
            </span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[8px] font-bold uppercase tracking-widest" style={{ color: s.textSecondary }}>
            Voluntarix
          </p>
          <p className="font-display text-lg font-black uppercase leading-tight" style={{ color: s.text }}>
            {fullName}
          </p>
          <p className="text-[10px] font-bold uppercase tracking-wide" style={{ color: s.accent }}>
            {data.role}
          </p>
          {data.pronouns && (
            <p className="text-[9px]" style={{ color: s.textSecondary }}>
              {data.pronouns}
            </p>
          )}
        </div>
      </div>

      {/* Extra info */}
      {(data.company || data.cuadrilla) && (
        <div className="relative px-5 pb-2">
          {data.company && (
            <p className="text-[9px]" style={{ color: s.textSecondary }}>
              <span className="font-bold uppercase tracking-wide">Empresa:</span> {data.company}
            </p>
          )}
          {data.cuadrilla && (
            <p className="text-[9px]" style={{ color: s.textSecondary }}>
              <span className="font-bold uppercase tracking-wide">Cuadrilla:</span> {data.cuadrilla}
            </p>
          )}
        </div>
      )}

      {/* Phrase */}
      {data.phrase && (
        <div className="relative mx-5 mb-3 px-3 py-2" style={{ backgroundColor: s.accent + "15", borderRadius: 8 }}>
          <p className="text-[10px] italic" style={{ color: s.text }}>
            &ldquo;{data.phrase}&rdquo;
          </p>
        </div>
      )}

      {/* Spacer */}
      <div className="flex-1" />

      {/* QR + footer */}
      <div className="relative flex items-end justify-between px-5 pb-3">
        <div className="flex-1 pr-3">
          <p className="text-[7px] font-bold uppercase tracking-[0.2em]" style={{ color: s.textSecondary }}>
            Progreso de preparación
          </p>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full" style={{ backgroundColor: s.textSecondary + "30" }}>
            <div
              className="h-full rounded-full"
              style={{ width: `${data.checklistProgress}%`, backgroundColor: s.accent }}
            />
          </div>
          <p className="mt-1 font-mono text-[9px]" style={{ color: s.text }}>
            {data.checklistProgress}%
          </p>
        </div>
        <div
          className="grid h-14 w-14 shrink-0 place-items-center border p-1"
          style={{ borderColor: s.border, backgroundColor: "#fff", borderRadius: 8 }}
        >
          <QRCodeSVG
            value={`https://argentina.techo.org/`}
            size={48}
            level="M"
            fgColor={s.text}
            bgColor="#ffffff"
          />
        </div>
      </div>

      {/* Footer bar */}
      <div
        className="relative flex items-center justify-between px-5 py-2"
        style={{ backgroundColor: s.footerBg, borderRadius: "0 0 18px 18px" }}
      >
        <p className="text-[7px] font-bold uppercase tracking-[0.2em]" style={{ color: data.variant === "obra" ? "#000" : "#fff" }}>
          Construyendo dignidad
        </p>
        <p className="text-[7px] font-bold uppercase tracking-[0.2em]" style={{ color: data.variant === "obra" ? "#000" : "#fff" }}>
          TECHO Argentina
        </p>
      </div>
    </div>
  );
}
