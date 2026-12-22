import { mkdirSync, writeFileSync } from "node:fs";

// One original funny sentence spoken by a phone at 3% battery as it dies.
// The joke escalates from the practical (boarding pass) through the
// incriminating (4,000 screenshots) to the abstract (dignity), all sharing
// one fate unless the charger arrives — a plea with stakes, not just panic.
const line =
  "I'm at 3%: plug me in now, or your boarding pass, 4,000 screenshots, and dignity all die holding hands.";

const MAX_CHARS = 140;
const REQUIRED_PHRASES = ["3%", "plug me in", "boarding pass", "dignity"] as const;

function validateEntry(text: string): void {
  // Count code points, not UTF-16 units, so the limit matches the gate's
  // character count even if the line ever gains a non-BMP character.
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${chars}`);
  }
  if (text.trim() !== text || text.trim().length === 0) {
    throw new Error("entry must not be blank or padded with whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  for (const phrase of REQUIRED_PHRASES) {
    if (!text.includes(phrase)) throw new Error(`missing: ${phrase}`);
  }
}

function writeEntry(text: string): string {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", text, "utf8");
    return "/output/entry.txt";
  } catch {
    // Local run without a writable /output: fall back beside the script.
    mkdirSync("output", { recursive: true });
    writeFileSync("output/entry.txt", text, "utf8");
    return "output/entry.txt";
  }
}

validateEntry(line);
const writtenTo = writeEntry(line);
console.log(`${line} (${[...line].length} chars, wrote ${writtenTo})`);
