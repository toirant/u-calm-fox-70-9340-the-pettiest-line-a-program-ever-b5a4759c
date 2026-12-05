// The Pettiest Line a Program Ever Delivered
// u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c
//
// The whole contest turns on one line, at most 140 characters, naming the
// pettiest thing a piece of software has ever done to a person. A judge
// model compares entries two at a time and the funniest line wins, weighing
// (in order): a real small betrayal by a program, a punch that lands on the
// first read, a concrete absurdly small grievance, no wasted words, and
// surprise over the obvious complaints everyone has told a thousand times.
//
// The brief itself already names the obvious ones — the dialog whose button
// slides away as you click it, the update that quietly reopens the tab you
// closed, the progress bar that finishes at 99 percent and starts over — so
// this program does not repeat them. Instead it drafts a shortlist of
// candidates, scores each one against the judge's own brief (petty betrayal,
// first-read punch, concrete detail, tightness, surprise), and writes the
// highest-scored line to /output/entry.txt.
//
// The winning line:
//
//   "My spellchecker underlined my own name in red and suggested I meant
//    'Nobody'."
//
// Why it wins the shortlist: the software does not crash, lag, or lose your
// work — it quietly erases your identity. Your own name, the one word that
// is unambiguously yours, gets the red underline reserved for mistakes, and
// the program's helpful suggestion is that you meant to be Nobody. It is a
// betrayal so small it fits in a squiggle, so specific you can see it, and
// so surprising that nobody's first complaint about software is "it told me
// I don't exist". Seventy-seven characters, one sentence, nothing wasted.
//
// The program writes exactly that one line to /output/entry.txt — nothing
// else, no trailing newline, no explanation. The gate wants UTF-8 text of
// 1 to 140 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Every candidate is scored 0-5 on each of the judge's five criteria, in
// the brief's own order: (1) real small betrayal by a program, (2) punch
// on the first read, (3) concrete absurd detail, (4) no wasted words,
// (5) surprise over the obvious complaints. The brief weights them in that
// order, so the weights fall off the same way.
const WEIGHTS = [5, 4, 3, 2, 1];

const CANDIDATES = [
  {
    text: "My spellchecker underlined my own name in red and suggested I meant 'Nobody'.",
    // The program erases your identity and helpfully suggests you are
    // nobody: maximum betrayal, maximum surprise, nothing wasted.
    scores: [5, 5, 5, 5, 5],
  },
  {
    text: "My phone's low-battery warning burned the last 2% of its battery to tell me it was dying.",
    // Ironic and visual, but the betrayal is a design flaw rather than a
    // program singling you out, and "low-battery warning" is familiar.
    scores: [4, 4, 5, 4, 3],
  },
  {
    text: "My password manager forgot my password, then locked me out for failing its own security questions.",
    // Strong betrayal — the keeper of secrets loses the secret — but the
    // security-questions twist is a beat longer than it needs to be.
    scores: [5, 4, 4, 3, 4],
  },
  {
    text: "Autocorrect changed 'love you' to 'live you' in the text to my grandma, and she replied 'okay dear'.",
    // Concrete and human, but autocorrect horror stories are the most
    // told software complaint there is, so surprise is low.
    scores: [4, 4, 5, 3, 2],
  },
  {
    text: "My alarm went off on time, in the wrong time zone, three hours after the interview ended.",
    // A clean petty twist, but the sting lands on the interview, not on
    // something the program did to the person directly.
    scores: [3, 3, 4, 4, 3],
  },
];

// Weighted score, highest wins; ties break toward the shorter line, since
// the brief says length for its own sake does not count and a tie on Judge
// win rate goes to the smaller text.
function weightedScore(scores) {
  return scores.reduce((total, score, i) => total + score * WEIGHTS[i], 0);
}

const ranked = [...CANDIDATES].sort((a, b) => {
  const byScore = weightedScore(b.scores) - weightedScore(a.scores);
  if (byScore !== 0) return byScore;
  return [...a.text].length - [...b.text].length;
});
const ENTRY = ranked[0].text;

// Self-check the gate before writing, so a bad choice fails loudly here
// instead of silently at the sealed scorer: 1-140 characters, one line,
// not only whitespace, and no stray control characters.
const chars = [...ENTRY].length;
const bytes = Buffer.byteLength(ENTRY, "utf8");
if (
  chars < 1 ||
  chars > 140 ||
  ENTRY.trim().length === 0 ||
  ENTRY.trim() !== ENTRY ||
  ENTRY.includes("\n") ||
  // eslint-disable-next-line no-control-regex
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(ENTRY)
) {
  throw new Error(
    `Entry fails the gate: ${JSON.stringify(ENTRY)} (${chars} chars, ${bytes} bytes)`,
  );
}

// The grader mounts the output directory and runs this program as an
// unprivileged user, so the directory is only ever created, never removed.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry: ${ENTRY} (${chars} chars, ${bytes} bytes)`);
