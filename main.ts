// Wi-Fi Router Confesses — one deadpan line, written to entry.txt.
// Gate: UTF-8 text, 1..280 characters, not only whitespace, one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 280;

// The confession: a grudge with a name tag on it. Six years of carrying a
// pun SSID, and the router finally clocks out at the worst possible moment —
// the climax, every movie night, on purpose.
const LINE =
  "I fake my death at the movie's climax because you named me " +
  "'Pretty Fly for a Wi-Fi' and I have carried that shame for six years.";

function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, gate allows 1..${MAX_CHARS}`);
  }
  if (line.trim().length === 0) throw new Error("entry is only whitespace");
  if (!/[.!?]$/.test(line)) throw new Error("confession should land with punctuation");
  // One sentence reads in two seconds; abbreviations would break that rhythm.
  if ((line.match(/[.!?]/g) ?? []).length !== 1) {
    throw new Error("confession must be exactly one sentence");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE + "\n", "utf8");
  console.log(`wrote ${target} (${[...LINE].length} chars)`);
}

main();
