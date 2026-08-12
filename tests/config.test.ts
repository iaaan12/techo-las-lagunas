import { test, expect } from "bun:test";
import { constructionConfig } from "../src/data/constructionConfig";

/**
 * A. Config pública — verifica que no haya datos sensibles o placeholders visibles.
 */

test("no hay números de teléfono personales hardcodeados en contactos", () => {
  // Los contactos no deben tener campos phone/whatsapp con números personales.
  // Solo se permiten números de emergencia públicos (107, 911, 100).
  const personalPhonePattern = /\+?5?4?9?\s?11\s?\d{4}|\+54\s?9\s?\d{3,4}\s?\d{3,4}/;
  constructionConfig.contacts.forEach((c) => {
    const phone = (c as { phone?: string }).phone;
    const whatsapp = (c as { whatsapp?: string }).whatsapp;
    if (phone) expect(phone).not.toMatch(personalPhonePattern);
    if (whatsapp) expect(whatsapp).not.toMatch(personalPhonePattern);
  });
});

test("no hay chat.whatsapp.com hardcodeado", () => {
  const json = JSON.stringify(constructionConfig.links);
  expect(json).not.toContain("chat.whatsapp.com");
});

test("no hay wa.me personal hardcodeado", () => {
  const json = JSON.stringify(constructionConfig.links);
  expect(json).not.toContain("wa.me/");
});

test("no hay placeholders visibles tipo [URL o [ASÍ]", () => {
  const json = JSON.stringify(constructionConfig);
  expect(json).not.toContain("[URL");
  expect(json).not.toContain("[ASÍ");
  expect(json).not.toContain("[Tel");
  expect(json).not.toContain("[Dirección");
});

test("whatsappGroup viene de env o es string vacío", () => {
  // En el entorno de test sin env, debe ser ""
  expect(constructionConfig.links.whatsappGroup).toBe("");
});

test("los teléfonos de emergencia son números públicos conocidos", () => {
  const validNumbers = ["107", "911", "100"];
  constructionConfig.emergencyPhones.forEach((e) => {
    expect(validNumbers).toContain(e.number);
  });
});

test("JC no tiene placeholder: true", () => {
  const jc = constructionConfig.contacts.find((c) => c.id === "jc");
  expect(jc).toBeDefined();
  expect(jc!.placeholder).toBe(false);
  expect(jc!.name).not.toContain("a confirmar");
});

test("testimonials está vacío (no hay identidades ficticias)", () => {
  expect(constructionConfig.testimonials).toEqual([]);
});

test("eventStart y eventEnd están definidos con offset -03:00", () => {
  expect(constructionConfig.construction.eventStart).toMatch(/-03:00$/);
  expect(constructionConfig.construction.eventEnd).toMatch(/-03:00$/);
  expect(new Date(constructionConfig.construction.eventEnd).getTime())
    .toBeGreaterThan(new Date(constructionConfig.construction.eventStart).getTime());
});
