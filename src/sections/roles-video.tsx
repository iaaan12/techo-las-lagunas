"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, RotateCcw } from "lucide-react";
import { SectionShell, Reveal } from "@/components/section-block";
import { useVibrate } from "@/hooks/use-vibrate";

export function RolesVideo() {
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
    <SectionShell id="video-roles" className="bg-black py-20 sm:py-28">
      <Reveal className="mx-auto max-w-5xl">
        {/* Afiche cinematográfico — tipografía gigante con video insertado */}
        <div className="relative">
          {/* Título gigante de fondo — estilo afiche */}
          <h2
            className="pointer-events-none select-none text-center font-display text-[18vw] uppercase leading-[0.8] text-accent/90 sm:text-[14vw] md:text-[12vw] lg:text-[180px]"
            aria-hidden="true"
          >
            TITULARES
          </h2>

          {/* Video insertado en el centro — rompe la continuidad del texto */}
          <div className="relative z-10 mx-auto -mt-[8vw] max-w-md sm:-mt-[6vw] sm:max-w-lg">
            <div className="overflow-hidden rounded-2xl border-4 border-white bg-black shadow-2xl">
              {/* Video container — COLOR ORIGINAL, sin grayscale */}
              <div className="relative aspect-[9/16] bg-black">
                <video
                  ref={videoRef}
                  className="h-full w-full object-cover"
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
                    className="group absolute inset-0 grid place-items-center bg-black/50 transition-colors hover:bg-black/40"
                  >
                    <motion.div
                      initial={{ scale: 0.9 }}
                      animate={{ scale: 1 }}
                      className="grid h-16 w-16 place-items-center rounded-full bg-accent text-black shadow-2xl transition-transform group-hover:scale-110"
                    >
                      <Play className="ml-1 h-7 w-7 fill-current" />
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
                <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/80 px-3 py-1.5 backdrop-blur-sm">
                  <button
                    onClick={togglePlay}
                    aria-label={playing ? "Pausar" : "Reproducir"}
                    className="grid h-7 w-7 place-items-center rounded-full text-white transition-colors hover:bg-white/20"
                  >
                    {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  </button>
                  <button
                    onClick={toggleMute}
                    aria-label={muted ? "Activar sonido" : "Silenciar"}
                    className="grid h-7 w-7 place-items-center rounded-full text-white transition-colors hover:bg-white/20"
                  >
                    {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                  </button>
                  <button
                    onClick={restart}
                    aria-label="Reiniciar video"
                    className="grid h-7 w-7 place-items-center rounded-full text-white transition-colors hover:bg-white/20"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Texto descriptivo debajo */}
          <div className="relative z-10 mt-12 max-w-2xl mx-auto text-center text-white">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent">
              Te presentamos a les verdaderos titulares
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
              Las familias del barrio Las Lagunas son les verdaderos titulares de esta
              construcción. No venimos a &ldquo;ayudar&rdquo;: venimos a construir a la par.
              Ellas decidieron, participaron y construyen junto a nosotrxs.
            </p>
            <p className="mt-6 text-sm italic text-accent/80">
              No falta nada para que entremos.
            </p>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}
