// One-Star Review of Planet Earth — variant B: gravity is far too strong.
// A guest on this planet complains that everything keeps falling.
import { join } from "node:path";
import { readFileSync, writeFileSync } from "node:fs";

const LIMIT = 159;
const entry =
  "One star. Gravity here is far too strong — everything I own keeps falling off tables, including my patience. Zero stars if I could.";

function checkLine(text: string, limit: number): void {
  // Empty entries are not reviews at all.
  if (!text) throw new Error("empty entry");
  // A review must fit on one line, so any line break is a failure.
  if (/\r|\n/.test(text)) throw new Error("entry contains a newline");
  // And it must stay inside the bounty character budget. Note the em dash
  // in the text counts as one character, same as any letter.
  if (text.length > limit) throw new Error(`too long: ${text.length} > ${limit}`);
}

checkLine(entry, LIMIT);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const file = join(dir, "entry.txt");
writeFileSync(file, entry, "utf8");

const back = readFileSync(file, "utf8");
if (back !== entry) throw new Error("verification failed: file content differs");
console.log(`entry.txt written (${back.length} chars, limit ${LIMIT})`);
