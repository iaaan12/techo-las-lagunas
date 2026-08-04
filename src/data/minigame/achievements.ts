/**
 * Logros del minijuego — Construcción Colectiva Las Lagunas
 *
 * 17 logros con escenarios realistas de voluntariado, tono ligero.
 * `icon` es el nombre del ícono Lucide (string) para mapear en el frontend.
 * Lenguaje: voseo argentino + lenguaje inclusivo con "x".
 */

import type { Achievement } from "@/types/minigame";

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "primera-actividad",
    name: "Primera actividad",
    description: "Participaste de tu primera actividad como voluntarix.",
    icon: "Sparkles",
    rarity: "comun",
    condition: "Completar el primer evento del Capítulo 1.",
  },
  {
    id: "construccion-finalizada",
    name: "Construcción finalizada",
    description: "Llegaste al cierre del Capítulo 3 (Construcción).",
    icon: "Hammer",
    rarity: "destacado",
    condition: "Completar todos los eventos del Capítulo 3.",
  },
  {
    id: "gran-resolucion-conflicto",
    name: "Gran resolución de conflicto",
    description: "Elegiste una opción que bajó los decibeles del equipo.",
    icon: "HeartHandshake",
    rarity: "especial",
    condition: "Elegir la opción de mediación en un conflicto del equipo.",
  },
  {
    id: "liderazgo-horizontal",
    name: "Liderazgo horizontal",
    description: "Coordinaste sin imponer: tu liderazgo fue colectivo.",
    icon: "Users",
    rarity: "especial",
    condition: "Terminar con liderazgo + trabajoEquipo + comunicacion altos.",
  },
  {
    id: "equipo-confia",
    name: "Equipo que confía",
    description: "Tu cuadrilla llegó a confianzaEquipo 80 o más.",
    icon: "ShieldCheck",
    rarity: "destacado",
    condition: "confianzaEquipo >= 80 al cierre.",
  },
  {
    id: "plan-b",
    name: "Plan B",
    description: "Adaptaste un imprevisto y sacaste adelante la jornada.",
    icon: "Wrench",
    rarity: "especial",
    condition: "Elegir la opción adaptativa ante un evento de imprevisto.",
  },
  {
    id: "fin-de-semana-inolvidable",
    name: "Fin de semana inolvidable",
    description: "Completaste el modo carrera entero.",
    icon: "CalendarHeart",
    rarity: "extraordinario",
    condition: "Completar el Capítulo 4 (Seguimiento).",
  },
  {
    id: "primera-pared",
    name: "Primera pared",
    description: "Levantaste tu primera pared como voluntarix.",
    icon: "BrickWall",
    rarity: "comun",
    condition: "Elegir la opción de construir en el Capítulo 3.",
  },
  {
    id: "maestro-del-cafe",
    name: "Maestrx del café",
    description: "Organizaste el desayuno y nadie se quedó sin su taza.",
    icon: "Coffee",
    rarity: "comun",
    condition: "Elegir la opción de organizar el desayuno.",
  },
  {
    id: "playlist-del-viaje",
    name: "Playlist del viaje",
    description: "Elegiste la música del colectivo y se cantó fuerte.",
    icon: "Music",
    rarity: "comun",
    condition: "Elegir la opción de música para el viaje.",
  },
  {
    id: "clima-ganado",
    name: "Clima ganado",
    description: "Ante el cambio de clima, te adaptaste y la jornada siguió.",
    icon: "CloudSun",
    rarity: "comun",
    condition: "Elegir la opción adaptativa ante un cambio de clima.",
  },
  {
    id: "checklist-completo",
    name: "Checklist completo",
    description: "Llegaste con todo el material y herramientas registradas.",
    icon: "ClipboardCheck",
    rarity: "comun",
    condition: "Completar el evento de materiales del Capítulo 2.",
  },
  {
    id: "motor-del-equipo",
    name: "Motor del equipo",
    description: "Animaste al voluntariado cuando estaba más cansadx.",
    icon: "Flame",
    rarity: "especial",
    condition: "Elegir la opción de alegrar al equipo en un momento bajo.",
  },
  {
    id: "escucha-activa",
    name: "Escucha activa",
    description: "Escuchaste antes de hablar en una reunión clave.",
    icon: "Ear",
    rarity: "especial",
    condition: "Elegir la opción de escuchar primero en el Capítulo 1.",
  },
  {
    id: "mano-a-mano",
    name: "Mano a mano con familias",
    description: "Sostuviste un vínculo respetuoso con una familia.",
    icon: "HandHeart",
    rarity: "destacado",
    condition: "Terminar con vinculoTerritorial >= 70.",
  },
  {
    id: "referente-emergente",
    name: "Referente emergente",
    description: "Te ofreciste para coordinar cuando hizo falta.",
    icon: "UserCheck",
    rarity: "especial",
    condition: "Desbloquear tu segundo rol de carrera.",
  },
  {
    id: "energia-solar",
    name: "Energía solar",
    description: "Terminaste el fin de semana con energía 90 o más.",
    icon: "Sun",
    rarity: "especial",
    condition: "energia >= 90 al cierre.",
  },
];

/** Mapa id → achievement para búsqueda rápida. */
export const ACHIEVEMENT_BY_ID: Record<string, Achievement> = ACHIEVEMENTS.reduce(
  (acc, a) => {
    acc[a.id] = a;
    return acc;
  },
  {} as Record<string, Achievement>,
);
