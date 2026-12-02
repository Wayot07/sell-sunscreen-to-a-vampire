// Sell Sunscreen to a Vampire — make.fun entry (v2 final).
//
// Writes one line to /output/entry.txt (or $OUTPUT_PATH) that sells
// sunscreen to a vampire. The program self-checks the competition gate
// before writing anything: UTF-8 text, 1-199 characters, a single line,
// not only whitespace, ASCII-only, no trailing newline.
//
// Runs on Node 22.18+ as plain TypeScript (type stripping); no deps.
import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "SPF 100 turns 'I vant your blood' into 'I vant to watch my kid's soccer game at noon without catching fire.'";

const MAX_CHARS = 199;

function checkGate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `gate failed: char count ${line.length} outside 1-${MAX_CHARS}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("gate failed: line is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate failed: line must be a single line");
  }
  if (line !== line.replace(/[\r\n]+$/, "")) {
    throw new Error("gate failed: trailing newline");
  }
  if (/[^\x00-\x7F]/.test(line)) {
    throw new Error("gate failed: line must be ASCII-only");
  }
  const words = line.trim().split(/\s+/);
  if (words.length < 2) {
    throw new Error("gate failed: line needs more than one word");
  }
}

function main(): void {
  checkGate(LINE);
  const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, LINE, "utf8");
  const bytes = fs.statSync(outPath).size;
  const words = LINE.trim().split(/\s+/).length;
  console.log(`wrote ${outPath}: ${LINE.length} chars, ${words} words, ${bytes} bytes`);
}

main();
