// One Line to Your Past Self Before That Trade — make.fun entry.
// The warning is specific, not generic: a named price, a named panic, and
// the tweet that will age badly. The joke lands because the trade is real:
// Bitcoin's December 2026 flush on AI-encryption fears, $52k down to $42k.
// Writes one original line to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Past me: do NOT buy the dip at $52,000 — the AI-encryption panic flushes Bitcoin to $42,000 by Friday, and your 'generational buying opportunity' tweet will haunt you.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, one warning to a past self before one trade.
// Revision: header wording reviewed once more before submission; entry text unchanged.
