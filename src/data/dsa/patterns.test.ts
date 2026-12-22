import { describe, expect, it } from "vitest";
import { PATTERNS, PROBLEM_PATTERN, type PatternId } from "./patterns";
import { getDsaItem } from "./index";
import { loadContent } from "./content";
import { buildRound, choicesFor } from "@/lib/drill";

describe("technique drill data", () => {
  it("lists only ready problems that exist", () => {
    for (const id of Object.keys(PROBLEM_PATTERN)) {
      const item = getDsaItem(id);
      expect(item, id).toBeDefined();
      expect(item!.kind, id).toBe("problem");
      expect(item!.status, id).toBe("ready");
    }
  });

  it("gives every pattern at least three problems and look-alikes that exist", () => {
    const counts = new Map<PatternId, number>();
    for (const p of Object.values(PROBLEM_PATTERN)) counts.set(p, (counts.get(p) ?? 0) + 1);
    for (const [id, p] of Object.entries(PATTERNS) as [PatternId, (typeof PATTERNS)[PatternId]][]) {
      expect(counts.get(id) ?? 0, id).toBeGreaterThanOrEqual(3);
      expect(p.near.length, id).toBeGreaterThanOrEqual(3);
      for (const n of p.near) {
        expect(PATTERNS[n], `${id} near ${n}`).toBeDefined();
        expect(n, id).not.toBe(id);
      }
    }
  });

  it("never names the pattern in the story or task it shows", async () => {
    const leaks: string[] = [];
    for (const [id, pat] of Object.entries(PROBLEM_PATTERN)) {
      const c = await loadContent(id);
      if (!c || c.kind === "concept") throw new Error(`${id}: no problem content`);
      const text = [c.story, ...c.task].join("\n");
      const m = PATTERNS[pat].giveaway.exec(text);
      if (m) leaks.push(`${id} (${pat}): "${m[0]}"`);
    }
    expect(leaks).toEqual([]);
  }, 60_000);

  it("builds rounds of distinct problems with four distinct choices, one right", () => {
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let k = 0; k < 50; k++) {
      const round = buildRound(10, rand);
      expect(round).toHaveLength(10);
      expect(new Set(round.map((q) => q.id)).size).toBe(10);
      for (const q of round) {
        expect(q.choices).toHaveLength(4);
        expect(new Set(q.choices).size).toBe(4);
        expect(q.choices).toContain(PROBLEM_PATTERN[q.id]);
      }
    }
    expect(choicesFor("window", Math.random)).toContain("window");
  });
});
