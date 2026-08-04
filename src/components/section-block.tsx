"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import { StickyNote } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSectionNotes } from "@/hooks/use-section-notes";
import { useVibrate } from "@/hooks/use-vibrate";

/** Wrapper de sección con espaciado consistente e id para navegación. */
export function SectionShell({
  id,
  children,
  className,
  containerClassName,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-20 py-16 sm:py-24", className)}
      aria-labelledby={id ? `${id}-title` : undefined}
    >
      <div className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6", containerClassName)}>
        {children}
      </div>
    </section>
  );
}

/** Encabezado de sección con kicker, título grande y subtítulo. */
export function SectionHeader({
  kicker,
  title,
  subtitle,
  align = "left",
  id,
  sectionId,
}: {
  kicker?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "left" | "center";
  id?: string;
  sectionId?: string;
}) {
  return (
    <div
      className={cn(
        "mb-10 sm:mb-14 max-w-3xl",
        align === "center" && "mx-auto text-center"
      )}
    >
      {kicker && (
        <div
          className={cn(
            "mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary",
            align === "center" && "justify-center"
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {kicker}
        </div>
      )}
      <div className={cn("flex items-start gap-3", align === "center" && "justify-center")}>
        <h2
          id={id}
          className="font-display text-4xl uppercase leading-[0.95] text-foreground sm:text-5xl md:text-6xl"
        >
          {title}
        </h2>
        {sectionId && <NoteIndicator sectionId={sectionId} />}
      </div>
      {subtitle && (
        <p className="mt-4 text-base text-muted-foreground sm:text-lg">{subtitle}</p>
      )}
    </div>
  );
}

/** Texto grande que se revela al entrar en viewport. */
export function RevealText({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <span ref={ref} className={cn("inline-block overflow-hidden", className)}>
      <motion.span
        className="inline-block"
        initial={{ y: "110%" }}
        animate={inView ? { y: "0%" } : { y: "110%" }}
        transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Reveal simple con fade + translate. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Indicador visual de que hay una nota guardada en esta sección. */
function NoteIndicator({ sectionId }: { sectionId: string }) {
  const { sectionsWithNotes, hydrated } = useSectionNotes();
  const vibrate = useVibrate();
  const hasNote = hydrated && sectionsWithNotes.includes(sectionId);

  if (!hasNote) return null;

  return (
    <button
      onClick={() => vibrate(10)}
      aria-label={`Tenés una nota guardada en esta sección`}
      title="Tenés una nota guardada en esta sección"
      className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-black shadow-sm transition-transform hover:scale-110 sm:mt-2"
    >
      <StickyNote className="h-3.5 w-3.5" />
    </button>
  );
}
