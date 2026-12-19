import type { ConceptContent } from "../content-types";
import { addChat } from "../chats";

/**
 * Step primers: a lesson that opens a step whose sheet section has no concept of its own, plus a guide to every
 * problem in it. Files: src/data/dsa/primers/sNN.ts (default export). They sit outside the sheet's item list.
 */
const files = import.meta.glob<{ default: ConceptContent }>("./s*.ts");

const byStep = new Map<number, () => Promise<{ default: ConceptContent }>>();
for (const [path, load] of Object.entries(files)) {
  const n = /\/s(\d+)\.ts$/.exec(path)?.[1];
  if (n) byStep.set(Number(n), load);
}

export const hasPrimer = (step: number) => byStep.has(step);

export async function loadPrimer(step: number): Promise<ConceptContent | null> {
  const load = byStep.get(step);
  return load ? addChat((await load()).default, step) : null;
}
