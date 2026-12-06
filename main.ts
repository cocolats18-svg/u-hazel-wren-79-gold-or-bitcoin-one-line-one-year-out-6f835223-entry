// Gold or Bitcoin: One Line, One Year Out
//
// The entry is a single prediction line, written to entry.txt inside the
// directory make.fun hands us through MAKEFUN_OUTPUT_DIR. The program does
// nothing clever: it resolves the destination, guarantees the folder exists,
// and persists the line exactly as authored. All the reasoning lives in the
// line itself — the code just delivers it intact.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The prediction, verbatim. Bitcoin's sub-1% annual issuance undercuts
// gold's expanding mine supply, falling real yields favour scarce assets,
// and the line is honest about the volatility that comes with the position.
// Kept as one constant so the delivered text can never drift from the
// authored wording — any typo fix happens here, nowhere else.
const PREDICTION =
  "Bitcoin: issuance under 1% a year beats gold's mine supply, and falling real yields lift scarce assets — if you can stomach the swings.";

// Resolve the destination folder. make.fun supplies MAKEFUN_OUTPUT_DIR;
// when it is missing or blank we fall back to /output, the conventional
// default, and normalise whatever we get to an absolute path.
function resolveOutputFolder(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  const raw = fromEnv && fromEnv.trim().length > 0 ? fromEnv.trim() : "/output";
  return resolve(raw);
}

function ensureFolder(path: string): void {
  // mkdirSync with recursive already tolerates an existing folder, but the
  // explicit check keeps the intent readable: create it only when absent.
  if (!existsSync(path)) {
    mkdirSync(path, { recursive: true });
  }
}

// Write the line exactly as authored — no trailing newline, no trimming —
// so the file the judge reads is byte-for-byte the prediction above.
function persistLine(folder: string, line: string): void {
  const target = join(folder, "entry.txt");
  writeFileSync(target, line, { encoding: "utf8" });
}

function main(): void {
  const folder = resolveOutputFolder();
  ensureFolder(folder);
  persistLine(folder, PREDICTION);
}

main();
