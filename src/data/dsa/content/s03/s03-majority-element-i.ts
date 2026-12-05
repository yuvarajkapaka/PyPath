import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-majority-element-i",
  story: "A class votes on a trip destination, and one place got more than half the votes. Find it without tallying every option.",
  task: [
    "Given a list `nums` of length `n`, return the value that appears **more than n/2 times**. It's guaranteed to exist.",
  ],
  examples: [
    { input: "nums = [3, 2, 3]", output: "3", why: "3 appears 2 times out of 3." },
    { input: "nums = [2, 2, 1, 1, 1, 2, 2]", output: "2", why: "2 appears 4 times out of 7." },
    { input: "nums = [5]", output: "5", why: "One vote is a majority." },
  ],
  constraints: ["1 ≤ n ≤ 10⁶", "a majority value always exists"],
  starter: `def majority_element(nums: list[int]) -> int:
    # Return the value that appears more than len(nums) // 2 times.
    pass
`,
  judge: {
    mode: "exact",
    fn: "majority_element",
    complexity: "O(n)",
    reference: `def majority_element(nums: list[int]) -> int:
    candidate, votes = None, 0
    for x in nums:
        if votes == 0:
            candidate = x
        votes += 1 if x == candidate else -1
    return candidate
`,
    tests: [
      { args: "[3, 2, 3]", visible: true, note: "example 1" },
      { args: "[2, 2, 1, 1, 1, 2, 2]", visible: true, note: "example 2" },
      { args: "[5]", visible: true, note: "example 3" },
      { args: "[1, 1, 2]", note: "majority first" },
      { args: "[2, 1, 1]", note: "majority last" },
      { args: "[-4, -4, 7, -4]", note: "negatives" },
      { args: "[9, 9, 9, 9]", note: "all the same" },
      { gen: "n = 10**5\nv = [7] * (n // 2 + 1) + [random.randint(-10**9, 10**9) for _ in range(n - n // 2 - 1)]\nrandom.shuffle(v)\nargs = (v,)", large: true, note: "100,000 numbers, just over half are 7" },
      { gen: "n = 10**6\nv = [-3] * (n // 2 + 1) + list(range(n - n // 2 - 1))\nrandom.shuffle(v)\nargs = (v,)", large: true, note: "a million numbers" },
      { gen: "n = 10**5\nargs = (list(range(n // 2 - 1)) + [-1] * (n // 2 + 1),)", large: true, note: "100,000 numbers, the majority all at the end" },
    ],
  },
  hints: [
    "Counting every value works. Can you do it with O(1) memory?",
    "**Boyer–Moore voting:** keep a candidate and a counter. Same value: +1. Different: −1. When the counter hits 0, adopt the next value as the candidate.",
    "candidate, votes = None, 0\nfor x in nums:\n    if votes == 0: candidate = x\n    votes += 1 if x == candidate else -1\nreturn candidate",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For each value, count its appearances with `nums.count`."],
      code: `def majority_element(nums: list[int]) -> int:
    for x in nums:
        if nums.count(x) > len(nums) // 2:
            return x
`,
      time: "O(n²) in the worst case",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["Count with a dict and return the value whose count passes n/2."],
      code: `def majority_element(nums: list[int]) -> int:
    counts = {}
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
        if counts[x] > len(nums) // 2:
            return x
`,
      time: "O(n)",
      space: "O(n) for the counts",
      why: "Linear time, but it needs memory for every distinct value.",
    },
    {
      name: "Optimal",
      idea: ["**Boyer–Moore voting.** Pair each majority vote against a different vote and cancel both. Because the majority has more than half, it's the one left standing.", "The counter going to 0 means 'everything so far cancelled out', so you start afresh."],
      code: `def majority_element(nums: list[int]) -> int:
    candidate, votes = None, 0
    for x in nums:
        if votes == 0:
            candidate = x
        votes += 1 if x == candidate else -1
    return candidate
`,
      time: "O(n)",
      space: "O(1)",
      why: "Linear time with two variables. A favourite interview trick.",
    },
  ],
  vizInput: "[2, 2, 1, 1, 1, 2, 2]",
};

export default content;
