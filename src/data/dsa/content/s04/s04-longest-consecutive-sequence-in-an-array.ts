import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s04-longest-consecutive-sequence-in-an-array",
  story: "Finding the longest run of consecutive house numbers on a street where some houses were knocked down.",
  task: [
    "Given an unsorted list `nums`, return the length of the longest run of **consecutive integers** (like 4, 5, 6, 7) that can be formed from its values. Order in the list doesn't matter, and duplicates count once.",
  ],
  examples: [
    { input: "nums = [100, 4, 200, 1, 3, 2]", output: "4", why: "1, 2, 3, 4 is a run of 4." },
    { input: "nums = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]", output: "9", why: "0 through 8: 9 numbers." },
    { input: "nums = []", output: "0", why: "No numbers, no run." },
  ],
  constraints: ["0 ≤ len(nums) ≤ 10⁵", "-10⁹ ≤ nums[i] ≤ 10⁹"],
  starter: `def longest_consecutive(nums: list[int]) -> int:
    # Return the length of the longest run x, x+1, x+2, ... found among the values.
    pass
`,
  judge: {
    mode: "exact",
    fn: "longest_consecutive",
    complexity: "O(n)",
    reference: `def longest_consecutive(nums: list[int]) -> int:
    values = set(nums)
    best = 0
    for x in values:
        if x - 1 not in values:
            length = 1
            while x + length in values:
                length += 1
            best = max(best, length)
    return best
`,
    tests: [
      { args: "[100, 4, 200, 1, 3, 2]", visible: true, note: "example 1" },
      { args: "[0, 3, 7, 2, 5, 8, 4, 6, 0, 1]", visible: true, note: "example 2" },
      { args: "[]", visible: true, note: "example 3 – empty" },
      { args: "[5]", note: "one number" },
      { args: "[1, 2, 2, 3]", note: "duplicates count once" },
      { args: "[-3, -2, -1, 10]", note: "negatives" },
      { args: "[9, 1, 4, 7, 3, -1, 0, 5, 8, -1, 6]", note: "a long mixed run" },
      { gen: "args = (random.sample(range(10**9), 10**5),)", large: true, note: "100,000 random numbers" },
      { gen: "v = list(range(10**5))\nrandom.shuffle(v)\nargs = (v,)", large: true, note: "100,000 numbers forming one run" },
    ],
  },
  hints: [
    "Sorting works in O(n log n). Can a set get you to O(n)?",
    "Only start counting at numbers that **begin** a run: `x` where `x - 1` isn't in the set. From there, count upward while `x + 1, x + 2, …` exist.",
    "values = set(nums); best = 0\nfor x in values:\n    if x - 1 not in values:\n        length = 1\n        while x + length in values: length += 1\n        best = max(best, length)\nreturn best",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For each number, count upward using `in` on the list."],
      code: `def longest_consecutive(nums: list[int]) -> int:
    best = 0
    for x in nums:
        length = 1
        while x + length in nums:
            length += 1
        best = max(best, length)
    return best
`,
      time: "O(n²) or worse: every `in` scans the list",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["Sort, then walk once, extending the run on `+1` steps, skipping duplicates and restarting on gaps."],
      code: `def longest_consecutive(nums: list[int]) -> int:
    if not nums:
        return 0
    nums = sorted(set(nums))
    best = run = 1
    for i in range(1, len(nums)):
        run = run + 1 if nums[i] == nums[i - 1] + 1 else 1
        best = max(best, run)
    return best
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "Sorting puts each run side by side.",
    },
    {
      name: "Optimal",
      idea: ["**Set + run starts.** Each run is counted once, from its smallest number; every other number is skipped by the `x - 1` check. So the inner `while` does O(n) work in total."],
      code: `def longest_consecutive(nums: list[int]) -> int:
    values = set(nums)
    best = 0
    for x in values:
        if x - 1 not in values:
            length = 1
            while x + length in values:
                length += 1
            best = max(best, length)
    return best
`,
      time: "O(n)",
      space: "O(n) for the set",
      why: "Linear despite the nested loop, because each number is stepped over at most once.",
    },
  ],
  vizInput: "[100, 4, 200, 1, 3, 2]",
};

export default content;
