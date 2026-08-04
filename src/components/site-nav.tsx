"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, Hammer, Moon, Sun, BookOpen, Contrast, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useScrollProgress, useActiveSection } from "@/hooks/use-scroll-progress";
import { usePackingChecklist } from "@/hooks/use-packing-checklist";
import { useReadingMode } from "@/hooks/use-reading-mode";
import { useHighContrast } from "@/hooks/use-high-contrast";
import { CheckpointList } from "@/components/section-checkpoints";
import { GlobalSearch } from "@/components/global-search";
import { TechoLogo } from "@/components/techo-logo";
import { NAV_ITEMS, NAV_IDS } from "@/data/nav-items";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export { NAV_ITEMS };

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="h-9 w-9" />;
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={theme === "dark" ? "Activar modo claro" : "Activar modo oscuro"}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="h-9 w-9"
    >
      {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  );
}

function HighContrastToggle() {
  const { enabled, toggle, mounted } = useHighContrast();
  if (!mounted) return <div className="h-9 w-9" />;
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggle}
      aria-label={enabled ? "Desactivar alto contraste" : "Activar alto contraste"}
      aria-pressed={enabled}
      className={cn(
        "h-9 w-9",
        enabled && "bg-accent/20 text-accent-foreground hover:bg-accent/30"
      )}
      title={enabled ? "Alto contraste activo" : "Activar alto contraste"}
    >
      <Contrast className="h-4 w-4" />
    </Button>
  );
}

export function SiteNav() {
  const progress = useScrollProgress();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const active = useActiveSection(NAV_IDS);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Barra de progreso de lectura */}
      <div
        className="fixed inset-x-0 top-0 z-[60] h-1.5 bg-transparent"
        role="progressbar"
        aria-label="Progreso de lectura de la página"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full bg-gradient-to-r from-accent to-primary transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Nav fija */}
      <header
        className={cn(
          "fixed inset-x-0 top-1 z-50 transition-all duration-300",
          scrolled ? "top-1" : "top-1"
        )}
      >
        <div className="mx-auto max-w-7xl px-3 sm:px-4">
          <div
            className={cn(
              "flex items-center justify-between gap-2 rounded-2xl border px-3 py-2 transition-all duration-300",
              scrolled
                ? "border-border bg-background/85 shadow-lg backdrop-blur-md"
                : "border-transparent bg-transparent"
            )}
          >
            <Link
              href="#inicio"
              className="flex items-center gap-2 font-display text-lg uppercase tracking-tight text-foreground"
            >
              <TechoLogo className="h-8 w-auto" />
              <span className="hidden border-l border-border pl-2 sm:inline">Las Lagunas</span>
            </Link>

            {/* Nav desktop — secciones principales + dropdown "Más" */}
            <nav className="hidden flex-1 items-center gap-1 lg:flex">
              {NAV_ITEMS.slice(1, 8).map((item) => (
                <Link
                  key={item.id}
                  href={`#${item.id}`}
                  className={cn(
                    "whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                    active === item.id
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              ))}
              {/* Dropdown "Más" con secciones restantes incluyendo Compromiso */}
              <MoreMenu active={active} />
            </nav>

            <div className="flex items-center gap-1">
              <ChecklistProgressBadge />
              <GlobalSearch />
              <ReadingModeToggle />
              <HighContrastToggle />
              <ThemeToggle />
              {/* Menú móvil */}
              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="lg:hidden"
                    aria-label="Abrir menú de navegación"
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[340px]">
                  <SheetHeader>
                    <SheetTitle className="text-left font-display text-2xl uppercase">
                      Navegación
                    </SheetTitle>
                  </SheetHeader>
                  <nav className="mt-4 flex flex-col gap-1">
                    {NAV_ITEMS.map((item) => (
                      <Link
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium transition-colors",
                          active === item.id
                            ? "bg-primary text-primary-foreground"
                            : "text-foreground hover:bg-muted"
                        )}
                      >
                        <span
                          className={cn(
                            "h-2 w-2 rounded-full",
                            active === item.id ? "bg-accent" : "bg-muted-foreground/40"
                          )}
                        />
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                  <CheckpointList />
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

/** Mini badge de progreso del checklist en la nav. */
function ChecklistProgressBadge() {
  const { progress, hydrated, isComplete } = usePackingChecklist();
  if (!hydrated || progress === 0) return null;
  return (
    <Link
      href="#checklist"
      aria-label={`Progreso del checklist: ${progress}%`}
      className={cn(
        "hidden items-center gap-1.5 rounded-full border-2 px-2.5 py-1 text-xs font-bold transition-colors sm:flex",
        isComplete
          ? "border-green-600 bg-green-600/10 text-green-700 dark:text-green-400"
          : "border-primary/30 bg-primary/5 text-primary"
      )}
    >
      <span
        className={cn(
          "grid h-4 w-4 place-items-center rounded-full text-[9px]",
          isComplete ? "bg-green-600 text-white" : "bg-primary text-primary-foreground"
        )}
      >
        {isComplete ? "✓" : `${progress}`}
      </span>
      <span className="tabular-nums">{progress}%</span>
    </Link>
  );
}

/** Toggle del modo lectura: oculta widgets interactivos para una vista limpia. */
function ReadingModeToggle() {
  const { enabled, toggle, mounted } = useReadingMode();
  if (!mounted) return <div className="h-9 w-9" />;
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggle}
      aria-label={enabled ? "Salir del modo lectura" : "Activar modo lectura"}
      aria-pressed={enabled}
      className={cn(
        "h-9 w-9",
        enabled && "bg-accent/20 text-accent-foreground hover:bg-accent/30"
      )}
      title={enabled ? "Modo lectura activo (vista simplificada)" : "Activar modo lectura"}
    >
      <BookOpen className="h-4 w-4" />
    </Button>
  );
}

/** Dropdown "Más" con las secciones restantes (8-17) incluyendo Compromiso. */
function MoreMenu({ active }: { active: string }) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  const moreItems = NAV_ITEMS.slice(8);

  React.useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
          open ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
        )}
      >
        Más
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-1 w-52 overflow-hidden rounded-xl border-2 border-border bg-[#1a1a2e] shadow-2xl">
          {moreItems.map((item) => (
            <Link
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className={cn(
                "block px-4 py-2 text-sm transition-colors hover:bg-white/10",
                active === item.id ? "font-bold text-accent" : "text-white/80"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
