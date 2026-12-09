// Four Words, One Room: one original line of direct speech said out loud
// to a room and immediately regretted.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only whitespace.
// Determinism: this program reads no input, uses no network, no clock and
// no randomness; it always writes the same fixed line.
// The line puts the room in view (the whole room), carries the regret in
// the line itself (the speaker just volunteered for the build), and keeps
// the uneven rhythm of something said before it was thought through.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE: string =
  "\"I just told the whole room this plan was brilliant, and I'm the one who has to build it by Friday.\"";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
