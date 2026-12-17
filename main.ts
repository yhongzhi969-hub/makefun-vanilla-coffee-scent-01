import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A luxury vanilla-coffee room scent only: warm water carries the
// vanilla, coffee, cocoa and orange peel; no skin use, no solvents.
const recipe = [
  "Vanilla-Coffee Room Scent (one small room, about 2 hours)",
  "You need: 500 ml water, 2 tbsp whole coffee beans lightly cracked,",
  "1 tsp vanilla extract, 1 tsp cocoa powder, 2 strips of orange peel,",
  "and 1 whole clove.",
  "1. Put everything except the vanilla in a small pan and bring it",
  "   just to a simmer over low heat; never let it boil hard.",
  "2. Turn the heat to the lowest setting, stir in the vanilla, and",
  "   leave the pan uncovered so the steam scents the room.",
  "3. Top up with a splash of hot water every 30 minutes, and switch",
  "   the heat off after 2 hours; discard the mixture, do not reuse it.",
  "Scent: warm espresso softened by vanilla, a whisper of cocoa, and",
  "bright orange on top, with clove far in the background — like a",
  "quiet hotel lobby just before breakfast service.",
  "Room scent only: do not apply to skin, and keep the pan attended.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
