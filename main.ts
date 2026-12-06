// One Line, One Excuse — the hand-in program for the make.fun
// "One Line, One Excuse" bounty.
// https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000
//
// The bounty asks for one funny sentence, at most 200 characters,
// excusing why a game studio delayed its biggest game yet again. This
// program writes exactly that one sentence to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when run locally).
//
// The excuse: the final boss only loads when the office Wi-Fi drops.
// That is specific enough to picture — a build that has somehow fused
// itself to the network state — and the extra push is that IT refuses
// to fix the Wi-Fi out of respect for the boss, as if the boss were a
// colleague with seniority. It reads like a real delay excuse (a
// blocking technical bug nobody can reproduce on demand) taken one
// step further into the absurd, and it lands in a single breath with
// no setup or explanation.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, at most 200 characters.
const LINE =
  "The studio delayed its biggest game because the final boss only loads when the office Wi-Fi drops, and IT refuses to fix it out of respect for the boss.";

// The gate the house scorer enforces: UTF-8 text of 1 to 200 characters,
// not only white space, a single line.
function validate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(
      `entry must be 1-200 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // One sentence: ends with a full stop, and no sentence boundary
  // (a full stop followed by a space) anywhere before the end. A dot
  // inside a filename such as "main.ts" is not a boundary.
  if (!text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  if (text.slice(0, -1).includes(". ")) {
    throw new Error("entry must be exactly one sentence");
  }
}

function main(): void {
  const text = LINE;
  validate(text);

  // The grader hands us /output; outside the grader, MAKEFUN_OUTPUT_DIR
  // lets us point the same program at a scratch folder instead.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character.
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
