import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-find-missing-number",
  story: "A box should hold raffle tickets 0 to n, but one ticket is missing. Which one?",
  task: [
    "Given a list `nums` of `n` distinct numbers taken from `0, 1, …, n`, return the one number in that range that's missing.",
  ],
  examples: [
    { input: "nums = [3, 0, 1]", output: "2", why: "n = 3, so the range is 0–3; 2 is missing." },
    { input: "nums = [0, 1]", output: "2", why: "n = 2; 2 is missing." },
    { input: "nums = [1]", output: "0", why: "n = 1; 0 is missing." },
  ],
  constraints: ["1 ≤ n ≤ 10⁶", "all numbers distinct, in 0..n"],
  starter: `def missing_number(nums: list[int]) -> int:
    # Return the number from 0..n that isn't in nums.
    pass
`,
  judge: {
    mode: "exact",
    fn: "missing_number",
    complexity: "O(n)",
    reference: `def missing_number(nums: list[int]) -> int:
    n = len(nums)
    return n * (n + 1) // 2 - sum(nums)
`,
    tests: [
      { args: "[3, 0, 1]", visible: true, note: "example 1" },
      { args: "[0, 1]", visible: true, note: "example 2 – the last is missing" },
      { args: "[1]", visible: true, note: "example 3 – zero is missing" },
      { args: "[0]", note: "only 0 present" },
      { args: "[9, 6, 4, 2, 3, 5, 7, 0, 1]", note: "missing in the middle" },
      { args: "[1, 2, 3, 4]", note: "0 missing" },
      { gen: "n = 10**6\nv = list(range(n + 1))\nv.pop(random.randint(0, n))\nrandom.shuffle(v)\nargs = (v,)", large: true, note: "a million numbers, shuffled" },
      { gen: "args = (list(range(10**6)),)", large: true, note: "a million numbers, the largest missing" },
    ],
  },
  hints: [
    "You know exactly what the full range adds up to.",
    "The sum of 0..n is `n(n+1)/2`. Subtract the actual sum and what's left is the missing number. (XOR works too: x ^ x = 0.)",
    "n = len(nums)\nreturn n*(n+1)//2 - sum(nums)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For each candidate from 0 to n, check if it's in the list."],
      code: `def missing_number(nums: list[int]) -> int:
    for x in range(len(nums) + 1):
        if x not in nums:
            return x
`,
      time: "O(n²): `in` scans the list for every candidate",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["Put the numbers in a set, then find the candidate that isn't in it."],
      code: `def missing_number(nums: list[int]) -> int:
    seen = set(nums)
    for x in range(len(nums) + 1):
        if x not in seen:
            return x
`,
      time: "O(n)",
      space: "O(n) for the set",
      why: "Hashing makes each check O(1).",
    },
    {
      name: "Optimal",
      idea: ["**Sum formula:** the expected total minus the actual total is the missing number.", "The **XOR** version (XOR all indexes 0..n with all values) gives the same answer and never overflows in fixed-size languages."],
      code: `def missing_number(nums: list[int]) -> int:
    n = len(nums)
    return n * (n + 1) // 2 - sum(nums)
`,
      time: "O(n)",
      space: "O(1)",
      why: "No extra memory: just arithmetic.",
    },
  ],
  vizInput: "[3, 0, 1]",
};

export default content;
