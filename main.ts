// The Midnight Toast Recipe Contest — R1
// Writes one toast recipe to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Deterministic: fixed text, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Midnight Chilli-Honey Peanut Toast. Toast 1 thick slice of brioche until golden. " +
  "Spread 1 tbsp crunchy peanut butter edge to edge, drizzle 1 tsp honey over it, " +
  "then scatter a pinch of chilli flakes and a pinch of flaky sea salt on top. " +
  "The heat blooms in the warm honey, the salt makes the peanut butter taste twice " +
  "as nutty, the toast stays crisp underneath. Two minutes, no pan, no washing up " +
  "\u2014 just sweet heat at midnight.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (RECIPE.length < 1 || RECIPE.length > 600) {
  throw new Error(`recipe must be 1-600 characters, got ${RECIPE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
