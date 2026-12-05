import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-count-of-odd-numbers-in-array",
  story: "A ticket inspector counts the passengers sitting in odd-numbered seats.",
  task: [
    "Given a list of integers `nums`, return how many of them are odd. Negative odd numbers count too.",
  ],
  examples: [
    { input: "nums = [1, 2, 3, 4, 5]", output: "3", why: "1, 3 and 5 are odd." },
    { input: "nums = [-3, -2, 0]", output: "1", why: "-3 is odd; -2 and 0 are even." },
    { input: "nums = [2, 4]", output: "0", why: "No odd numbers." },
  ],
  constraints: ["0 ≤ len(nums) ≤ 10⁶", "-10⁹ ≤ nums[i] ≤ 10⁹"],
  starter: `def count_odd(nums: list[int]) -> int:
    # Return how many numbers in nums are odd.
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_odd",
    complexity: "O(n)",
    reference: `def count_odd(nums: list[int]) -> int:
    count = 0
    for x in nums:
        if x % 2 != 0:
            count += 1
    return count
`,
    tests: [
      { args: "[1, 2, 3, 4, 5]", visible: true, note: "example 1" },
      { args: "[-3, -2, 0]", visible: true, note: "example 2 – negatives" },
      { args: "[2, 4]", visible: true, note: "example 3 – none odd" },
      { args: "[]", note: "empty" },
      { args: "[7]", note: "one odd number" },
      { args: "[-1, -1, -1]", note: "all negative odd" },
      { args: "[10**9 - 1, 10**9]", note: "big values" },
      { gen: "args = ([random.randint(-10**9, 10**9) for _ in range(10**6)],)", large: true, note: "a million numbers" },
    ],
  },
  hints: [
    "A number is odd when dividing by 2 leaves a remainder.",
    "Check `x % 2 != 0`. (In Python `-3 % 2` is `1`, so negatives work too.)",
    "count = 0\nfor x in nums:\n    if x % 2 != 0: count += 1\nreturn count",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["One pass with a counter. `x % 2 != 0` is safer than `== 1`: in some languages `-3 % 2` is `-1`. (Python gives 1, but the habit helps.)"],
      code: `def count_odd(nums: list[int]) -> int:
    count = 0
    for x in nums:
        if x % 2 != 0:
            count += 1
    return count
`,
      time: "O(n)",
      space: "O(1)",
    },
  ],
  vizInput: "[1, 2, 3, 4, 5]",
};

export default content;
