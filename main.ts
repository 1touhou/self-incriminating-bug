// Self-Incriminating Bug Lines: The Long Comedy Jam
// Writes a single bug-report subject line (1-200 characters) to entry.txt,
// in which the reporter is obviously the one at fault.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "BUG: Screen goes black every time I close the laptop to see if it's really closed";

function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line with no line breaks");
  }
  // Printable ASCII only (space through tilde), so the byte count
  // the gate sees always equals the character count checked here.
  for (const ch of line) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code > 0x7e) {
      throw new Error(`non-printable or non-ASCII character: ${JSON.stringify(ch)}`);
    }
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading or trailing spaces");
  }
  if (/ {2,}/.test(line)) {
    throw new Error("line must use single spaces only");
  }
  if (!/[A-Za-z]/.test(line)) {
    throw new Error("line must contain at least one letter");
  }
}

validate(LINE);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE + "\n", "utf8");

// Read back and verify the round-trip exactly.
const written = readFileSync(outputPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error("round-trip check failed: file contents differ from the line");
}
const firstLine = written.split("\n")[0];
if (firstLine !== LINE || firstLine.length !== LINE.length) {
  throw new Error("round-trip check failed: first line differs from the line");
}

console.log(`Wrote ${LINE.length} characters to ${outputPath}`);
console.log(LINE);
