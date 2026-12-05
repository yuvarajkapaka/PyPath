import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s07-power-set",
  story: "A sandwich bar with n fillings: list every possible sandwich, from 'plain bread' to 'everything'.",
  task: [
    "Given a list of **distinct** integers `nums`, return all of its subsets (the power set). Order doesn't matter, inside or between subsets.",
  ],
  examples: [
    { input: "nums = [1, 2, 3]", output: "[[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]", why: "8 subsets, from [] to [1, 2, 3]." },
    { input: "nums = [0]", output: "[[], [0]]", why: "[] and [0]." },
    { input: "nums = [5, 9]", output: "[[], [5], [9], [5, 9]]", why: "[], [5], [9], [5, 9]." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 16", "distinct values"],
  starter: `def power_set(nums: list[int]) -> list[list[int]]:
    # Return every subset of nums.
    pass
`,
  judge: {
    mode: "unordered-nested",
    fn: "power_set",
    complexity: "O(n · 2ⁿ)",
    reference: `def power_set(nums: list[int]) -> list[list[int]]:
    out = []
    n = len(nums)
    for mask in range(1 << n):
        out.append([nums[i] for i in range(n) if mask >> i & 1])
    return out
`,
    tests: [
      { args: "[1, 2, 3]", visible: true, note: "example 1" },
      { args: "[0]", visible: true, note: "example 2" },
      { args: "[5, 9]", visible: true, note: "example 3" },
      { args: "[-1, 4]", note: "negatives" },
      { args: "[1, 2, 3, 4]", note: "four items" },
      { args: "[10, 20, 30, 40, 50]", note: "five items" },
      { args: "list(range(10))", note: "ten items" },
      { args: "list(range(16))", large: true, note: "sixteen items: 65,536 subsets" },
    ],
  },
  hints: [
    "Each item is either in a subset or not: two choices, n times.",
    "Recursion: at index i, branch on 'take nums[i]' and 'skip it'. Or loop over the numbers 0 … 2ⁿ − 1 and use their bits as take/skip flags.",
    "for mask in 0 .. 2**n - 1:\n    subset = [nums[i] for i in range(n) if bit i of mask is 1]\n    save subset",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["**Bitmask.** Each number from 0 to 2ⁿ − 1 is a subset: bit i says whether `nums[i]` is in it."],
      code: `def power_set(nums: list[int]) -> list[list[int]]:
    out = []
    n = len(nums)
    for mask in range(1 << n):
        out.append([nums[i] for i in range(n) if mask >> i & 1])
    return out
`,
      time: "O(n · 2ⁿ)",
      space: "O(1) besides the answer",
      why: "No recursion at all; a handy trick whenever n ≤ 20.",
    },
    {
      name: "Optimal",
      idea: ["**Recursive.** Take-or-skip recursion, copying the current subset at each leaf."],
      code: `def power_set(nums: list[int]) -> list[list[int]]:
    out = []
    cur = []

    def go(i: int) -> None:
        if i == len(nums):
            out.append(cur[:])
            return
        cur.append(nums[i])
        go(i + 1)
        cur.pop()
        go(i + 1)

    go(0)
    return out
`,
      time: "O(n · 2ⁿ)",
      space: "O(n) depth",
      why: "The classic pick / not-pick tree. Every subset problem in this step grows from it.",
    },
  ],
  vizInput: "[1, 2, 3]",
};

export default content;
