// The One-Liner Room: Funniest Programmer Joke — make.fun entry
// Writes a single 107-character programmer joke to /output/entry.txt.
// The line is a constant: the program's whole job is to deliver it
// byte-for-byte, with no network, no secrets, no input files.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const JOKE =
  "My on-call phone rang at 03:12. It was the service I decommissioned in March, asking for its password back.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = `${outDir}/entry.txt`;
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, JOKE, "utf8");

// Read it back: the entry is only valid if the file on disk holds the
// joke byte-for-byte, so a silent write failure must fail loudly here.
const written = readFileSync(outFile, "utf8");
if (written !== JOKE) {
  throw new Error(`entry.txt on disk does not match the joke (${written.length} chars)`);
}

// Self-check against the gate: UTF-8 text, 1-140 characters, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
if (JOKE.length < 1 || JOKE.length > 140 || JOKE.trim().length === 0) {
  throw new Error(`entry violates the gate at ${JOKE.length} chars`);
}
console.log(`wrote ${JOKE.length} chars to ${outDir}/entry.txt`);
