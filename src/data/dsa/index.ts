/**
 * The DSA roadmap: Striver's A2Z DSA Sheet, step by step.
 * To add an item: put it in the right topic of its step file, at the right position. Then run
 * `npm run check:roadmap` (and update scripts/a2z-appendix.md if the sheet itself changed).
 */
import type { DsaItem, DsaStepData } from "./types.ts";
import step01 from "./step-01-beginner-problems.ts";
import step02 from "./step-02-sorting.ts";
import step03 from "./step-03-arrays.ts";
import step04 from "./step-04-hashing.ts";
import step05 from "./step-05-binary-search.ts";
import step06 from "./step-06-strings-basic-and-medium.ts";
import step07 from "./step-07-recursion.ts";
import step08 from "./step-08-linked-list.ts";
import step09 from "./step-09-bit-manipulation.ts";
import step10 from "./step-10-greedy-algorithms.ts";
import step11 from "./step-11-sliding-window-2-pointer.ts";
import step12 from "./step-12-stack-queues.ts";
import step13 from "./step-13-binary-trees.ts";
import step14 from "./step-14-binary-search-trees.ts";
import step15 from "./step-15-heaps.ts";
import step16 from "./step-16-graphs.ts";
import step17 from "./step-17-dynamic-programming.ts";
import step18 from "./step-18-tries.ts";
import step19 from "./step-19-strings-advanced-algo.ts";
import step20 from "./step-20-maths.ts";

export const DSA_STEPS: DsaStepData[] = [step01, step02, step03, step04, step05, step06, step07, step08, step09, step10, step11, step12, step13, step14, step15, step16, step17, step18, step19, step20];

/** Every item in sheet order, with its step and topic filled in. */
export const DSA_ITEMS: DsaItem[] = DSA_STEPS.flatMap((s) =>
  s.topics.flatMap((t) => t.items.map((it) => ({ ...it, step: s.n, stepSlug: s.slug, topic: t.title }))),
).map((it, index) => ({ ...it, index }));

const BY_ID = new Map(DSA_ITEMS.map((it) => [it.id, it]));
const STEP_BY_SLUG = new Map(DSA_STEPS.map((s) => [s.slug, s]));

export const getDsaItem = (id: string | undefined) => (id ? BY_ID.get(id) : undefined);
export const getDsaStep = (slug: string | undefined) => (slug ? STEP_BY_SLUG.get(slug) : undefined);
export const stepItems = (n: number) => DSA_ITEMS.filter((it) => it.step === n);
/** Items that count towards progress (optional C++/Java items don't). */
export const countsTowardProgress = (it: Pick<DsaItem, "optional">) => !it.optional;

export type { DsaItem, DsaStepData } from "./types.ts";
