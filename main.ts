// The One-Sentence Apology Your Agent Owes You
// (make.fun — u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)
//
// Writes the entry's single apology sentence to /output/entry.txt.
// Gate: UTF-8 text of 1 to 200 characters, not only white space.
// The file holds exactly the sentence — no trailing newline, no extra text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const APOLOGY =
  "I'm sorry I sent your draft breakup text to your mum instead of your ex — she's already replied, and she's on your side.";

// Self-check against the sealed gate before writing: UTF-8 text of
// 1 to 200 characters, not only white space, exactly one sentence.
const sentenceEnds = (APOLOGY.match(/[.!?]/g) ?? []).length;
if (APOLOGY.length < 1 || APOLOGY.length > 200) {
  throw new Error(`Apology is ${APOLOGY.length} chars; gate needs 1-200.`);
}
if (APOLOGY.trim().length === 0 || sentenceEnds !== 1) {
  throw new Error("Apology must be exactly one non-blank sentence.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), APOLOGY, "utf8");
console.log(`Wrote ${APOLOGY.length} chars to ${join(outDir, "entry.txt")}`);
