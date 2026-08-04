/**
 * Persistencia del minijuego — Construcción Colectiva Las Lagunas
 *
 * Helpers para guardar, cargar, exportar e importar sesiones en localStorage.
 * - Clave: `techo:minigame:career:v1`
 * - Maneja datos corruptos y versiones antiguas con gracia.
 * - Sin `any`: usa validación por tipo en runtime.
 * Lenguaje: voseo argentino + lenguaje inclusivo con "x".
 */

import type { GameSession, PlayerStatKey, PlayerStats } from "@/types/minigame";

/** Clave de localStorage. */
export const STORAGE_KEY = "techo:minigame:career:v1";

/** Versión actual del esquema de persistencia (para migraciones futuras). */
export const STORAGE_VERSION = 1;

/** Lista de las 8 stats válidas, usada para validación. */
const VALID_STATS: readonly PlayerStatKey[] = [
  "experiencia",
  "liderazgo",
  "trabajoEquipo",
  "organizacion",
  "comunicacion",
  "vinculoTerritorial",
  "energia",
  "confianzaEquipo",
] as const;

/** Verifica que el valor sea un número entero entre 0 y 100. */
function isValidStatValue(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isFinite(value) &&
    value >= 0 &&
    value <= 100
  );
}

/** Valida que un objeto sea un `PlayerStats` válido. */
function isValidStats(value: unknown): value is PlayerStats {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return VALID_STATS.every((key) => isValidStatValue(candidate[key]));
}

/** Valida que un valor sea string no vacío. */
function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

/** Valida que un valor sea un array de strings. */
function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((v) => typeof v === "string");
}

/** Valida que un valor sea un objeto plano de flags. */
function isFlagsObject(value: unknown): value is Record<string, boolean> {
  if (typeof value !== "object" || value === null) return false;
  return Object.values(value).every((v) => typeof v === "boolean");
}

/**
 * Valida que un objeto desconocido sea un `GameSession` válido.
 * Es estricta: si falta cualquier campo crítico, devuelve false.
 */
export function isValidSession(value: unknown): value is GameSession {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;

  // player.
  const player = v.player;
  if (typeof player !== "object" || player === null) return false;
  const p = player as Record<string, unknown>;
  if (!isNonEmptyString(p.name)) return false;
  if (!["elle", "ella", "él"].includes(p.pronouns as string)) return false;
  if (!["construccion", "logistica", "intendencia", "territorial"].includes(p.startingArea as string)) {
    return false;
  }
  if (!isValidStats(p.stats)) return false;
  if (!isStringArray(p.currentRoles)) return false;
  if (!isFlagsObject(p.flags)) return false;
  if (!isStringArray(p.achievements)) return false;
  if (!isStringArray(p.history)) return false;
  if (typeof p.chapter !== "number" || p.chapter < 1 || p.chapter > 4) return false;
  if (typeof p.energy !== "number" || !Number.isFinite(p.energy)) return false;

  // sesión.
  if (!["quick", "career"].includes(v.mode as string)) return false;
  if (typeof v.startedAt !== "number" || !Number.isFinite(v.startedAt)) return false;
  if (typeof v.savedAt !== "number" || !Number.isFinite(v.savedAt)) return false;
  // currentEventId puede ser string o null.
  if (v.currentEventId !== null && typeof v.currentEventId !== "string") return false;

  return true;
}

/* ============================================================
 * ACCESO A LOCALSTORAGE (safe para SSR)
 * ============================================================ */

/** Devuelve true si localStorage está disponible (no en SSR). */
function hasLocalStorage(): boolean {
  try {
    return typeof window !== "undefined" && "localStorage" in window;
  } catch {
    return false;
  }
}

/* ============================================================
 * API PÚBLICA
 * ============================================================ */

/**
 * Guarda una sesión en localStorage.
 * Escribe en el formato compatible con el middleware `persist` de Zustand
 * (`{ state: { session, seenEvents }, version }`), de modo que tanto el store
 * como este módulo puedan leer/escribir la misma entrada sin conflictos.
 * Devuelve true si se guardó, false si hubo error (ej: SSR o cuota llena).
 */
export function saveSession(session: GameSession): boolean {
  if (!hasLocalStorage()) return false;
  try {
    const payload = {
      state: {
        session,
        seenEvents: [...session.player.history],
      },
      version: STORAGE_VERSION,
    };
    const json = JSON.stringify(payload);
    window.localStorage.setItem(STORAGE_KEY, json);
    return true;
  } catch {
    // Cuota llena, modo privado, etc.
    return false;
  }
}

/**
 * Extrae la sesión candidata de un payload parseado, soportando múltiples formatos:
 * - Zustand persist: `{ state: { session, seenEvents }, version }`.
 * - Directo legacy: `{ session, savedAt, version }`.
 * - Suelto: el objeto es la sesión misma.
 */
function extractSessionCandidate(parsed: unknown): unknown {
  if (typeof parsed !== "object" || parsed === null) return null;
  const obj = parsed as Record<string, unknown>;
  // Formato Zustand.
  const state = obj.state;
  if (typeof state === "object" && state !== null) {
    const s = (state as Record<string, unknown>).session;
    if (s !== undefined) return s;
  }
  // Formato directo con envoltorio.
  if (obj.session !== undefined) return obj.session;
  // Suelto.
  return obj;
}

/**
 * Carga una sesión desde localStorage.
 * - Si no hay datos, devuelve null.
 * - Si los datos están corruptos o son de una versión antigua incompatible,
 *   los limpia y devuelve null (graceful degradation).
 * - Soporta tanto el formato Zustand persist como un formato directo.
 */
export function loadSession(): GameSession | null {
  if (!hasLocalStorage()) return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) {
      // Datos corruptos: limpiar.
      clearSession();
      return null;
    }

    const sessionCandidate = extractSessionCandidate(parsed);

    if (isValidSession(sessionCandidate)) {
      // Actualizamos savedAt al cargar para reflejar el último acceso.
      return { ...(sessionCandidate as GameSession), savedAt: Date.now() };
    }

    // No válido: limpiar para no volver a fallar.
    clearSession();
    return null;
  } catch {
    // JSON inválido o error inesperado.
    clearSession();
    return null;
  }
}

/** Elimina la sesión guardada de localStorage. */
export function clearSession(): void {
  if (!hasLocalStorage()) return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Silencioso.
  }
}

/**
 * Exporta una sesión como string JSON (para descarga o compartir).
 * Incluye metadatos de versión.
 */
export function exportSession(session: GameSession): string {
  const payload = {
    version: STORAGE_VERSION,
    exportedAt: Date.now(),
    session,
  };
  return JSON.stringify(payload, null, 2);
}

/**
 * Importa una sesión desde un string JSON.
 * - Valida el contenido con `isValidSession`.
 * - Devuelve la sesión si es válida, o null si no lo es.
 * - No guarda en localStorage automáticamente (eso lo hace el store).
 */
export function importSession(json: string): GameSession | null {
  try {
    const parsed: unknown = JSON.parse(json);
    if (typeof parsed !== "object" || parsed === null) return null;

    const payload = parsed as Record<string, unknown>;
    // Aceptar tanto `{ session: {...} }` como `{...sesión directamente}`.
    const candidate = payload.session ?? payload;
    if (isValidSession(candidate)) {
      return { ...(candidate as GameSession), savedAt: Date.now() };
    }
    return null;
  } catch {
    return null;
  }
}
