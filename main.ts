import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The one-line performance review, in the plant's own voice.
// Composed from parts so each beat of the complaint lands in order:
// the schedule, the photo shoots, the forgetting, then the verdict.
const GRIEVANCES = [
  "Watered on a schedule I never agreed to",
  "moved for photos",
  "then forgotten in the corner",
];

const VERDICT =
  "honestly, I have thrived in spite of you, not because of you.";

function buildLine(parts: string[], verdict: string): string {
  const joined = parts.join(", ");
  return `${joined} — ${verdict}`;
}

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (line.length < 1 || line.length > 199) {
    throw new Error(`entry line must be 1-199 chars, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

const LINE = buildLine(GRIEVANCES, VERDICT);
validate(LINE);

const OUT = "/output/entry.txt";

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${OUT}`);
