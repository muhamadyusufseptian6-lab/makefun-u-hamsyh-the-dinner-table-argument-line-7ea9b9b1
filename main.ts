import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Dinner Table Argument Line — one sentence, one unpopular food opinion.
// Written fresh for this bounty: a guest finally says out loud, mid-meal,
// what six Thanksgivings of silent chewing could not.
const line =
  "Your gravy is soup with ambition and the turkey died for nothing; 6 Thanksgivings I chewed in silence, and tonight I brought backup gravy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
