import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-second-highest-occurring-element",
  story: "An election has a clear winner. Who came second?",
  task: [
    "Given a non-empty list of integers `nums`, return the value whose count is the **second-highest distinct count**.",
    "If several values share that count, return the smallest. If every value appears the same number of times, return `-1`.",
  ],
  examples: [
    { input: "nums = [1, 2, 2, 3, 3, 3]", output: "2", why: "Counts: 3→3, 2→2, 1→1. The second-highest count is 2, held by 2." },
    { input: "nums = [4, 4, 5, 5]", output: "-1", why: "Both appear twice, so there's no second place." },
    { input: "nums = [7, 7, 7, 8, 9]", output: "8", why: "8 and 9 tie for second with one each; 8 is smaller." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁵", "-10⁹ ≤ nums[i] ≤ 10⁹"],
  starter: `def second_most_frequent(nums: list[int]) -> int:
    # Return the value with the second-highest count, or -1.
    pass
`,
  judge: {
    mode: "exact",
    fn: "second_most_frequent",
    complexity: "O(n)",
    reference: `def second_most_frequent(nums: list[int]) -> int:
    counts = {}
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
    top = max(counts.values())
    second = 0
    for c in counts.values():
        if second < c < top:
            second = c
    if second == 0:
        return -1
    return min(v for v, c in counts.items() if c == second)
`,
    tests: [
      { args: "[1, 2, 2, 3, 3, 3]", visible: true, note: "example 1" },
      { args: "[4, 4, 5, 5]", visible: true, note: "example 2 – no second place" },
      { args: "[7, 7, 7, 8, 9]", visible: true, note: "example 3 – a tie for second" },
      { args: "[5]", note: "one value" },
      { args: "[1, 1, 2]", note: "two values" },
      { args: "[3, 3, 3, 1, 1, 2, 2]", note: "a tie for second" },
      { args: "[-5, -5, -5, -7, -7, 0]", note: "negatives" },
      { gen: "args = ([random.randint(1, 500) for _ in range(10**5)],)", large: true, note: "100,000 numbers from 1 to 500" },
      { gen: "args = ([1] * 50000 + [2] * 49999 + [3],)", large: true, note: "100,000 numbers with a near tie at the top" },
    ],
  },
  hints: [
    "Count first, like the most-frequent problem. Then think about the counts, not the values.",
    "Find the top count. The second place is the biggest count that is strictly smaller than the top. If none exists, return -1.",
    "counts = count every value\ntop = max count\nsecond = largest count < top (0 if none)\nif second == 0: return -1\nreturn smallest value whose count == second",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Count with `nums.count(x)` for every element, then work out first and second place."],
      code: `def second_most_frequent(nums: list[int]) -> int:
    counts = {x: nums.count(x) for x in nums}
    top = max(counts.values())
    lower = [c for c in counts.values() if c < top]
    if not lower:
        return -1
    second = max(lower)
    return min(v for v, c in counts.items() if c == second)
`,
      time: "O(n²) from the repeated counting",
      space: "O(k)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["Count once with a dict, then scan the counts twice: once for the top, once for the best count below it."],
      code: `def second_most_frequent(nums: list[int]) -> int:
    counts = {}
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
    top = max(counts.values())
    second = 0
    for c in counts.values():
        if second < c < top:
            second = c
    if second == 0:
        return -1
    return min(v for v, c in counts.items() if c == second)
`,
      time: "O(n)",
      space: "O(k) for k distinct values",
      why: "One counting pass instead of n.",
    },
  ],
  vizInput: "[1, 2, 2, 3, 3, 3]",
};

export default content;
