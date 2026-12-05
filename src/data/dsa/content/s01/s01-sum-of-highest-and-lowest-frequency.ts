import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-sum-of-highest-and-lowest-frequency",
  story: "A stock check: how many units of the best-stocked item, plus how many of the scarcest?",
  task: [
    "Given a non-empty list of integers `nums`, return the highest count of any value **plus** the lowest count of any value.",
  ],
  examples: [
    { input: "nums = [1, 2, 2, 3, 3, 3]", output: "4", why: "Highest count 3 (value 3) + lowest count 1 (value 1) = 4." },
    { input: "nums = [5, 5, 5]", output: "6", why: "One value: its count is both the highest and the lowest, 3 + 3." },
    { input: "nums = [1, 2, 3]", output: "2", why: "Every count is 1: 1 + 1." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁵", "-10⁹ ≤ nums[i] ≤ 10⁹"],
  starter: `def sum_high_low_freq(nums: list[int]) -> int:
    # Return (highest count) + (lowest count).
    pass
`,
  judge: {
    mode: "exact",
    fn: "sum_high_low_freq",
    complexity: "O(n)",
    reference: `def sum_high_low_freq(nums: list[int]) -> int:
    counts = {}
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
    return max(counts.values()) + min(counts.values())
`,
    tests: [
      { args: "[1, 2, 2, 3, 3, 3]", visible: true, note: "example 1" },
      { args: "[5, 5, 5]", visible: true, note: "example 2 – one value" },
      { args: "[1, 2, 3]", visible: true, note: "example 3 – all once" },
      { args: "[7]", note: "one number" },
      { args: "[-1, -1, 4]", note: "negatives" },
      { args: "[2, 2, 9, 9, 9, 9, 0]", note: "mixed counts" },
      { args: "[10**9, 10**9, -10**9]", note: "huge values" },
      { gen: "args = ([random.randint(1, 1000) for _ in range(10**5)],)", large: true, note: "100,000 numbers from 1 to 1000" },
      { gen: "args = (list(range(10**5)) + [0],)", large: true, note: "100,000 different numbers, one repeated" },
    ],
  },
  hints: [
    "You need every value's count first.",
    "Count with a dict or `Counter`, then take `max` and `min` of the counts.",
    "counts = count every value\nreturn max(counts) + min(counts)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Use `nums.count(x)` for every element and track the highest and lowest."],
      code: `def sum_high_low_freq(nums: list[int]) -> int:
    high, low = 0, len(nums) + 1
    for x in nums:
        c = nums.count(x)
        high = max(high, c)
        low = min(low, c)
    return high + low
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["One counting pass into a dict, then `max` and `min` over its values."],
      code: `def sum_high_low_freq(nums: list[int]) -> int:
    counts = {}
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
    return max(counts.values()) + min(counts.values())
`,
      time: "O(n)",
      space: "O(k) for k distinct values",
      why: "Counting once turns n² work into n.",
    },
  ],
  vizInput: "[1, 2, 2, 3, 3, 3]",
};

export default content;
