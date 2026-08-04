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

const BACK_NORMS = [
  "Usar guantes y calzado cerrado",
  "No usar herramientas eléctricas",
  "No caminar solx por el barrio",
  "Hidratarse y usar protector solar",
  "Avisar ante cualquier lesión",
  "Seguir indicaciones del JC",
];

export function CredentialBack({ data, ref }: Props) {
  const s = VARIANT_STYLES[data.variant];
  const jtContact = constructionConfig.contacts.find((c) => c.id === "jt");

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
        <p className="text-[8px] font-bold uppercase tracking-widest opacity-70" style={{ color: data.variant === "obra" ? "#000" : "#fff" }}>
          CCAGO26
        </p>
      </div>

      {/* Normas */}
      <div className="relative px-5 pt-4">
        <p className="text-[8px] font-bold uppercase tracking-[0.25em]" style={{ color: s.textSecondary }}>
          Normas principales
        </p>
        <ul className="mt-2 space-y-1">
          {BACK_NORMS.map((norm, i) => (
            <li key={i} className="flex items-start gap-1.5">
              <span
                className="mt-0.5 grid h-3 w-3 shrink-0 place-items-center rounded-full text-[7px] font-bold"
                style={{ backgroundColor: s.accent, color: s.cardBg === "#FFFBEB" ? "#000" : "#fff" }}
              >
                {i + 1}
              </span>
              <span className="text-[9px] leading-tight" style={{ color: s.text }}>
                {norm}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Contacto JT */}
      <div className="relative mx-5 mt-3 p-2.5" style={{ backgroundColor: s.accent + "15", borderRadius: 8 }}>
        <p className="text-[7px] font-bold uppercase tracking-widest" style={{ color: s.textSecondary }}>
          Contacto JT
        </p>
        <p className="text-[10px] font-bold" style={{ color: s.text }}>
          {jtContact?.name ?? "Mili e Ian"}
        </p>
        <p className="font-mono text-[9px]" style={{ color: s.accent }}>
          3875845300 · 3876333305
        </p>
      </div>

      {/* Frase */}
      <div className="relative px-5 py-3">
        <p
          className="font-display text-sm font-black uppercase leading-tight"
          style={{ color: s.accent }}
        >
          Construimos junto a las familias.
        </p>
      </div>

      <div className="flex-1" />

      {/* QR + logo */}
      <div className="relative flex items-end justify-between px-5 pb-3">
        <div>
          <p className="text-[7px] font-bold uppercase tracking-[0.2em]" style={{ color: s.textSecondary }}>
            Escaneá para más info
          </p>
          <p className="text-[8px]" style={{ color: s.textSecondary }}>
            argentina.techo.org
          </p>
        </div>
        <div
          className="grid h-14 w-14 shrink-0 place-items-center border p-1"
          style={{ borderColor: s.border, backgroundColor: "#fff", borderRadius: 8 }}
        >
          <QRCodeSVG
            value="https://argentina.techo.org/"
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
          TECHO Argentina
        </p>
        <p className="text-[7px] font-bold uppercase tracking-[0.2em]" style={{ color: data.variant === "obra" ? "#000" : "#fff" }}>
          Salta · 2026
        </p>
      </div>
    </div>
  );
}
