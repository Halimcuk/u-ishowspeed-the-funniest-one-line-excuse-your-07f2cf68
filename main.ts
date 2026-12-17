// The umbrella gets the last word here.
//
// The comedy is built as a small courtroom defence. Derek thinks his
// umbrella vanished in the rain, so the umbrella answers like an offended
// witness: it names him, gives the exact minute, and replays the scene at
// the bakery door. Every concrete prop does a job. The umbrella is left
// dripping and propped up like luggage, Derek even warns the cashier that
// it is "dramatic", and then he walks off protecting a croissant under his
// hood — pastry kept dry, umbrella abandoned wet. That contrast is the
// insult the umbrella has been saving up.
//
// The closing twist flips who behaved badly. The umbrella was never
// stolen and never ran away; it chose to stay with the cashier for one
// tiny reason Derek never offered: she said thank you. Gratitude, not
// weather, is what it left him for, which makes the final clause land as
// both the excuse and the punchline.

import { accessSync, constants, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The single line the judges read, in the umbrella's own voice.
const excuse =
  "I didn't vanish, Derek: at 5:47 you propped me, dripping, against the bakery door, told the cashier 'watch him, he's dramatic,' then left with a croissant under your hood; I stayed because she said thank you.";

// Gate from the brief: one English line, between 1 and 280 characters.
function checkGate(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`gate failed: length ${line.length} is outside 1-280`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("gate failed: entry must be a single line");
  }
  if (line.trim() !== line || line.trim().length === 0) {
    throw new Error("gate failed: entry must not be blank or padded");
  }
  // The brief wants the umbrella itself speaking, so insist on a
  // first-person voice rather than a narrator describing it.
  if (!/\bI\b/.test(line) || !/\bme\b/.test(line)) {
    throw new Error("gate failed: entry must speak in the umbrella's voice");
  }
}

// Pick a safe place for entry.txt. An explicit MAKEFUN_OUTPUT_DIR wins.
// Otherwise use the shared /output only when it already exists and is
// writable (never create it), and fall back to an output folder beside
// this program so a local run still works from any working directory.
function pickOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  if (fromEnv) return resolve(fromEnv);

  if (existsSync("/output")) {
    try {
      accessSync("/output", constants.W_OK);
      return "/output";
    } catch {
      // Not writable: fall through to the local folder.
    }
  }

  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "output");
}

checkGate(excuse);

const outDir = pickOutputDir();
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, excuse + "\n", "utf8");

console.log(`wrote ${outFile} (${excuse.length} chars)`);
console.log(excuse);
