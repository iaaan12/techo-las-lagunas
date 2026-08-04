"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { SectionShell } from "@/components/section-block";
import { CredentialMockup3D } from "./credential-mockup-3d";
import { CredentialEditor } from "./credential-editor";
import { ShareButtons } from "./share-buttons";
import { CredentialFront } from "./credential-front";
import { CredentialBack } from "./credential-back";
import { DEFAULT_DATA, STORAGE_KEY, type CredentialData, type CredentialSide } from "./types";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { usePackingChecklist } from "@/hooks/use-packing-checklist";
import { useVibrate } from "@/hooks/use-vibrate";

export function CredentialSection() {
  const [data, setData] = useLocalStorage<CredentialData>(STORAGE_KEY, DEFAULT_DATA);
  const { progress } = usePackingChecklist();
  const [introComplete, setIntroComplete] = React.useState(false);
  const [showEditor, setShowEditor] = React.useState(false);
  const [side, setSide] = React.useState<CredentialSide>("front");
  const vibrate = useVibrate();

  // Refs para captura de imagen
  const frontRef = React.useRef<HTMLDivElement>(null);
  const backRef = React.useRef<HTMLDivElement>(null);

  // Sincronizar progreso del checklist — solo cuando cambia el progreso real
  const lastProgressRef = React.useRef(0);
  React.useEffect(() => {
    if (progress !== lastProgressRef.current) {
      lastProgressRef.current = progress;
      setData((prev) => ({ ...prev, checklistProgress: progress }));
    }
  }, [progress, setData]);

  // Animación de entrada
  React.useEffect(() => {
    const t = setTimeout(() => setIntroComplete(true), 500);
    return () => clearTimeout(t);
  }, []);

  const handleChange = (patch: Partial<CredentialData>) => {
    vibrate(8);
    setData((prev) => ({ ...prev, ...patch }));
  };

  return (
    <SectionShell id="compromiso" className="bg-blueprint py-20 text-white sm:py-28">
      <div className="mx-auto max-w-5xl">
        {/* Animación de entrada */}
        <div className="mb-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={introComplete ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-widest text-black">
              <ShieldCheck className="h-3.5 w-3.5" />
              Cierre
            </div>
            <h2 className="font-display text-4xl uppercase leading-[0.95] text-white sm:text-5xl md:text-6xl">
              Ya estás listx
              <br />
              <span className="text-accent">para construir.</span>
            </h2>
            <AnimatePresence>
              {introComplete && (
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="mt-4 text-base text-white/80 sm:text-lg"
                >
                  Ahora generá tu credencial.
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Grid: preview + editor */}
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
          {/* Preview 3D */}
          <div className="order-1 flex flex-col items-center">
            <CredentialMockup3D
              data={data}
              side={side}
              onSideChange={(s) => {
                vibrate(12);
                setSide(s);
              }}
              introComplete={introComplete}
            />
          </div>

          {/* Editor + Share */}
          <div className="order-2">
            <AnimatePresence>
              {introComplete && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                >
                  {/* Toggle editor */}
                  <button
                    onClick={() => {
                      vibrate(10);
                      setShowEditor((v) => !v);
                    }}
                    className="mb-4 w-full rounded-xl border-2 border-accent/40 bg-accent/10 px-4 py-3 text-left text-sm font-bold uppercase tracking-wider text-accent transition-colors hover:bg-accent/20"
                  >
                    {showEditor ? "▲ Ocultar editor" : "▼ Personalizar credencial"}
                  </button>

                  {/* Editor */}
                  <AnimatePresence>
                    {showEditor && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mb-6 rounded-2xl border-2 border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                          <CredentialEditor data={data} onChange={handleChange} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Share buttons */}
                  <div className="rounded-2xl border-2 border-white/10 bg-white/5 p-4 backdrop-blur-sm sm:p-5">
                    <h3 className="mb-3 font-display text-sm uppercase tracking-wider text-white">
                      Descargar y compartir
                    </h3>
                    <ShareButtons data={data} frontRef={frontRef} backRef={backRef} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Render oculto de tarjetas para exportación (sin transforms 3D) */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          left: "-99999px",
          top: "0",
          pointerEvents: "none",
          opacity: 0,
        }}
      >
        <CredentialFront data={data} ref={frontRef} />
        <CredentialBack data={data} ref={backRef} />
      </div>
    </SectionShell>
  );
}
