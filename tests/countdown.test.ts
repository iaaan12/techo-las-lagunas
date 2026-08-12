import { test, expect } from "bun:test";
import { computeTimeLeft } from "../src/hooks/use-countdown";

/**
 * B. Countdown — fases before/during/after con timestamps exactos.
 *
 * Inicio: viernes 14/08/2026 19:00 -03:00
 * Fin:    domingo 16/08/2026 19:00 -03:00
 * Duración real: 48 horas.
 */

const EVENT_START = new Date("2026-08-14T19:00:00-03:00").getTime();
const EVENT_END = new Date("2026-08-16T19:00:00-03:00").getTime();
const ONE_MINUTE = 60 * 1000;
const ONE_HOUR = 60 * ONE_MINUTE;
const ONE_DAY = 24 * ONE_HOUR;

test("duración real del evento es 48 horas (no 72)", () => {
  expect(EVENT_END - EVENT_START).toBe(48 * ONE_HOUR);
});

test("minuto antes del inicio → fase 'before'", () => {
  const t = computeTimeLeft(EVENT_START, EVENT_END, EVENT_START - ONE_MINUTE);
  expect(t.phase).toBe("before");
  expect(t.isOver).toBe(false);
  expect(t.minutes).toBe(1);
  expect(t.seconds).toBe(0);
});

test("exactamente al inicio → fase 'during'", () => {
  const t = computeTimeLeft(EVENT_START, EVENT_END, EVENT_START);
  expect(t.phase).toBe("during");
  expect(t.isOver).toBe(false);
  expect(t.totalMs).toBe(48 * ONE_HOUR);
});

test("durante el sábado → fase 'during'", () => {
  // Sábado 15/08 a las 12:00 -03:00
  const saturday = new Date("2026-08-15T12:00:00-03:00").getTime();
  const t = computeTimeLeft(EVENT_START, EVENT_END, saturday);
  expect(t.phase).toBe("during");
  expect(t.isOver).toBe(false);
  // Faltan 7 horas hasta el fin (19:00 del domingo 16)
  // Sábado 12:00 → Domingo 19:00 = 31 horas
  expect(t.hours).toBe(7); // 31h % 24 = 7
  expect(t.days).toBe(1);
});

test("minuto antes del final → fase 'during'", () => {
  const t = computeTimeLeft(EVENT_START, EVENT_END, EVENT_END - ONE_MINUTE);
  expect(t.phase).toBe("during");
  expect(t.isOver).toBe(false);
  expect(t.minutes).toBe(1);
  expect(t.seconds).toBe(0);
});

test("exactamente al final → fase 'after'", () => {
  const t = computeTimeLeft(EVENT_START, EVENT_END, EVENT_END);
  expect(t.phase).toBe("after");
  expect(t.isOver).toBe(true);
  expect(t.totalMs).toBe(0);
});

test("lunes posterior → fase 'after'", () => {
  // Lunes 17/08 a las 10:00 -03:00
  const monday = new Date("2026-08-17T10:00:00-03:00").getTime();
  const t = computeTimeLeft(EVENT_START, EVENT_END, monday);
  expect(t.phase).toBe("after");
  expect(t.isOver).toBe(true);
  expect(t.totalMs).toBe(0);
  expect(t.days).toBe(0);
  expect(t.hours).toBe(0);
});

test("mucho antes del evento → fase 'before' con días correctos", () => {
  // 1 de enero de 2026
  const jan = new Date("2026-01-01T00:00:00-03:00").getTime();
  const t = computeTimeLeft(EVENT_START, EVENT_END, jan);
  expect(t.phase).toBe("before");
  expect(t.isOver).toBe(false);
  expect(t.days).toBeGreaterThan(200);
});
