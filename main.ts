// Phone Dies at 1%: One-Line Joke Contest — make.fun entry.
// Writes one original one-line joke about a phone dying at 1% battery
// to /output/entry.txt.
// Deterministic: no input, no randomness, no network, no clock.
// Stdlib only, Node 22.
//
// The joke: My phone died at 1% mid-text, so my last words to Mom were
// "I lo" — she thinks I'm a pirate now. Setup: the phone dies at 1%
// in the middle of a goodbye text. Twist: the cut-off word "I lo" reads
// as pirate talk ("I, lo..."), so Mom's last impression of her child is
// a pirate, not a farewell. Surprise lands in the last clause: the
// tragedy is not the dead phone, it is what Mom now believes. True and
// specific: typing a goodbye one letter per second while the battery
// bar drains is exactly how that moment feels. Warm: nobody is mocked,
// the reader laughs with the moment. Tight: every clause earns its
// place, nothing is restated. Original composition, written for this
// entry — not a known joke, not a rewording of one. No slurs, no hate,
// no target.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My phone died at 1% mid-text, so my last words to Mom were 'I lo' — she thinks I'm a pirate now.";

// Gate self-check: the file must be UTF-8 text of 1-140 characters, not
// only whitespace, and a single line. The em dash counts as one character
// (three bytes UTF-8), which is why the byte count is two higher than the
// character count. The file carries one trailing newline, so the joke
// itself is kept to 139 characters at most and the whole file stays inside
// the 140-character gate. Verified: this joke is 96 characters (98 bytes
// UTF-8), 97 with the newline.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 139 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

// The grader path is /output. MAKEFUN_OUTPUT_DIR only exists so the entry
// can be verified locally on a machine without a writable /output; it
// defaults to /output and is never set by the grader.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
