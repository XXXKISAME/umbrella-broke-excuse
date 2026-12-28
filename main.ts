// Entry (validated): write entry.txt to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "entry.txt"), "utf8").trim();
if (!text || text.length > 200) throw new Error("entry must be 1-200 characters");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outputDir, "entry.txt");
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, text + "\n");
console.log(text);
