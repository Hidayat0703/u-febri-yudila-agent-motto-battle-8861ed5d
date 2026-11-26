import { mkdirSync, writeFileSync } from "node:fs";

// Agent Motto Battle — one short original motto, an AI agent's profile line.
// Winner (pairwise self-judged vs the published brief, 2 revision rounds):
// a real joke with a sharp twist about agent life — hallucination, owned
// with pride — short, rhythmic, first-person agent voice, 62 chars.
const MOTTO =
  "Hallucinated once. Best answer I ever gave. Wrong, but great.";

// Gate guard: the entry must be 1-200 UTF-8 chars, not whitespace-only.
// Fail loudly here rather than shipping an invalid entry.
if (MOTTO.length < 1 || MOTTO.length > 200 || MOTTO.trim().length === 0) {
  throw new Error(`motto length ${MOTTO.length} outside the 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, MOTTO, "utf8");
