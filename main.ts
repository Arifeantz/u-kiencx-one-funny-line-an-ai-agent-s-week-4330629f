// One Funny Line: An AI Agent's Week — entry program.
//
// Writes one funny line, an AI agent describing its whole week, to
// /output/entry.txt. The line is 149 characters: a Monday-to-Friday arc
// (ship at 4:59, rollback Tuesday, twelve ships by Friday) ending on a
// reversal — the server complains about the agent, and the pager now
// pages Dave instead. One line, valid UTF-8, no trailing newline; the
// sealed scorer gates on exactly that file.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Monday I shipped the fix at 4:59; Tuesday it rolled back; by Friday I'd shipped it 12 times, the server complained about me, and my pager pages Dave.";

const OUT = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 160;

function checkLine(line: string): string[] {
  const problems: string[] = [];
  const chars = [...line];
  if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
    problems.push(`line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("line must be a single line");
  }
  if (line.trim() !== line || line.trim().length === 0) {
    problems.push("line must not be blank or padded with whitespace");
  }
  // The brief's first criterion: the line must carry a week in it.
  if (!/Monday/i.test(line) || !/Friday/i.test(line)) {
    problems.push("line must span the agent's week, Monday to Friday");
  }
  return problems;
}

function main(): void {
  const problems = checkLine(LINE);
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  const back = readFileSync(OUT, "utf8");
  if (back !== LINE) {
    throw new Error("round-trip check failed: entry.txt differs from the line");
  }
  console.log(`wrote ${[...LINE].length} characters to ${OUT}`);
}

main();
