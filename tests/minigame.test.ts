import { test, expect } from "bun:test";
import { existsSync, readFileSync, readdirSync, statSync } from "fs";
import { join } from "path";

/**
 * F. Minijuego — no hay import de onlineLeaderboard, no hay endpoint de leaderboard, ranking es local.
 */

test("no existe el archivo onlineLeaderboard.ts", () => {
  const path = join(import.meta.dir, "../src/lib/minigame/onlineLeaderboard.ts");
  expect(existsSync(path)).toBe(false);
});

test("no existe el endpoint API de leaderboard", () => {
  const path = join(import.meta.dir, "../src/app/api/minigame/leaderboard/route.ts");
  expect(existsSync(path)).toBe(false);
});

/** Recorre recursivamente un directorio y devuelve todos los archivos .ts/.tsx */
function walkDir(dir: string): string[] {
  const files: string[] = [];
  const entries = readdirSync(dir);
  for (const entry of entries) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      files.push(...walkDir(fullPath));
    } else if (entry.endsWith(".ts") || entry.endsWith(".tsx")) {
      files.push(fullPath);
    }
  }
  return files;
}

test("ningún archivo del proyecto importa onlineLeaderboard", () => {
  const srcDir = join(import.meta.dir, "../src");
  const files = walkDir(srcDir);
  const offenders: string[] = [];
  for (const f of files) {
    const content = readFileSync(f, "utf-8");
    if (content.includes("onlineLeaderboard") || content.includes("online-leaderboard")) {
      offenders.push(f);
    }
  }
  expect(offenders).toEqual([]);
});

test("el scoring usa localStorage (ranking local, no online)", () => {
  const scoringPath = join(import.meta.dir, "../src/lib/minigame/scoring.ts");
  const content = readFileSync(scoringPath, "utf-8");
  expect(content).toContain("localStorage");
});
