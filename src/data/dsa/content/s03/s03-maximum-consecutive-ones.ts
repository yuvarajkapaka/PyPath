import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-maximum-consecutive-ones",
  story: "A streak counter on a fitness app: what's your longest run of days in a row?",
  task: [
    "Given a list `nums` of 0s and 1s, return the length of the longest run of consecutive 1s.",
  ],
  examples: [
    { input: "nums = [1, 1, 0, 1, 1, 1]", output: "3", why: "The last three 1s are the longest run." },
    { input: "nums = [0, 0]", output: "0", why: "No 1s at all." },
    { input: "nums = [1]", output: "1", why: "One 1." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁶", "nums[i] is 0 or 1"],
  starter: `def max_consecutive_ones(nums: list[int]) -> int:
    # Return the longest streak of 1s.
    pass
`,
  judge: {
    mode: "exact",
    fn: "max_consecutive_ones",
    complexity: "O(n)",
    reference: `def max_consecutive_ones(nums: list[int]) -> int:
    best = run = 0
    for x in nums:
        if x == 1:
            run += 1
            best = max(best, run)
        else:
            run = 0
    return best
`,
    tests: [
      { args: "[1, 1, 0, 1, 1, 1]", visible: true, note: "example 1" },
      { args: "[0, 0]", visible: true, note: "example 2 – no ones" },
      { args: "[1]", visible: true, note: "example 3" },
      { args: "[1, 1, 1]", note: "all ones" },
      { args: "[1, 0, 1, 0, 1]", note: "alternating" },
      { args: "[0, 1, 1, 1, 1, 0, 1, 1]", note: "longest run in the middle" },
      { args: "[1, 1, 0]", note: "longest run at the start" },
      { gen: "args = ([random.choice((0, 1, 1, 1)) for _ in range(10**6)],)", large: true, note: "a million bits" },
      { gen: "args = ([1] * 10**6,)", large: true, note: "a million ones" },
    ],
  },
  hints: [
    "Keep a counter for the current run.",
    "Add 1 to `run` on a 1, reset it to 0 on a 0, and remember the best `run` you've seen.",
    "best = run = 0\nfor x in nums:\n    if x == 1: run += 1; best = max(best, run)\n    else: run = 0\nreturn best",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For each starting position, count how many 1s follow it."],
      code: `def max_consecutive_ones(nums: list[int]) -> int:
    best = 0
    for i in range(len(nums)):
        j = i
        while j < len(nums) and nums[j] == 1:
            j += 1
        best = max(best, j - i)
    return best
`,
      time: "O(n²) on long runs of 1s",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["One pass with a running streak that resets on every 0."],
      code: `def max_consecutive_ones(nums: list[int]) -> int:
    best = run = 0
    for x in nums:
        if x == 1:
            run += 1
            best = max(best, run)
        else:
            run = 0
    return best
`,
      time: "O(n)",
      space: "O(1)",
      why: "Each item is visited once; the streak resets instead of being recounted.",
    },
  ],
  vizInput: "[1, 1, 0, 1, 1, 1]",
};

export default content;
