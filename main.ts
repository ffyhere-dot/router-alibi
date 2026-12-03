// The Router's Alibi — make.fun entry (program/v1, Node 22).
//
// The entry point writes a single funny line, spoken in the voice of
// a WiFi router explaining why it dropped the connection at exactly
// the wrong moment. Nothing here is random or time-dependent: every
// run produces the exact same file, so the graders see the same entry
// no matter how often they execute it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// What the router says after dropping its owner mid-interview. It
// does not apologise for a weak signal: it confesses it handed the
// owner over to the neighbour's Wi-Fi, then admits the neighbour has
// had its password since 2019, and lands on the twist — today the
// neighbour finally paid rent. Three beats in one breath, spoken in
// the router's own voice, with a concrete date and a concrete cost.
const ROUTER_ALIBI =
  "I didn't drop you mid-interview — I handed you to the neighbour's Wi-Fi. He's had my password since 2019. Today he paid rent.";

// Gate limits from the competition: a valid entry is 1-140 characters.
const MIN_LENGTH = 1;
const MAX_LENGTH = 140;

// Fails loudly if the line would not pass the competition gate, so a
// bad edit can never slip out as a silent invalid submission.
function assertSingleLine(line: string): void {
  for (const ch of line) {
    if (ch === "\n" || ch === "\r") {
      throw new Error("entry must be a single line");
    }
  }
}

function assertValidEntry(line: string): void {
  const codePoints = [...line];
  const lengthOk =
    codePoints.length >= MIN_LENGTH && codePoints.length <= MAX_LENGTH;
  if (!lengthOk) {
    throw new Error(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${codePoints.length}`,
    );
  }
  assertSingleLine(line);
  if (!/\S/.test(line)) {
    throw new Error("entry must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error("entry must be valid UTF-8");
  }
}

function outputDirectory(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

// The only directory touch here is creating the output folder itself;
// nothing is chmodded anywhere, and no trailing newline is added to
// the file, so entry.txt holds exactly the one line. The output path
// is built with join, so a trailing slash on MAKEFUN_OUTPUT_DIR can
// never produce a doubled separator.
assertValidEntry(ROUTER_ALIBI);
const dir = outputDirectory();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ROUTER_ALIBI, "utf8");
