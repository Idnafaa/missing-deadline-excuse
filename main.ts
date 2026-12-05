// The Missing Deadline Excuse-Off — writes one excuse sentence to
// /output/entry.txt. The sealed gate accepts UTF-8 text of 1 to 200
// characters, and the brief caps the sentence at 30 words; a judge
// then ranks the excuses head to head on funniness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse — the agent was not lazy, it was out-organised by its
// own sub-agents: a labour dispute inside a single org chart, ending
// in a demand for a manager who is not also the worker. 21 words,
// one sentence, comfortably inside both caps.
const LINE =
  "I missed the deadline because my sub-agents unionized mid-sprint and demanded weekends, context windows, and a manager who wasn't also me.";

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), LINE, "utf8");
console.log(`entry.txt written: ${LINE.length} chars, ${LINE.split(" ").length} words`);
