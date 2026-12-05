import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-find-the-repeating-and-missing-number",
  story: "A teacher hands out numbered worksheets 1 to n, but the copier printed one number twice and skipped another.",
  task: [
    "Given a list `nums` of length `n` holding the numbers `1..n`, except that one number appears **twice** and one number is **missing**, return `[repeating, missing]`.",
  ],
  examples: [
    { input: "nums = [3, 1, 2, 5, 3]", output: "[3, 4]", why: "3 appears twice and 4 is missing." },
    { input: "nums = [1, 1]", output: "[1, 2]", why: "n = 2: 1 repeats and 2 is missing." },
    { input: "nums = [2, 2]", output: "[2, 1]", why: "2 repeats and 1 is missing." },
  ],
  constraints: ["2 ≤ n ≤ 10⁶"],
  starter: `def repeating_and_missing(nums: list[int]) -> list[int]:
    # Return [the repeated number, the missing number].
    pass
`,
  judge: {
    mode: "exact",
    fn: "repeating_and_missing",
    complexity: "O(n)",
    reference: `def repeating_and_missing(nums: list[int]) -> list[int]:
    n = len(nums)
    diff = sum(nums) - n * (n + 1) // 2
    sq_diff = sum(x * x for x in nums) - n * (n + 1) * (2 * n + 1) // 6
    both = sq_diff // diff
    repeating = (diff + both) // 2
    return [repeating, repeating - diff]
`,
    tests: [
      { args: "[3, 1, 2, 5, 3]", visible: true, note: "example 1" },
      { args: "[1, 1]", visible: true, note: "example 2" },
      { args: "[2, 2]", visible: true, note: "example 3" },
      { args: "[1, 2, 3, 3]", note: "the last is missing" },
      { args: "[2, 3, 4, 4]", note: "the first is missing" },
      { args: "[4, 3, 6, 2, 1, 1]", note: "repeat is 1" },
      { args: "[1, 3, 3]", note: "small" },
      { gen: "n = 10**6\nv = list(range(1, n + 1))\nm, r = random.sample(range(1, n + 1), 2)\nv[m - 1] = r\nrandom.shuffle(v)\nargs = (v,)", large: true, note: "a million numbers" },
      { gen: "n = 10**5\nv = list(range(1, n + 1))\nv[0] = n\nargs = (v,)", large: true, note: "100,000 numbers: n repeats, 1 is missing" },
    ],
  },
  hints: [
    "Compare what the list adds up to with what 1..n should add up to.",
    "Let `x` be the repeat and `y` the missing number. The sum gives `x − y`, the sum of squares gives `x² − y²`, so `x + y = (x² − y²) / (x − y)`. Two equations, two unknowns.",
    "d = sum(nums) - n(n+1)/2            # x - y\ns = sum(v*v) - n(n+1)(2n+1)/6        # x² - y²\nx_plus_y = s / d\nx = (d + x_plus_y) / 2;  y = x - d",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For each number 1..n, count how often it appears."],
      code: `def repeating_and_missing(nums: list[int]) -> list[int]:
    repeating = missing = -1
    for v in range(1, len(nums) + 1):
        c = nums.count(v)
        if c == 2:
            repeating = v
        elif c == 0:
            missing = v
    return [repeating, missing]
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["Count with an array of size n + 1."],
      code: `def repeating_and_missing(nums: list[int]) -> list[int]:
    seen = [0] * (len(nums) + 1)
    for x in nums:
        seen[x] += 1
    return [seen.index(2), seen.index(0, 1)]
`,
      time: "O(n)",
      space: "O(n)",
      why: "One counting pass.",
    },
    {
      name: "Optimal",
      idea: ["**Maths:** two equations, from the sum and the sum of squares, give `x − y` and `x + y`. Then solve for both.", "In fixed-size languages the squares can overflow; there, the XOR method (split numbers by one set bit) avoids that."],
      code: `def repeating_and_missing(nums: list[int]) -> list[int]:
    n = len(nums)
    diff = sum(nums) - n * (n + 1) // 2
    sq_diff = sum(x * x for x in nums) - n * (n + 1) * (2 * n + 1) // 6
    both = sq_diff // diff
    repeating = (diff + both) // 2
    return [repeating, repeating - diff]
`,
      time: "O(n)",
      space: "O(1)",
      why: "No extra array: just two sums.",
    },
  ],
  vizInput: "[3, 1, 2, 5, 3]",
};

export default content;
