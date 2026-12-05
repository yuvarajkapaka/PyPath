import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-painters-partition",
  story: "k painters share a row of fences. Each paints a block of neighbouring fences, all at the same speed. How soon can the job be done?",
  task: [
    "`boards[i]` is the length of board i. Split the boards into at most `k` **contiguous** groups (one per painter, each board painted by exactly one painter).",
    "Return the smallest possible length of the **largest** group: the time when the last painter finishes.",
  ],
  examples: [
    { input: "boards = [10, 20, 30, 40], k = 2", output: "60", why: "[10, 20, 30] and [40]: the largest is 60." },
    { input: "boards = [5, 5, 5, 5], k = 2", output: "10", why: "Two groups of 10." },
    { input: "boards = [10, 20], k = 5", output: "20", why: "More painters than boards: the biggest board, 20." },
  ],
  constraints: ["1 ≤ len(boards) ≤ 10⁵", "1 ≤ boards[i] ≤ 10⁴", "1 ≤ k ≤ 10⁵"],
  starter: `def painters_partition(boards: list[int], k: int) -> int:
    # Return the minimum possible largest group sum with at most k contiguous groups.
    pass
`,
  judge: {
    mode: "exact",
    fn: "painters_partition",
    complexity: "O(n log sum)",
    reference: `def painters_partition(boards: list[int], k: int) -> int:
    def groups_needed(limit: int) -> int:
        groups, load = 1, 0
        for x in boards:
            if load + x > limit:
                groups += 1
                load = 0
            load += x
        return groups

    lo, hi = max(boards), sum(boards)
    while lo < hi:
        mid = (lo + hi) // 2
        if groups_needed(mid) <= k:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
    tests: [
      { args: "[10, 20, 30, 40], 2", visible: true, note: "example 1" },
      { args: "[5, 5, 5, 5], 2", visible: true, note: "example 2" },
      { args: "[10, 20], 5", visible: true, note: "example 3 – more painters than boards" },
      { args: "[7], 1", note: "one board" },
      { args: "[1, 2, 3, 4, 5], 1", note: "one painter" },
      { args: "[100, 1, 1, 1], 2", note: "a giant first board" },
      { args: "[2, 3, 1, 2, 4, 3], 3", note: "three painters" },
      { gen: "args = ([random.randint(1, 10**4) for _ in range(10**5)], 50)", large: true, note: "100,000 boards, 50 painters" },
      { gen: "args = ([random.randint(1, 10**4) for _ in range(10**5)], 2)", large: true, note: "100,000 boards, 2 painters" },
    ],
  },
  hints: [
    "Guess the finish time T. Can k painters finish by T?",
    "Test a limit greedily: give each painter boards until the next would push them over the limit. If that needs ≤ k painters, the limit works. Binary search the limit in `[max, sum]`.",
    "lo, hi = max(boards), sum(boards)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if painters_needed(mid) <= k: hi = mid\n    else: lo = mid + 1\nreturn lo",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every limit from the biggest board upward."],
      code: `def painters_partition(boards: list[int], k: int) -> int:
    limit = max(boards)
    while True:
        groups, load = 1, 0
        for x in boards:
            if load + x > limit:
                groups += 1
                load = 0
            load += x
        if groups <= k:
            return limit
        limit += 1
`,
      time: "O(n · sum)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Binary search on the answer + greedy check.** A larger limit never needs more painters. It's the same problem as Ship Within D Days, Book Allocation and Split Array: learn it once."],
      code: `def painters_partition(boards: list[int], k: int) -> int:
    def groups_needed(limit: int) -> int:
        groups, load = 1, 0
        for x in boards:
            if load + x > limit:
                groups += 1
                load = 0
            load += x
        return groups

    lo, hi = max(boards), sum(boards)
    while lo < hi:
        mid = (lo + hi) // 2
        if groups_needed(mid) <= k:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
      time: "O(n log sum)",
      space: "O(1)",
      why: "About 30 greedy passes.",
    },
  ],
  vizInput: "[10, 20, 30, 40], 2",
};

export default content;
