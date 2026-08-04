/**
 * Roles del minijuego — Construcción Colectiva Las Lagunas
 *
 * 4 pistas de carrera con 4-5 roles cada una (17 en total).
 * Lenguaje: voseo argentino + lenguaje inclusivo con "x".
 * Datos ficticios, sin información sensible.
 */

import type { CareerTrack, Role } from "@/types/minigame";

export const CAREER_TRACKS: { id: CareerTrack; label: string; description: string; emoji: string }[] = [
  {
    id: "construccion",
    label: "Construcción",
    description:
      "Pista para quien quiere levantar paredes, mezclar y dejar la marca en la obra.",
    emoji: "brick",
  },
  {
    id: "logistica",
    label: "Logística",
    description:
      "Pista para quien organiza herramientas, materiales y que todo llegue a tiempo.",
    emoji: "package",
  },
  {
    id: "intendencia",
    label: "Intendencia",
    description:
      "Pista para quien sostiene la energía del voluntariado: alimentación, descanso y escuela.",
    emoji: "utensils",
  },
  {
    id: "territorial",
    label: "Territorial",
    description:
      "Pista para quien prioriza el vínculo con las familias y el barrio.",
    emoji: "heart-handshake",
  },
];

export const ROLES: Role[] = [
  /* ---------- Construcción ---------- */
  {
    id: "construccion-voluntarix",
    name: "Voluntarix",
    track: "construccion",
    description:
      "Ponés ladrillo, mezclás y aprendés de lxs referentes. Tu energía es clave.",
    order: 0,
  },
  {
    id: "construccion-referente-cuadrilla",
    name: "Referente de cuadrilla",
    track: "construccion",
    description:
      "Coordinás a un grupito de 4-6 personas en una tarea específica de la obra.",
    order: 1,
  },
  {
    id: "construccion-monitorx",
    name: "Monitorx",
    track: "construccion",
    description:
      "Velás por la seguridad y la técnica en tu cuadrilla. Explicás y cuidás.",
    order: 2,
  },
  {
    id: "construccion-jefx-escuela",
    name: "Jefx de escuela",
    track: "construccion",
    description:
      "Sos responsable de una vivienda completa y de todas las cuadrillas que trabajan ahí.",
    order: 3,
  },
  {
    id: "construccion-jefx-trabajo",
    name: "Jefx de trabajo",
    track: "construccion",
    description:
      "Coordinás todas las escuelas del trabajo. Mirada general de la obra.",
    order: 4,
  },

  /* ---------- Logística ---------- */
  {
    id: "logistica-voluntarix",
    name: "Voluntarix de logística",
    track: "logistica",
    description:
      "Acomodás, cargás y descargás. El motor silencioso que hace que todo fluya.",
    order: 0,
  },
  {
    id: "logistica-referente-herramientas",
    name: "Referente de herramientas",
    track: "logistica",
    description:
      "Cuidás el inventario de herramientas, prestás y registrás devoluciones.",
    order: 1,
  },
  {
    id: "logistica-coordinacion-materiales",
    name: "Coordinación de materiales",
    track: "logistica",
    description:
      "Asegurás que cada cuadrilla tenga cemento, ladrillos y lo que necesita a tiempo.",
    order: 2,
  },
  {
    id: "logistica-jefx",
    name: "Jefx de logística",
    track: "logistica",
    description:
      "Sostenés la logística completa del fin de semana. Todo pasa por vos.",
    order: 3,
  },

  /* ---------- Intendencia ---------- */
  {
    id: "intendencia-voluntarix",
    name: "Voluntarix de intendencia",
    track: "intendencia",
    description:
      "Servís, limpiás y cuidás los espacios comunes. El alma del comedor.",
    order: 0,
  },
  {
    id: "intendencia-responsable-alimentacion",
    name: "Responsable de alimentación",
    track: "intendencia",
    description:
      "Coordinás los tiempos de las comidas, raciones y agua para todo el voluntariado.",
    order: 1,
  },
  {
    id: "intendencia-responsable-escuela",
    name: "Responsable de escuela",
    track: "intendencia",
    description:
      "Gestionás la escuela sede: espacios, descanso, higiene y convivencia.",
    order: 2,
  },
  {
    id: "intendencia-coordinacion",
    name: "Coordinación de intendencia",
    track: "intendencia",
    description:
      "Liderás toda la intendencia del fin de semana. Sostenés la energía colectiva.",
    order: 3,
  },

  /* ---------- Territorial ---------- */
  {
    id: "territorial-voluntarix-relevamiento",
    name: "Voluntarix de relevamiento",
    track: "territorial",
    description:
      "Acompañás visitas y escuchás. Tu rol es observar y registrar con respeto.",
    order: 0,
  },
  {
    id: "territorial-referente-visitas",
    name: "Referente de visitas",
    track: "territorial",
    description:
      "Coordinás el equipo de visitas a familias. Cuidás el tono y los tiempos.",
    order: 1,
  },
  {
    id: "territorial-vinculacion-familias",
    name: "Vinculación con familias",
    track: "territorial",
    description:
      "Sostén del vínculo entre el voluntariado y las familias del barrio.",
    order: 2,
  },
  {
    id: "territorial-coordinacion",
    name: "Coordinación territorial",
    track: "territorial",
    description:
      "Responsable de la estrategia territorial del fin de semana.",
    order: 3,
  },
];

/** Mapa id → role para búsqueda rápida. */
export const ROLE_BY_ID: Record<string, Role> = ROLES.reduce(
  (acc, role) => {
    acc[role.id] = role;
    return acc;
  },
  {} as Record<string, Role>,
);

/** Devuelve los roles de una pista ordenados por su campo `order`. */
export function getRolesByTrack(track: CareerTrack): Role[] {
  return ROLES.filter((r) => r.track === track).sort((a, b) => a.order - b.order);
}

/** Devuelve el rol inicial (order 0) de una pista. */
export function getStartingRole(track: CareerTrack): Role {
  const roles = getRolesByTrack(track);
  const initial = roles.find((r) => r.order === 0) ?? roles[0];
  if (!initial) {
    throw new Error(`No se encontró rol inicial para la pista: ${track}`);
  }
  return initial;
}

/** Devuelve el siguiente rol dentro de la misma pista, o null si es el último. */
export function getNextRole(roleId: string): Role | null {
  const role = ROLE_BY_ID[roleId];
  if (!role) return null;
  const trackRoles = getRolesByTrack(role.track);
  const next = trackRoles.find((r) => r.order === role.order + 1);
  return next ?? null;
}
