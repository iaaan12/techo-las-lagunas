"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/** Logo de TECHO (cápsula rectangular con texto). Variantes de color. */
export function TechoLogo({
  className,
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "light" | "dark";
}) {
  const colors = {
    default: { fill: "#ffffff", stroke: "#000000", text: "#000000" },
    light: { fill: "#ffffff", stroke: "#000000", text: "#000000" },
    dark: { fill: "#1B3A8C", stroke: "#ffffff", text: "#ffffff" },
  };
  const c = colors[variant];

  return (
    <svg
      viewBox="0 0 240 80"
      className={cn("h-auto w-auto", className)}
      role="img"
      aria-label="TECHO"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="2"
        y="2"
        width="236"
        height="76"
        rx="38"
        ry="38"
        fill={c.fill}
        stroke={c.stroke}
        strokeWidth="3"
      />
      <text
        x="120"
        y="52"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="32"
        fontWeight="900"
        fill={c.text}
        textAnchor="middle"
        letterSpacing="2"
      >
        TECHO
      </text>
    </svg>
  );
}
