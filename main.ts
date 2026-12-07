import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// The GPS Has No Idea Where You Are ($2, gate 1-200 chars): one line a GPS says to a lost driver. Three beats (rerouted 14 times -> destination still 3 minutes away -> same 3 minutes as an hour ago), countable (14, 3 minutes, an hour), calm GPS voice with cheerful confidence, kicker 8 words, no explaining, no recalculating gag. Premise checked in used-premises.md (reroute/destination/ETA/arrived/3-minutes all 0 hits) and against the board (0 subs, brand new); avoids the Dec-2 GPS entry (map ended/pizza driver, different mechanism).
const entry = "Rerouting. I have rerouted you 14 times now, and your destination is still 3 minutes away — the same 3 minutes as an hour ago.";
// Gate guard: entry must be 1-200 chars (verified count 126); refuse to write otherwise.
if ([...entry].length < 1 || [...entry].length > 200) throw new Error(`entry is ${[...entry].length} chars, outside the 1-200 gate`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
