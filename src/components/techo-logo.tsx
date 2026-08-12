"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/** Logo oficial de TECHO Argentina (SVG descargado de argentina.techo.org). */
export function TechoLogo({
  className,
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "light";
}) {
  return (
    <img
      src="/techo-logo.svg"
      alt="TECHO"
      className={cn("h-auto w-auto", className)}
      style={variant === "light" ? { filter: "brightness(0) invert(1)" } : undefined}
      width={147}
      height={35}
    />
  );
}
