import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s10-non-overlapping-intervals",
  story: "A calendar with clashing bookings: cancel as few as possible so none overlap.",
  task: [
    "Given a list of intervals `[start, end]`, return the minimum number to remove so the rest don't overlap. Intervals that only touch (like [1, 2] and [2, 3]) don't overlap.",
  ],
  examples: [
    { input: "intervals = [[1, 2], [2, 3], [3, 4], [1, 3]]", output: "1", why: "Remove [1, 3]." },
    { input: "intervals = [[1, 2], [1, 2], [1, 2]]", output: "2", why: "Remove two." },
    { input: "intervals = [[1, 2], [2, 3]]", output: "0", why: "Nothing to remove." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "-5 × 10⁴ ≤ start < end ≤ 5 × 10⁴"],
  starter: `def erase_overlap_intervals(intervals: list[list[int]]) -> int:
    # Return the fewest removals to make intervals non-overlapping.
    pass
`,
  judge: {
    mode: "exact",
    fn: "erase_overlap_intervals",
    complexity: "O(n log n)",
    reference: `def erase_overlap_intervals(intervals: list[list[int]]) -> int:
    kept = 0
    last_end = float("-inf")
    for s, e in sorted(intervals, key=lambda iv: iv[1]):
        if s >= last_end:
            kept += 1
            last_end = e
    return len(intervals) - kept
`,
    tests: [
      { args: "[[1, 2], [2, 3], [3, 4], [1, 3]]", visible: true, note: "example 1" },
      { args: "[[1, 2], [1, 2], [1, 2]]", visible: true, note: "example 2" },
      { args: "[[1, 2], [2, 3]]", visible: true, note: "example 3 – touching" },
      { args: "[[0, 5]]", note: "one interval" },
      { args: "[[1, 100], [11, 22], [1, 11], [2, 12]]", note: "a long interval" },
      { args: "[[-5, -1], [-3, 0], [0, 2]]", note: "negatives" },
      { args: "[[1, 3], [2, 4], [3, 5], [4, 6]]", note: "chain" },
      { gen: "args = ([[s, s + random.randint(1, 1000)] for s in (random.randint(-50000, 49000) for _ in range(10**5))],)", large: true, note: "100,000 intervals" },
    ],
  },
  hints: [
    "Keeping the most intervals is the same as removing the fewest.",
    "It's the meeting-room problem: sort by end, keep an interval whenever it starts at or after the last kept end.",
    "kept = 0; last_end = -inf\nfor s, e sorted by e:\n    if s >= last_end: kept += 1; last_end = e\nreturn n - kept",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Earliest end first, then count the rest.** The maximum set of non-overlapping intervals is found greedily; everything else must go."],
      code: `def erase_overlap_intervals(intervals: list[list[int]]) -> int:
    kept = 0
    last_end = float("-inf")
    for s, e in sorted(intervals, key=lambda iv: iv[1]):
        if s >= last_end:
            kept += 1
            last_end = e
    return len(intervals) - kept
`,
      time: "O(n log n)",
      space: "O(1) besides sorting",
      why: "Same activity-selection argument as N meetings in one room.",
    },
  ],
  vizInput: "[[1, 2], [2, 3], [3, 4], [1, 3]]",
};

export default content;
