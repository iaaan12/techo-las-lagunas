import { test, expect } from "bun:test";
import { readdirSync, readFileSync, existsSync } from "fs";
import { join } from "path";

/**
 * D. Search/Navigation — FAQ y glosario no apuntan a anchors inexistentes.
 */

// Secciones renderizadas en page.tsx (importadas y usadas en el JSX)
const RENDERED_SECTIONS = [
  "inicio",
  "que-vas-a-vivir",
  "video-roles",
  "fin-de-semana",
  "checklist",
  "antes-de-venir",
  "no-llevar",
  "vivienda",
  "seguridad",
  "cuidado",
  "familias",
  "convivencia",
  "barrio",
  "acudir",
  "faq",
  "glosario",
  "simulador",
  "logros",
  "minijuego",
  "compromiso",
];

test("page.tsx importa y renderiza FAQ", () => {
  const pageContent = readFileSync(join(import.meta.dir, "../src/app/page.tsx"), "utf-8");
  expect(pageContent).toContain('import { FAQ }');
  expect(pageContent).toContain("<FAQ />");
});

test("page.tsx importa y renderiza Glossary", () => {
  const pageContent = readFileSync(join(import.meta.dir, "../src/app/page.tsx"), "utf-8");
  expect(pageContent).toContain('import { Glossary }');
  expect(pageContent).toContain("<Glossary />");
});

test("FAQ section tiene id='faq'", () => {
  const faqContent = readFileSync(join(import.meta.dir, "../src/sections/faq.tsx"), "utf-8");
  expect(faqContent).toMatch(/id=["']faq["']/);
});

test("Glossary section tiene id='glosario'", () => {
  const glossaryContent = readFileSync(join(import.meta.dir, "../src/sections/glossary.tsx"), "utf-8");
  expect(glossaryContent).toMatch(/id=["']glosario["']/);
});

test("NAV_ITEMS incluye faq y glosario", () => {
  const navContent = readFileSync(join(import.meta.dir, "../src/data/nav-items.ts"), "utf-8");
  expect(navContent).toContain('id: "faq"');
  expect(navContent).toContain('id: "glosario"');
});

test("no hay anchors fantasma en GlobalSearch", () => {
  const searchContent = readFileSync(join(import.meta.dir, "../src/components/global-search.tsx"), "utf-8");

  // Extraer todos los href: "#algo" del buildIndex
  const hrefMatches = searchContent.matchAll(/href:\s*`#([^`]+)`/g);
  const anchors = new Set<string>();
  for (const m of hrefMatches) {
    // Algunos href son dinámicos como `#${item.id}`, `#faq`, `#glosario`, `#seguridad`, `#que-vas-a-vivir`
    const val = m[1];
    if (!val.includes("${")) {
      anchors.add(val);
    }
  }

  // Los anchors estáticos deben corresponder a secciones renderizadas
  anchors.forEach((anchor) => {
    expect(RENDERED_SECTIONS).toContain(anchor);
  });
});
