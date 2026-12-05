import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-aggressive-cows",
  story: "A farmer has stalls along a line and grumpy cows that fight when close. Place them as far apart as possible.",
  task: [
    "Given stall positions `stalls` (in any order) and `k` cows, place each cow in a different stall so that the **minimum distance between any two cows** is as large as possible. Return that distance.",
  ],
  examples: [
    { input: "stalls = [0, 3, 4, 7, 10, 9], k = 4", output: "3", why: "Cows at 0, 3, 7, 10: smallest gap 3." },
    { input: "stalls = [4, 2, 1, 3, 6], k = 2", output: "5", why: "Ends: 1 and 6." },
    { input: "stalls = [1, 2, 8, 4, 9], k = 3", output: "3", why: "1, 4, 8 (or 9): gap 3." },
  ],
  constraints: ["2 ≤ k ≤ len(stalls) ≤ 10⁵", "0 ≤ stalls[i] ≤ 10⁹, distinct"],
  starter: `def aggressive_cows(stalls: list[int], k: int) -> int:
    # Return the largest possible minimum gap between k cows.
    pass
`,
  judge: {
    mode: "exact",
    fn: "aggressive_cows",
    complexity: "O(n log n + n log range)",
    reference: `def aggressive_cows(stalls: list[int], k: int) -> int:
    stalls = sorted(stalls)

    def fits(gap: int) -> bool:
        placed, last = 1, stalls[0]
        for s in stalls[1:]:
            if s - last >= gap:
                placed += 1
                last = s
                if placed == k:
                    return True
        return placed >= k

    lo, hi = 1, stalls[-1] - stalls[0]
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if fits(mid):
            lo = mid
        else:
            hi = mid - 1
    return lo
`,
    tests: [
      { args: "[0, 3, 4, 7, 10, 9], 4", visible: true, note: "example 1" },
      { args: "[4, 2, 1, 3, 6], 2", visible: true, note: "example 2" },
      { args: "[1, 2, 8, 4, 9], 3", visible: true, note: "example 3" },
      { args: "[5, 1], 2", note: "two stalls" },
      { args: "[1, 2, 3, 4, 5], 5", note: "every stall" },
      { args: "[0, 1000000000], 2", large: true, note: "far apart" },
      { args: "[10, 1, 2, 7, 5], 3", note: "unsorted" },
      { gen: "args = (random.sample(range(10**9), 10**5), 1000)", large: true, note: "100,000 stalls, 1000 cows" },
      { gen: "args = (random.sample(range(10**9), 10**5), 2)", large: true, note: "100,000 stalls, 2 cows" },
    ],
  },
  hints: [
    "Sort the stalls. Guess a gap g: can you fit k cows at least g apart?",
    "Check a gap greedily: first cow in the first stall, each next cow in the first stall at least g past the previous one. Bigger gaps are harder, so binary search for the **largest** gap that fits.",
    "sort stalls\nlo, hi = 1, stalls[-1] - stalls[0]\nwhile lo < hi:\n    mid = (lo + hi + 1) // 2      # round up\n    if fits(mid): lo = mid\n    else: hi = mid - 1\nreturn lo",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every gap from 1 upward until one stops fitting."],
      code: `def aggressive_cows(stalls: list[int], k: int) -> int:
    stalls = sorted(stalls)
    gap = 1
    while True:
        placed, last = 1, stalls[0]
        for s in stalls[1:]:
            if s - last >= gap + 1:
                placed += 1
                last = s
        if placed < k:
            return gap
        gap += 1
`,
      time: "O(n · range)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["Binary search for the **largest** gap that fits: the 'max of a min' version of the pattern.", "When searching for the last true, round `mid` up (`(lo + hi + 1) // 2`) so the window always shrinks."],
      code: `def aggressive_cows(stalls: list[int], k: int) -> int:
    stalls = sorted(stalls)

    def fits(gap: int) -> bool:
        placed, last = 1, stalls[0]
        for s in stalls[1:]:
            if s - last >= gap:
                placed += 1
                last = s
                if placed == k:
                    return True
        return placed >= k

    lo, hi = 1, stalls[-1] - stalls[0]
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if fits(mid):
            lo = mid
        else:
            hi = mid - 1
    return lo
`,
      time: "O(n log n + n log range)",
      space: "O(1) besides sorting",
      why: "About 30 greedy checks after one sort.",
    },
  ],
  vizInput: "[0, 3, 4, 7, 10, 9], 4",
};

export default content;
