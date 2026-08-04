"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

// Lazy load del minijuego — no pesa en el rendimiento de la página principal
const MinigameShell = dynamic(
  () => import("@/components/minigame/MinigameShell").then((m) => m.MinigameShell),
  {
    loading: () => (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">Cargando...</p>
        </div>
      </div>
    ),
    ssr: false,
  }
);

export default function MinijuegoPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header fijo con volver a la guía */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver a la guía
          </Link>
          <span className="font-display text-sm uppercase tracking-wider text-primary">
            Construí tu historia
          </span>
        </div>
      </header>

      {/* Contenido del minijuego */}
      <main className="mx-auto max-w-4xl px-4 py-6">
        <MinigameShell />
      </main>
    </div>
  );
}
