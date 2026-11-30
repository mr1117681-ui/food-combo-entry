import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Defend Your Weirdest Food Combo in One Line.
// One tight sentence: chili crisp on vanilla ice cream, defended on
// temperature, heat, and crunch — cold cream tames the heat, the
// crunch crackles, and every spoonful tastes like fireworks.
const ENTRY =
  "At midnight, chili crisp on vanilla ice cream sounds like a dare until the cold cream tames the heat, the crunch crackles, and every spoonful tastes like fireworks.";

// The line is a single sentence of 164 characters, inside the
// gate's 1 to 199 character range, with no trailing newline added.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
