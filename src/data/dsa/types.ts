/**
 * The DSA track follows Striver's A2Z DSA Sheet (takeuforward.org) exactly.
 * Links, difficulty and tier come from github.com/geckguy/striver-a2z-sheet (MIT).
 *
 * Order is array order: to insert an item later, put it at the right place in its topic's list.
 * Ids are stable slugs (progress is keyed by them), never positions, so inserting never breaks progress.
 */

export type DsaItemKind = "concept" | "problem";
export type DsaDifficulty = "Easy" | "Medium" | "Hard";
export type DsaTier = "Basic" | "Core" | "Pro";
export type ContentStatus = "ready" | "coming-soon";

export interface DsaLinks {
  leetcode?: string;
  gfg?: string;
  tuf?: string;
}

/** How an item appears in a step file (step and topic come from where it sits). */
export interface DsaItemData {
  /** Stable slug, unique across the whole roadmap, e.g. "s03-two-sum". */
  id: string;
  /** Exact title from the sheet (checked by `npm run check:roadmap`). */
  title: string;
  kind: DsaItemKind;
  difficulty: DsaDifficulty | null;
  tier: DsaTier | null;
  links: DsaLinks;
  status: ContentStatus;
  /** C++/Java-only items: kept for the sheet's order, shown greyed out, pointing to the Python equivalent. */
  optional?: { note: string; seeAlso: { label: string; to: string } };
  /** Items whose content lives elsewhere in PyPath (e.g. "Learn Python" → the Python track). */
  redirect?: { label: string; to: string };
}

export interface DsaTopicData {
  title: string;
  items: DsaItemData[];
}

export interface DsaStepData {
  /** Step number on the sheet (1–20). */
  n: number;
  /** URL slug, e.g. "binary-search". */
  slug: string;
  /** Exact step title from the sheet. */
  title: string;
  /** One short line, our own words, shown on the station and step page. */
  blurb: string;
  topics: DsaTopicData[];
  /** Shown when the step has no items yet (e.g. Step 6). */
  emptyNote?: string;
}

/** A fully resolved item, as the app uses it. */
export interface DsaItem extends DsaItemData {
  step: number;
  stepSlug: string;
  topic: string;
  /** Position across the whole roadmap (0-based), for "next / previous". */
  index: number;
}
