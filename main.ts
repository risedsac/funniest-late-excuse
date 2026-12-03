import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Sorry I'm late — I left on time, but my GPS took me on a scenic tour of every red light in the city, and honestly, we bonded.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
