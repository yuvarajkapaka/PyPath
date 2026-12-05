import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-house-robber",
  story: "A burglar on a circular street: the houses form a ring, and robbing two neighbouring houses sets off the alarm.",
  task: [
    "Houses are arranged in a **circle** (the first and last are neighbours). `nums[i]` is the money in house i. Return the most money you can take without robbing two adjacent houses.",
  ],
  examples: [
    { input: "nums = [2, 3, 2]", output: "3", why: "Houses 0 and 2 are neighbours: 3." },
    { input: "nums = [1, 2, 3, 1]", output: "4", why: "1 + 3 = 4." },
    { input: "nums = [7]", output: "7", why: "One house: 7." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "0 ≤ nums[i] ≤ 10⁴"],
  starter: `def rob_circle(nums: list[int]) -> int:
    # Return the best haul on a circular street.
    pass
`,
  judge: {
    mode: "exact",
    fn: "rob_circle",
    complexity: "O(n)",
    reference: `def rob_circle(nums: list[int]) -> int:
    def line(arr: list[int]) -> int:
        take_prev, best = 0, 0  # best sum up to i - 2, and up to i - 1
        for x in arr:
            take_prev, best = best, max(best, take_prev + x)
        return best

    if len(nums) == 1:
        return nums[0]
    return max(line(nums[1:]), line(nums[:-1]))  # skip the first house, or skip the last
`,
    tests: [
      { args: "[2, 3, 2]", visible: true, note: "example 1" },
      { args: "[1, 2, 3, 1]", visible: true, note: "example 2" },
      { args: "[7]", visible: true, note: "example 3" },
      { args: "[1, 2]", note: "two houses" },
      { args: "[5, 1, 1, 5]", note: "the two 5s are neighbours" },
      { args: "[2, 7, 9, 3, 1]", note: "five houses" },
      { args: "[0, 0, 0, 0]", note: "empty houses" },
      { gen: "args = ([random.randint(0, 10**4) for _ in range(10**5)],)", large: true, note: "100,000 houses" },
      { gen: "args = ([random.randint(0, 10**4) for _ in range(45)],)", large: true, note: "45 houses (too many subsets)" },
    ],
  },
  hints: [
    "In a circle you can't rob both the first and the last house. So one of them is definitely skipped.",
    "Solve the straight-line problem twice: once without the first house, once without the last. The answer is the larger. (Handle a single house separately.)",
    "if n == 1: return nums[0]\nreturn max(line(nums[1:]), line(nums[:-1]))",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every pick/skip choice, checking the wrap-around."],
      code: `def rob_circle(nums: list[int]) -> int:
    n = len(nums)
    if n == 1:
        return nums[0]
    best = 0
    stack = [(0, 0, False)]
    while stack:
        i, s, took_first = stack.pop()
        if i >= n:
            best = max(best, s)
            continue
        stack.append((i + 1, s, took_first))
        if not (i == n - 1 and took_first):
            stack.append((i + 2, s + nums[i], took_first or i == 0))
    return best
`,
      time: "O(2ⁿ)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Two straight-line runs.** Removing the first or the last house breaks the circle."],
      code: `def rob_circle(nums: list[int]) -> int:
    def line(arr: list[int]) -> int:
        take_prev, best = 0, 0  # best sum up to i - 2, and up to i - 1
        for x in arr:
            take_prev, best = best, max(best, take_prev + x)
        return best

    if len(nums) == 1:
        return nums[0]
    return max(line(nums[1:]), line(nums[:-1]))  # skip the first house, or skip the last
`,
      time: "O(n)",
      space: "O(1) extra (plus the slices)",
      why: "Reduce a new problem to a solved one.",
    },
  ],
  vizInput: "[1, 2, 3, 1]",
};

export default content;
