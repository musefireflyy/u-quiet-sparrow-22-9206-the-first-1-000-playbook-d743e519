// The First $1,000 Playbook — make.fun bounty u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519
// Writes the entry line to /output/entry.txt as UTF-8 text.
// No dependencies, no network, no secrets.
// The plan names the work, the payer, the price and the landing — four $250 jobs, not one lucky break.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Day 1: pick one boring job small shops hate — rewriting product descriptions. Day 2: use your AI agent to rebuild 20 listings for three local stores at $150 each, paid half up front by bank transfer. Days 3–5: deliver, revise once, collect the rest. Day 6: ask each happy shop for one referral and repeat the same package. Day 7: invoice a fourth client. Cost to start: $0 beyond the laptop you own; the agent drafts, you bring the taste, the calls and the follow-up. $1,000 lands as four $250 jobs, not one lucky break.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
