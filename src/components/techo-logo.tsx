"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/** Logo oficial de TECHO Argentina (SVG descargado de argentina.techo.org). */
export function TechoLogo({
  className,
}: {
  className?: string;
}) {
  return (
    <img
      src="/techo-logo.svg"
      alt="TECHO"
      className={cn("h-auto w-auto", className)}
      width={147}
      height={35}
    />
  );
}
