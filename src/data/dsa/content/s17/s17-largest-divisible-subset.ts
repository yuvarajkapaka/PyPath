import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-largest-divisible-subset",
  story: "Gear sizes that all mesh: every pair of chosen sizes must divide one another.",
  task: [
    "`nums` holds distinct positive integers. Return a largest subset in which, for every pair, one divides the other. Any largest subset, in any order, is accepted.",
  ],
  examples: [
    { input: "nums = [1, 2, 3]", output: "[1, 2]", why: "[1, 2] or [1, 3]." },
    { input: "nums = [1, 2, 4, 8]", output: "[1, 2, 4, 8]", why: "All of them." },
    { input: "nums = [5, 7]", output: "[5]", why: "Just one number." },
  ],
  constraints: ["1 ≤ n ≤ 1000", "1 ≤ nums[i] ≤ 2 × 10⁹"],
  starter: `def largest_divisible_subset(nums: list[int]) -> list[int]:
    # Return a largest subset where every pair divides.
    pass
`,
  judge: {
    mode: "custom",
    fn: "largest_divisible_subset",
    complexity: "O(n²)",
    checker: `def check(args, result, expected):
    nums = args[0]
    if not isinstance(result, list) or len(result) != len(expected):
        return f"The largest such subset has {len(expected)} numbers."
    if len(set(result)) != len(result) or not set(result) <= set(nums):
        return "Use distinct numbers from nums."
    s = sorted(result)
    for a, b in zip(s, s[1:]):
        if b % a:
            return f"{a} and {b}: neither divides the other."
    return True
`,
    reference: `def largest_divisible_subset(nums: list[int]) -> list[int]:
    nums = sorted(nums)  # after sorting, only 'earlier divides later' needs checking
    n = len(nums)
    size, prev = [1] * n, [-1] * n
    for i in range(n):
        for j in range(i):
            if nums[i] % nums[j] == 0 and size[j] + 1 > size[i]:
                size[i], prev[i] = size[j] + 1, j
    i = max(range(n), key=size.__getitem__)
    out = []
    while i != -1:
        out.append(nums[i])
        i = prev[i]
    return out[::-1]
`,
    tests: [
      { args: "[1, 2, 3]", visible: true, note: "example 1" },
      { args: "[1, 2, 4, 8]", visible: true, note: "example 2" },
      { args: "[5, 7]", visible: true, note: "example 3" },
      { args: "[1]", note: "one number" },
      { args: "[3, 4, 16, 8]", note: "a chain without 3" },
      { args: "[2, 3, 6, 12, 24, 5]", note: "a long chain" },
      { args: "[4, 8, 10, 240]", note: "two possible chains" },
      { gen: "args = (random.sample(range(1, 10**6), 1000),)", large: true, note: "1,000 random numbers" },
      { gen: "args = (random.sample(range(1, 3000), 1000),)", large: true, note: "1,000 small numbers (long chains)" },
    ],
  },
  hints: [
    "Sort the numbers. If a divides b and b divides c, then a divides c: so a chain where each element divides the next is enough.",
    "After sorting, it's LIS with 'nums[j] divides nums[i]' instead of 'nums[j] < nums[i]'. Keep predecessor links to rebuild the chain.",
    "sort; size[i] = 1 + max(size[j]) for j < i with nums[i] % nums[j] == 0\ntrack prev; rebuild from the best i",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Sort, then LIS-style DP on divisibility.** Divisibility is transitive, so checking neighbours in the chain is enough."],
      code: `def largest_divisible_subset(nums: list[int]) -> list[int]:
    nums = sorted(nums)  # after sorting, only 'earlier divides later' needs checking
    n = len(nums)
    size, prev = [1] * n, [-1] * n
    for i in range(n):
        for j in range(i):
            if nums[i] % nums[j] == 0 and size[j] + 1 > size[i]:
                size[i], prev[i] = size[j] + 1, j
    i = max(range(n), key=size.__getitem__)
    out = []
    while i != -1:
        out.append(nums[i])
        i = prev[i]
    return out[::-1]
`,
      time: "O(n²)",
      space: "O(n)",
      why: "LIS works for any 'can follow' relation that chains.",
    },
  ],
  vizInput: "[1, 2, 4, 8]",
};

export default content;
