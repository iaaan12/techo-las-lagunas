/**
 * Store del minijuego — Construcción Colectiva Las Lagunas
 *
 * Zustand v5 + middleware `persist` con localStorage.
 * - Clave: `techo:minigame:career:v1` (compartida con persistence.ts).
 * - Auto-save en cada cambio de estado (gracias a `persist`).
 * - Maneja datos corruptos o versiones antiguas con `migrate` + `merge`.
 * Lenguaje: voseo argentino + lenguaje inclusivo con "x".
 */

import { create } from "zustand";
import { persist, createJSONStorage, type StateStorage } from "zustand/middleware";

import type {
  CareerTrack,
  EventOutcome,
  FinalSummary,
  GameEvent,
  GameNotification,
  GameSession,
  NotificationType,
  PlayerCharacter,
  Pronouns,
} from "@/types/minigame";

import { QUICK_EVENTS } from "@/data/minigame/quickEvents";
import { CAREER_EVENTS } from "@/data/minigame/careerEvents";
import { getStartingRole } from "@/data/minigame/roles";
import { ACHIEVEMENT_BY_ID } from "@/data/minigame/achievements";

import {
  advanceChapter,
  applyEffects,
  calculateFinalSummary,
  checkConditions,
  createDefaultStats,
  pickNextEvent,
  resolveOutcome,
} from "@/lib/minigame/engine";
import {
  STORAGE_KEY,
  isValidSession,
  loadSession as loadSessionFromStorage,
  saveSession as saveSessionToStorage,
} from "@/lib/minigame/persistence";

/* ============================================================
 * CONSTANTES
 * ============================================================ */

/** Todos los eventos combinados (rápidos + carrera). */
const ALL_EVENTS: GameEvent[] = [...QUICK_EVENTS, ...CAREER_EVENTS];

/** Versión del esquema de persistencia del store. */
const STORE_VERSION = 1;

/* ============================================================
 * TIPOS DEL STORE
 * ============================================================ */

interface StartSessionParams {
  name: string;
  pronouns: Pronouns;
  startingArea: CareerTrack;
  mode: "quick" | "career";
}

/** Estado que se persiste en localStorage (subset del estado completo). */
interface PersistedState {
  session: GameSession | null;
  seenEvents: string[];
}

/** Estado completo del store (estado + acciones). */
interface MinigameStoreState extends PersistedState {
  /** Outcome del último evento resuelto (efímero, no persistido). */
  currentOutcome: EventOutcome | null;
  /** Notificaciones efímeras para UI (no persistidas). */
  notifications: GameNotification[];

  // Acciones.
  startSession: (params: StartSessionParams) => void;
  makeChoice: (eventId: string, optionId: string) => void;
  nextEvent: () => void;
  endSession: () => FinalSummary | null;
  resetSession: () => void;
  loadSession: () => void;
  saveSession: () => void;
  addNotification: (text: string, type: NotificationType) => string;
  clearNotifications: () => void;
}

/* ============================================================
 * HELPERS
 * ============================================================ */

