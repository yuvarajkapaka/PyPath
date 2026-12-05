import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-highest-occurring-element-in-an-array",
  story: "A café owner checks the order history to find the best-selling drink.",
  task: [
    "Given a non-empty list of integers `nums`, return the value that appears most often.",
    "If several values tie for the most, return the **smallest** of them.",
  ],
  examples: [
    { input: "nums = [1, 3, 3, 2, 3, 1]", output: "3", why: "3 appears three times." },
    { input: "nums = [4, 4, 9, 9]", output: "4", why: "4 and 9 tie with two each; 4 is smaller." },
    { input: "nums = [5]", output: "5", why: "Only one value." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁵", "-10⁹ ≤ nums[i] ≤ 10⁹"],
  starter: `def most_frequent(nums: list[int]) -> int:
    # Return the value that appears most often (smallest on a tie).
    pass
`,
  judge: {
    mode: "exact",
    fn: "most_frequent",
    complexity: "O(n)",
    reference: `def most_frequent(nums: list[int]) -> int:
    counts = {}
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
    best, best_count = None, 0
    for value, c in counts.items():
        if c > best_count or (c == best_count and value < best):
            best, best_count = value, c
    return best
`,
    tests: [
      { args: "[1, 3, 3, 2, 3, 1]", visible: true, note: "example 1" },
      { args: "[4, 4, 9, 9]", visible: true, note: "example 2 – a tie" },
      { args: "[5]", visible: true, note: "example 3 – one value" },
      { args: "[2, 1]", note: "all appear once: smallest wins" },
      { args: "[-1, -1, 2, 2]", note: "a tie with negatives" },
      { args: "[7, 7, 7]", note: "one value repeated" },
      { args: "[10**9, -10**9, 10**9]", note: "huge values" },
      { gen: "args = ([random.randint(1, 1000) for _ in range(10**5)],)", large: true, note: "100,000 numbers from 1 to 1000" },
      { gen: "args = (list(range(10**5)),)", large: true, note: "100,000 different numbers (every one ties)" },
    ],
  },
  hints: [
    "Counting each value by scanning the whole list again is slow. Count everything in one pass instead.",
    "A dict `value → count` (or `collections.Counter`). Then pick the highest count, breaking ties by the smaller value.",
    "counts = {}\nfor x in nums: counts[x] = counts.get(x, 0) + 1\nbest = the value with the biggest count (smaller value on ties)\nreturn best",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For each value, count how often it appears with `nums.count(x)`, which scans the whole list each time."],
      code: `def most_frequent(nums: list[int]) -> int:
    best, best_count = None, 0
    for x in nums:
        c = nums.count(x)
        if c > best_count or (c == best_count and x < best):
            best, best_count = x, c
    return best
`,
      time: "O(n²): n scans of n numbers",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Hash map counting.** One pass fills a dict of counts; a second pass over the dict picks the winner.", "`collections.Counter(nums)` builds the same dict in one line."],
      code: `def most_frequent(nums: list[int]) -> int:
    counts = {}
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
    best, best_count = None, 0
    for value, c in counts.items():
        if c > best_count or (c == best_count and value < best):
            best, best_count = value, c
    return best
`,
      time: "O(n)",
      space: "O(k) for k distinct values",
      why: "Each number is counted once instead of rescanning the list: 10⁵ steps instead of 10¹⁰.",
    },
  ],
  vizInput: "[1, 3, 3, 2, 3, 1]",
};

export default content;
