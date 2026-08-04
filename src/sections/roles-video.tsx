"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, RotateCcw, Users } from "lucide-react";
import { SectionShell, SectionHeader, Reveal } from "@/components/section-block";
import { constructionConfig } from "@/data/constructionConfig";
import { useVibrate } from "@/hooks/use-vibrate";

export function RolesVideo() {
  const { construction } = constructionConfig;
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = React.useState(false);
  const [muted, setMuted] = React.useState(true);
  const [progress, setProgress] = React.useState(0);
  const vibrate = useVibrate();

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    vibrate(12);
    if (playing) {
      v.pause();
    } else {
      v.play();
    }
    setPlaying(!playing);
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    vibrate(10);
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const restart = () => {
    const v = videoRef.current;
    if (!v) return;
    vibrate(15);
    v.currentTime = 0;
    v.play();
    setPlaying(true);
  };

  const onTimeUpdate = () => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    setProgress((v.currentTime / v.duration) * 100);
  };

  return (
    <SectionShell id="video-roles" className="bg-muted/40">
      <SectionHeader
        id="video-roles-title"
        kicker="Conocé quiénes son"
        title={<>Presentación de les titulares</>}
        subtitle="Te presentamos a les verdaderos titulares de esta construcción. No falta nada para que entremos."
      />

      <Reveal>
        <div className="mx-auto max-w-2xl">
          <div className="overflow-hidden rounded-3xl border-2 border-primary bg-card shadow-editorial-blue">
            {/* Video container */}
            <div className="relative aspect-[9/16] max-h-[70vh] bg-black">
              <video
                ref={videoRef}
                className="h-full w-full object-contain"
                loop
                muted={muted}
                playsInline
                preload="metadata"
                poster="/videos/frame-000.jpg"
                onTimeUpdate={onTimeUpdate}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
              >
                <source src="/videos/presentacion-roles.mp4" type="video/mp4" />
                <source src="/videos/presentacion-roles.webm" type="video/webm" />
                Tu navegador no soporta video.
              </video>

              {/* Overlay play button cuando está pausado */}
              {!playing && (
                <button
                  onClick={togglePlay}
                  aria-label="Reproducir video"
                  className="group absolute inset-0 grid place-items-center bg-black/40 transition-colors hover:bg-black/30"
                >
                  <motion.div
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    className="grid h-20 w-20 place-items-center rounded-full bg-accent text-black shadow-2xl transition-transform group-hover:scale-110"
                  >
                    <Play className="ml-1 h-8 w-8 fill-current" />
                  </motion.div>
                </button>
              )}

              {/* Barra de progreso */}
              <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
                <div
                  className="h-full bg-accent transition-[width] duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Controles */}
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/70 px-3 py-1.5 backdrop-blur-sm">
                <button
                  onClick={togglePlay}
                  aria-label={playing ? "Pausar" : "Reproducir"}
                  className="grid h-8 w-8 place-items-center rounded-full text-white transition-colors hover:bg-white/20"
                >
                  {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>
                <button
                  onClick={toggleMute}
                  aria-label={muted ? "Activar sonido" : "Silenciar"}
                  className="grid h-8 w-8 place-items-center rounded-full text-white transition-colors hover:bg-white/20"
                >
                  {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
                <button
                  onClick={restart}
                  aria-label="Reiniciar video"
                  className="grid h-8 w-8 place-items-center rounded-full text-white transition-colors hover:bg-white/20"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Caption */}
            <div className="flex items-start gap-3 p-5">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-sm uppercase leading-tight">
                  Les titulares de la construcción
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Las familias del barrio Las Lagunas son les verdaderos titulares de esta
                  construcción. Nosotrxs como voluntariado venimos a construir a la par, no a
                  &ldquo;ayudar&rdquo;. Ellas decidieron, participaron y construyen junto a
                  nosotrxs.
                </p>
              </div>
            </div>
          </div>

          {/* Nota contextual */}
          <div className="mt-4 rounded-2xl border-2 border-dashed border-primary/30 bg-primary/5 p-4">
            <p className="text-sm text-foreground">
              <strong className="font-bold">¿Por qué les llamamos &ldquo;titulares&rdquo;?</strong>{" "}
              Porque son les protagonistas. La vivienda es de ellxs, la decisión es de ellxs, y la
              construcción es con ellxs. El voluntariado acompaña, aprende y trabaja a la par.
            </p>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}
