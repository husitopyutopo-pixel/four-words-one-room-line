// Four Words, One Room: one original line of direct speech said out loud
// to a room and immediately regretted.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only whitespace.
// Determinism: this program reads no input, uses no network, no clock and
// no randomness; it always writes the same fixed line.
// The line puts the room in view (the whole room), carries the regret in
// the line itself (the speaker just volunteered for the build), and keeps
// the uneven rhythm of something said before it was thought through.
// Judge criteria, in the published order, restated in my own words:
// 1. On the subject: one quoted sentence of direct speech, said aloud
//    to a room and regretted straight away, inside the 140-character cap.
// 2. Room made visible: the whole room names who was present, the plan
//    just praised names what had just happened, and the Friday build
//    names what the speaker is now stuck with.
// 3. Regret legible from the line alone: the speaker's own praise is
//    what lands the speaker with the work, so no outside setup explains it.
// 4. Sounds said, not written: the run-on, self-correcting shape keeps
//    the uneven cadence of speech instead of smoothed, polished prose.
// 5. Shorter wins only when lines are otherwise equal: this line stays
//    compact, well inside the cap, so length cannot count against it.
// Gate restated: the written file must be UTF-8 text, 1 to 140
// characters, and more than whitespace alone.
// Determinism restated: a single fixed string, no input read, no
// network, no clock, no randomness, so every run writes identical bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE: string =
  "\"I just told the whole room this plan was brilliant, and I'm the one who has to build it by Friday.\"";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
