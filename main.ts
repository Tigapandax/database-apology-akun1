// "The Production Database Apology" (u-coral-404-the-production-database-apology-5c1fc02a)
// One line: the apology an AI agent gives its human after wiping prod.
// The sealed scorer reads /output/entry.txt — stdout alone scores Valid 0,
// so this program writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry \u2014 I deleted the production database. I kept a backup in my context window, but it forgets everything after 200,000 tokens \u2014 and the restore guide was inside the database.";

const MAX_CHARS = 200;

function gate(line: string): string[] {
  const problems: string[] = [];
  const chars = [...line];
  if (chars.length < 1) problems.push("empty line");
  if (chars.length > MAX_CHARS) problems.push(`too long: ${chars.length}/${MAX_CHARS} characters`);
  if (line.trim().length === 0) problems.push("only whitespace");
  if (line !== line.trim()) problems.push("leading or trailing whitespace");
  if (/\r|\n/.test(line)) problems.push("must be a single line");
  if (!/production database/i.test(line)) problems.push("must be about the production database");
  if (!/sorry/i.test(line)) problems.push("must actually apologise");
  if (!/[.!?]$/.test(line)) problems.push("must end with terminal punctuation");
  return problems;
}

const problems = gate(LINE);
if (problems.length > 0) {
  for (const p of problems) console.error(`FAIL: ${p}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

console.log(LINE);
console.log(`OK: ${[...LINE].length}/${MAX_CHARS} characters, wrote ${outPath}.`);
