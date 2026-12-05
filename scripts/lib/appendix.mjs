// Parses scripts/a2z-appendix.md (the exact A2Z roadmap) into steps → topics → items.
import { readFileSync } from "node:fs";

export const APPENDIX_PATH = new URL("../a2z-appendix.md", import.meta.url);

export function parseAppendix(text = readFileSync(APPENDIX_PATH, "utf8")) {
  const steps = [];
  let step = null;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    const head = /^### Step (\d+): (.+)$/.exec(line);
    if (head) {
      step = { n: Number(head[1]), title: head[2].trim(), topics: [], notes: [] };
      steps.push(step);
      continue;
    }
    if (!step || !line.startsWith("- ")) continue;
    const body = line.slice(2);
    const colon = body.indexOf(": ");
    if (colon < 0) {
      step.notes.push(body); // e.g. Step 6: "Leave this step … empty"
      continue;
    }
    const topic = body.slice(0, colon).trim();
    const rest = body.slice(colon + 2).trim();
    let titles;
    const patterns = /^Pattern 1, Pattern 2, … through Pattern (\d+)/.exec(rest);
    if (patterns) titles = Array.from({ length: Number(patterns[1]) }, (_, i) => `Pattern ${i + 1}`);
    else titles = rest.split(";").map((s) => s.trim()).filter(Boolean);
    step.topics.push({
      title: topic,
      items: titles.map((t) => {
        const concept = t.startsWith("[Concept]");
        return { title: concept ? t.slice("[Concept]".length).trim() : t, kind: concept ? "concept" : "problem" };
      }),
    });
  }
  return steps;
}
