import { test, expect } from "bun:test";
import { constructionConfig } from "../src/data/constructionConfig";

/**
 * C. Packing — items obligatorios esperados, guantes presentes, IDs únicos.
 */

const allItems = constructionConfig.packingCategories.flatMap((c) => c.items);
const requiredItems = allItems.filter((i) => i.required);

test("hay items de packing definidos", () => {
  expect(allItems.length).toBeGreaterThan(10);
});

test("los IDs de items son únicos", () => {
  const ids = allItems.map((i) => i.id);
  const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
  expect(duplicates).toEqual([]);
});

test("guantes de trabajo están en el checklist y son obligatorios", () => {
  const guantes = allItems.find((i) => i.label.toLowerCase().includes("guantes"));
  expect(guantes).toBeDefined();
  expect(guantes!.required).toBe(true);
});

test("los 12 obligatorios esperados están presentes", () => {
  const requiredLabels = requiredItems.map((i) => i.label.toLowerCase());

  const expected = [
    "manga larga",
    "pantalón largo",
    "cerradas", // zapatillas cerradas o borcegos
    "protector solar",
    "botella de agua",
    "guantes",
    "plato",
    "vaso", // vaso o taza
    "cubiertos",
    "vianda",
    "bolsa de dormir",
    "dni",
  ];

  expected.forEach((keyword) => {
    const found = requiredLabels.some((l) => l.includes(keyword));
    expect(found).toBe(true);
  });
});

test("aislante/colchoneta NO es obligatorio (es recomendado)", () => {
  const aislante = allItems.find((i) => i.label.toLowerCase().includes("aislante") || i.label.toLowerCase().includes("colchoneta"));
  if (aislante) {
    expect(aislante.required).toBeFalsy();
  }
});

test("requiredCount se calcula dinámicamente desde la config", () => {
  // El número de obligatorios debe venir de la config, no estar hardcodeado.
  // Actualmente: v1, v2, v3, p1, p2, p3 (guantes), d1, c1, c2, c3, c4, t1 = 12
  expect(requiredItems.length).toBe(12);
});
