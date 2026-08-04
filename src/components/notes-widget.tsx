"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  StickyNote, X, Save, Trash2, Check, Clock, FileText,
  Download, Upload, FileJson,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useSectionNotes } from "@/hooks/use-section-notes";
import { useActiveSection } from "@/hooks/use-scroll-progress";
import { NAV_IDS } from "@/data/nav-items";
import { useVibrate } from "@/hooks/use-vibrate";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function NotesWidget() {
  const { notes, getNote, setNote, deleteNote, notesCount, sectionsWithNotes, hydrated } =
    useSectionNotes();
  const activeSection = useActiveSection(NAV_IDS);
  const [open, setOpen] = React.useState(false);
  const [draft, setDraft] = React.useState("");
  const vibrate = useVibrate();
  const lastSectionRef = React.useRef(activeSection);

  // Cargar nota de la sección activa cuando cambia
  React.useEffect(() => {
    if (!hydrated) return;
    if (activeSection && activeSection !== lastSectionRef.current) {
      lastSectionRef.current = activeSection;
      setDraft(getNote(activeSection));
      // Si hay nota en la nueva sección, abrir el panel suavemente (no auto-abrir, solo cargar draft)
    }
  }, [activeSection, hydrated, getNote]);

  // Cargar draft al abrir
  React.useEffect(() => {
    if (open && activeSection) {
      setDraft(getNote(activeSection));
    }
  }, [open, activeSection, getNote]);

  const handleSave = () => {
    if (!activeSection) return;
    vibrate(15);
    setNote(activeSection, draft);
    toast.success(
      draft.trim() ? "Nota guardada" : "Nota eliminada",
      { description: activeSection ? `Sección: ${activeSection}` : undefined }
    );
    setOpen(false);
  };

  const handleDelete = () => {
    if (!activeSection) return;
    vibrate([10, 30, 10]);
    deleteNote(activeSection);
    setDraft("");
    toast.info("Nota eliminada");
    setOpen(false);
  };

  const handleExport = () => {
    vibrate(15);
    const data = JSON.stringify(notes, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mis-notas-las-lagunas-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Notas exportadas", {
      description: `${notesCount} nota(s) descargada(s) como JSON`,
    });
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    vibrate(15);
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const imported = JSON.parse(ev.target?.result as string);
        if (typeof imported !== "object" || imported === null) {
          throw new Error("Formato inválido");
        }
        // Importar cada nota
        Object.entries(imported).forEach(([sectionId, note]) => {
          if (typeof sectionId === "string" && note && typeof note === "object" && "text" in note) {
            setNote(sectionId, (note as { text: string }).text);
          }
        });
        toast.success("Notas importadas", {
          description: `${Object.keys(imported).length} nota(s) cargada(s)`,
        });
      } catch {
        toast.error("Archivo inválido", {
          description: "No se pudo leer el archivo JSON",
        });
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const hasNote = activeSection ? sectionsWithNotes.includes(activeSection) : false;

  if (!hydrated) return null;

  return (
    <>
      {/* Botón flotante */}
      <button
        onClick={() => {
          vibrate(12);
          setOpen(true);
        }}
        aria-label="Abrir notas personales"
        className="fixed bottom-4 right-20 z-40 grid h-12 w-12 place-items-center rounded-full border-2 border-primary bg-card text-primary shadow-lg transition-transform hover:scale-105 sm:right-24"
      >
        <StickyNote className="h-5 w-5" />
        {notesCount > 0 && (
          <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-primary font-mono text-[10px] font-bold text-primary-foreground">
            {notesCount}
          </span>
        )}
        {hasNote && (
          <span className="absolute -left-1 -top-1 h-3 w-3 rounded-full bg-accent" />
        )}
      </button>

      {/* Modal de nota */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-end justify-center bg-black/40 p-0 backdrop-blur-sm sm:items-center sm:p-4"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ y: 50, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 50, opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md overflow-hidden rounded-t-3xl border-2 border-primary bg-card shadow-2xl sm:rounded-3xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b-2 border-border bg-primary p-4 text-primary-foreground">
                <div className="flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-lg bg-white/20">
                    <StickyNote className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm uppercase leading-none">
                      Mi nota
                    </h3>
                    <p className="mt-0.5 text-[11px] text-primary-foreground/70">
                      Sección: {activeSection || "—"}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Cerrar"
                  className="grid h-8 w-8 place-items-center rounded-lg bg-white/20 hover:bg-white/30"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Cuerpo */}
              <div className="p-4">
                <Textarea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Anotá lo que necesites recordar de esta sección: tu número de cuadrilla, dudas, datos del JC, lo que quieras..."
                  className="min-h-[140px] resize-none border-2 border-border bg-background p-3 text-sm"
                  maxLength={500}
                  autoFocus
                />
                <div className="mt-1 flex items-center justify-between text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <FileText className="h-3 w-3" />
                    {draft.length}/500
                  </span>
                  {hasNote && (
                    <span className="flex items-center gap-1 text-accent-foreground" style={{ color: "#B45309" }}>
                      <Check className="h-3 w-3" />
                      Tenés nota guardada
                    </span>
                  )}
                </div>

                {/* Acciones */}
                <div className="mt-4 flex gap-2">
                  <Button
                    onClick={handleSave}
                    className="flex-1 bg-primary"
                    disabled={!activeSection}
                  >
                    <Save className="mr-1.5 h-4 w-4" />
                    {draft.trim() ? "Guardar" : "Limpiar y guardar"}
                  </Button>
                  {hasNote && (
                    <Button
                      onClick={handleDelete}
                      variant="outline"
                      className="border-destructive/40 text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                {/* Lista de notas existentes */}
                {notesCount > 0 && (
                  <div className="mt-4 border-t-2 border-dashed border-border pt-3">
                    <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      Tus notas ({notesCount})
                    </p>
                    <div className="max-h-32 space-y-1.5 overflow-y-auto scroll-area-techo">
                      {sectionsWithNotes.map((sec) => (
                        <button
                          key={sec}
                          onClick={() => {
                            vibrate(8);
                            const note = getNote(sec);
                            setDraft(note);
                            // Navegar a esa sección
                            document.getElementById(sec)?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="flex w-full items-start gap-2 rounded-lg border border-border bg-muted/30 p-2 text-left text-xs transition-colors hover:border-primary/40 hover:bg-muted"
                        >
                          <Clock className="mt-0.5 h-3 w-3 shrink-0 text-muted-foreground" />
                          <div className="flex-1 min-w-0">
                            <p className="font-bold capitalize text-foreground">{sec.replace(/-/g, " ")}</p>
                            <p className="truncate text-muted-foreground">{getNote(sec)}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Exportar / Importar */}
                <div className="mt-4 flex gap-2 border-t-2 border-dashed border-border pt-3">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleExport}
                    disabled={notesCount === 0}
                    className="flex-1 border-primary/30 text-primary"
                  >
                    <Download className="mr-1.5 h-3.5 w-3.5" />
                    Exportar
                  </Button>
                  <label className="flex-1">
                    <input
                      type="file"
                      accept="application/json"
                      onChange={handleImport}
                      className="hidden"
                    />
                    <span className="flex h-9 w-full cursor-pointer items-center justify-center rounded-md border border-primary/30 bg-background px-3 text-xs font-medium text-primary transition-colors hover:bg-primary/5">
                      <Upload className="mr-1.5 h-3.5 w-3.5" />
                      Importar
                    </span>
                  </label>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
