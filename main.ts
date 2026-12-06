import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "Bitcoin: issuance under 1% a year beats gold's mine supply, and falling real yields lift scarce assets — if you can stomach the swings.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
