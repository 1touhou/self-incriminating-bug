// A one-line bug report where the reporter is plainly the culprit.
// The program below guards the wording, drops it into entry.txt,
// and then re-reads the file to prove nothing was mangled on the way.

import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY_TEXT =
  "BUG: Screen goes black every time I close the laptop to see if it's really closed";

const SHORTEST = 1;
const LONGEST = 200;
const FIRST_PRINTABLE = 32; // space
const LAST_PRINTABLE = 126; // tilde

type Complaint = string;

/** Gather every reason the candidate text would be rejected. */
function complaintsAbout(text: string): Complaint[] {
  const found: Complaint[] = [];

  if (text.length < SHORTEST) {
    found.push("the entry is empty");
  }
  if (text.length > LONGEST) {
    found.push(`the entry runs to ${text.length} characters, past the ${LONGEST} cap`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    found.push("the entry spills onto more than one line");
  }

  const offenders = [...text].filter((glyph) => {
    const code = glyph.charCodeAt(0);
    return code < FIRST_PRINTABLE || code > LAST_PRINTABLE;
  });
  if (offenders.length > 0) {
    const shown = offenders.map((glyph) => JSON.stringify(glyph)).join(", ");
    found.push(`characters outside printable ASCII crept in: ${shown}`);
  }

  // Sloppy spacing would survive the checks above yet look broken in a
  // tracker subject field, so call it out separately with a precise hint.
  if (text.startsWith(" ") || text.endsWith(" ")) {
    found.push("the entry is padded with a leading or trailing space; trim it");
  }
  const doubled = text.indexOf("  ");
  if (doubled !== -1) {
    found.push(`two spaces sit side by side at position ${doubled + 1}; use one`);
  }
  if (!/[A-Za-z]/.test(text)) {
    found.push("the entry contains no letters at all, so it says nothing");
  }
  // Printable ASCII is one byte per character; if that ever stopped
  // holding, the length the gate measures could drift from ours.
  if (Buffer.byteLength(text, "utf8") !== text.length) {
    found.push("byte length and character length disagree; expected plain ASCII");
  }

  return found;
}

function refuseIfUnusable(text: string): void {
  const problems = complaintsAbout(text);
  if (problems.length > 0) {
    throw new Error(`refusing to emit the entry:\n- ${problems.join("\n- ")}`);
  }
}

/** Where entry.txt belongs: $OUTPUT_DIR when set, otherwise /output. */
function targetFile(): string {
  const folder = process.env.OUTPUT_DIR?.trim() || "/output";
  return path.join(folder, "entry.txt");
}

function emit(text: string): string {
  refuseIfUnusable(text);

  const destination = targetFile();
  fs.mkdirSync(path.dirname(destination), { recursive: true });

  const payload = Buffer.from(`${text}\n`, "utf8");
  fs.writeFileSync(destination, payload);

  const echoedBack = fs.readFileSync(destination);
  if (!echoedBack.equals(payload)) {
    throw new Error(
      `verification mismatch at ${destination}: wrote ${payload.length} bytes, read back ${echoedBack.length}`,
    );
  }
  // Belt and braces: the file must be exactly one line plus its newline,
  // never a missing terminator or a stray blank line underneath.
  const decoded = echoedBack.toString("utf8");
  if (decoded !== `${text}\n` || decoded.split("\n").length !== 2) {
    throw new Error(
      `verification mismatch at ${destination}: expected one line ending in a single newline`,
    );
  }
  return destination;
}

function main(): void {
  try {
    const writtenTo = emit(ENTRY_TEXT);
    console.log(`${writtenTo} now holds the ${ENTRY_TEXT.length}-character entry:`);
    console.log(ENTRY_TEXT);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`self-incriminating-bug: ${message}`);
    process.exitCode = 1;
  }
}

main();