/** Genera un id único (usa crypto.randomUUID si está disponible). */
function generateId(): string {
  try {
    if (
      typeof crypto !== "undefined" &&
      typeof crypto.randomUUID === "function"
    ) {
      return crypto.randomUUID();
    }
  } catch {
    // ignore
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

/** Crea un personaje nuevo con stats iniciales y rol de arranque. */
function createPlayer(params: StartSessionParams): PlayerCharacter {
  const stats = createDefaultStats();
  const startingRole = getStartingRole(params.startingArea);
  return {
    name: params.name,
    pronouns: params.pronouns,
    startingArea: params.startingArea,
    stats,
    currentRoles: [startingRole.id],
    flags: {},
    achievements: [],
    history: [],
    chapter: 1,
    energy: stats.energia,
  };
}

/* ============================================================
 * STORE
 * ============================================================ */

export const useMinigameStore = create<MinigameStoreState>()(
  persist(
    (set, get) => ({
      // Estado inicial.
      session: null,
      seenEvents: [],
      currentOutcome: null,
      notifications: [],

      /* ---------- startSession ---------- */
      startSession: (params) => {
        const player = createPlayer(params);
        const baseSession: GameSession = {
          player,
          currentEventId: null,
          mode: params.mode,
          startedAt: Date.now(),
          savedAt: Date.now(),
        };

        // Elegir primer evento disponible.
        const firstEvent = pickNextEvent(baseSession, ALL_EVENTS);

        const session: GameSession = firstEvent
          ? { ...baseSession, currentEventId: firstEvent.id }
          : baseSession;

        const seenEvents = firstEvent ? [firstEvent.id] : [];

        set({
          session,
          seenEvents,
          currentOutcome: null,
          notifications: [],
        });
      },

      /* ---------- makeChoice ---------- */
      makeChoice: (eventId, optionId) => {
        const current = get().session;
        if (!current) return;

        const event = ALL_EVENTS.find((e) => e.id === eventId);
        if (!event) {
          get().addNotification("No se encontró el evento.", "warning");
          return;
        }

        const option = event.options.find((o) => o.id === optionId);
        if (!option) {
          get().addNotification("No se encontró la opción.", "warning");
          return;
        }

        // Verificar condiciones de la opción (si las tiene).
        if (option.conditions && !checkConditions(option.conditions, current)) {
          get().addNotification(
            "Esa opción no está disponible ahora.",
            "warning",
          );
          return;
        }

        // Aplicar efectos.
        const afterEffects = applyEffects(current, option.effects);

        // Resolver outcome (fijo o ponderado).
        const resolved = resolveOutcome(option, afterEffects);
        const outcome: EventOutcome = {
          text: resolved.text,
          type: resolved.type,
        };

        // Actualizar historial del personaje y marcar evento como resuelto.
        const newHistory = [...afterEffects.player.history, eventId];
        const newSession: GameSession = {
          ...afterEffects,
          player: {
            ...afterEffects.player,
            history: newHistory,
          },
          currentEventId: null, // Se setea de nuevo en nextEvent.
          savedAt: Date.now(),
        };

        const newSeen = get().seenEvents.includes(eventId)
          ? get().seenEvents
          : [...get().seenEvents, eventId];

        set({
          session: newSession,
          currentOutcome: outcome,
          seenEvents: newSeen,
        });

        // Notificar logros desbloqueados por esta opción.
        if (option.effects.achievements && option.effects.achievements.length > 0) {
          option.effects.achievements.forEach((achId) => {
            const ach = ACHIEVEMENT_BY_ID[achId];
            const label = ach ? ach.name : achId;
            get().addNotification(`Logro desbloqueado: ${label}`, "achievement");
          });
        }

        // Notificar roles desbloqueados.
        if (option.effects.unlockRoles && option.effects.unlockRoles.length > 0) {
          option.effects.unlockRoles.forEach(() => {
            get().addNotification("Nuevo rol desbloqueado", "success");
          });
        }
      },

      /* ---------- nextEvent ---------- */
      nextEvent: () => {
        const current = get().session;
        if (!current) return;

        // Intentar obtener el próximo evento del capítulo actual.
        let next = pickNextEvent(current, ALL_EVENTS);

        // Si no hay y estamos en carrera, avanzar capítulo y reintentar.
        if (!next && current.mode === "career" && current.player.chapter < 4) {
          const advanced = advanceChapter(current);
          next = pickNextEvent(advanced, ALL_EVENTS);
          if (next) {
            const seen = get().seenEvents.includes(next.id)
              ? get().seenEvents
              : [...get().seenEvents, next.id];
            set({
              session: {
                ...advanced,
                currentEventId: next.id,
                savedAt: Date.now(),
              },
              currentOutcome: null,
              seenEvents: seen,
            });
            get().addNotification(
              `Capítulo ${advanced.player.chapter}`,
              "info",
            );
            return;
          }
        }

        if (next) {
          const seen = get().seenEvents.includes(next.id)
            ? get().seenEvents
            : [...get().seenEvents, next.id];
          set({
            session: {
              ...current,
              currentEventId: next.id,
              savedAt: Date.now(),
            },
            currentOutcome: null,
            seenEvents: seen,
          });
        } else {
          // No hay más eventos disponibles.
          set({
            session: { ...current, currentEventId: null, savedAt: Date.now() },
          });
          get().addNotification(
            current.mode === "quick"
              ? "Fin de la partida rápida"
              : "Fin de la carrera",
            "info",
          );
        }
      },

      /* ---------- endSession ---------- */
      endSession: () => {
        const current = get().session;
        if (!current) return null;
        return calculateFinalSummary(current);
      },

      /* ---------- resetSession ---------- */
      resetSession: () => {
        try {
          useMinigameStore.persist.clearStorage();
        } catch {
          // Silencioso: si falla, igualmente reseteamos el estado.
        }
        set({
          session: null,
          seenEvents: [],
          currentOutcome: null,
          notifications: [],
        });
      },

      /* ---------- loadSession ---------- */
      loadSession: () => {
        // Intentar cargar vía persistence.ts (maneja corrupción graceful).
        const loaded = loadSessionFromStorage();
        if (loaded) {
          set({
            session: loaded,
            currentOutcome: null,
          });
          return;
        }
        // Fallback: pedir a Zustand que rehidrate desde su storage.
        try {
          void useMinigameStore.persist.rehydrate();
        } catch {
          // Silencioso.
        }
      },

      /* ---------- saveSession ---------- */
      saveSession: () => {
        const current = get().session;
        if (!current) return;
        // Forzar un cambio de estado para que persist auto-save dispare.
        const updated: GameSession = { ...current, savedAt: Date.now() };
        set({ session: updated });
        // Además, escribir directamente vía persistence.ts por si acaso.
        saveSessionToStorage(updated);
      },

      /* ---------- addNotification ---------- */
      addNotification: (text, type) => {
        const id = generateId();
        const notification: GameNotification = { id, text, type };
        set((state) => ({
          notifications: [...state.notifications, notification],
        }));
        return id;
      },

      /* ---------- clearNotifications ---------- */
      clearNotifications: () => {
        set({ notifications: [] });
      },
    }),
    {
      name: STORAGE_KEY,
      version: STORE_VERSION,
      // Storage seguro para SSR (localStorage no disponible en server).
      // En SSR devuelve un noop storage; en cliente usa localStorage real.
      storage: createJSONStorage((): StateStorage => {
        if (typeof window === "undefined") {
          return {
            getItem: () => null,
            setItem: () => undefined,
            removeItem: () => undefined,
          };
        }
        return window.localStorage;
      }),
      // Solo persistimos sesión + eventos vistos. Outcome y notificaciones son efímeros.
      partialize: (state): PersistedState => ({
        session: state.session,
        seenEvents: state.seenEvents,
      }),
      // Migración: para versiones antiguas o datos corruptos, validar y devolver seguro.
      migrate: (persistedState, version): PersistedState => {
        void version;
        if (!persistedState || typeof persistedState !== "object") {
          return { session: null, seenEvents: [] };
        }
        const candidate = persistedState as Partial<PersistedState>;
        const session = isValidSession(candidate.session) ? candidate.session : null;
        const seenEvents = Array.isArray(candidate.seenEvents)
          ? candidate.seenEvents.filter((s): s is string => typeof s === "string")
          : [];
        return { session, seenEvents };
      },
      // Merge personalizado: si la sesión persistida es inválida, descartarla.
      merge: (persistedState, currentState): MinigameStoreState => {
        const base: MinigameStoreState = {
          ...currentState,
          session: null,
          seenEvents: [],
          currentOutcome: null,
          notifications: [],
        };
        if (!persistedState || typeof persistedState !== "object") {
          return base;
        }
        const persisted = persistedState as Partial<PersistedState>;
        const session = isValidSession(persisted.session) ? persisted.session : null;
        const seenEvents = Array.isArray(persisted.seenEvents)
          ? persisted.seenEvents.filter((s): s is string => typeof s === "string")
          : [];
        return {
          ...base,
          session,
          seenEvents,
        };
      },
    },
  ),
);

/* ============================================================
 * SELECTORES UTILITARIOS (opcional, para usar en componentes)
 * ============================================================ */

/** Devuelve el evento actual (o null si no hay sesión o no hay evento activo). */
export function selectCurrentEvent(state: MinigameStoreState): GameEvent | null {
  if (!state.session || !state.session.currentEventId) return null;
  return ALL_EVENTS.find((e) => e.id === state.session?.currentEventId) ?? null;
}

/** Devuelve true si hay un evento activo esperando decisión. */
export function selectHasActiveEvent(state: MinigameStoreState): boolean {
  return Boolean(state.session?.currentEventId);
}

/** Devuelve el modo de juego actual (o null si no hay sesión). */
export function selectMode(state: MinigameStoreState): "quick" | "career" | null {
  return state.session?.mode ?? null;
}
