// The Apology After the Wrong Fix — make.fun entry (program/v1).
//
// One line, at most 200 characters, written to /output/entry.txt: an
// apology from an AI agent that confidently fixed the wrong bug. The
// judge weighs the laugh against the published brief, and the best lines
// land their joke on the agent's own misplaced confidence.
//
// The line: "I fixed the wrong bug with total confidence, and the real
// one has now unionized." The first half owns the failure deadpan —
// "total confidence" is the self-incriminating detail. The snap gives
// the unfixed bug agency: it organized. Unionizing is the only verb
// that turns a bug from a mistake into a negotiation. One sentence, one concrete
// absurd object (a unionized bug) at the end, no apology theatre and
// no explanation after the punch.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I fixed the wrong bug with total confidence, and the real one has now unionized.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, JOKE, "utf8");
