import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s11-count-number-of-nice-subarrays",
  story: "A run of house numbers; a stretch is 'nice' if it contains exactly k odd numbers. How many nice stretches are there?",
  task: [
    "Return the number of subarrays with **exactly `k` odd numbers**.",
  ],
  examples: [
    { input: "nums = [1, 1, 2, 1, 1], k = 3", output: "2", why: "[1, 1, 2, 1] and [1, 2, 1, 1]: 2." },
    { input: "nums = [2, 4, 6], k = 1", output: "0", why: "No odds: 0." },
    { input: "k = 2", output: "16", why: "16." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁵", "1 ≤ nums[i] ≤ 10⁵", "1 ≤ k ≤ len(nums)"],
  starter: `def number_of_nice_subarrays(nums: list[int], k: int) -> int:
    # Count subarrays containing exactly k odd numbers.
    pass
`,
  judge: {
    mode: "exact",
    fn: "number_of_nice_subarrays",
    complexity: "O(n)",
    reference: `def number_of_nice_subarrays(nums: list[int], k: int) -> int:
    def at_most(g: int) -> int:
        left = odds = count = 0
        for right, v in enumerate(nums):
            odds += v % 2
            while odds > g:
                odds -= nums[left] % 2
                left += 1
            count += right - left + 1
        return count

    return at_most(k) - at_most(k - 1)
`,
    tests: [
      { args: "[1, 1, 2, 1, 1], 3", visible: true, note: "example 1" },
      { args: "[2, 4, 6], 1", visible: true, note: "example 2 – no odds" },
      { args: "[2, 2, 2, 1, 2, 2, 1, 2, 2, 2], 2", visible: true, note: "example 3" },
      { args: "[1], 1", note: "one odd" },
      { args: "[1, 3, 5], 1", note: "all odd" },
      { args: "[2, 1, 2], 1", note: "evens around" },
      { args: "[1, 1, 1, 1], 4", note: "the whole list" },
      { gen: "args = ([random.randint(1, 10**5) for _ in range(10**5)], 30000)", large: true, note: "100,000 numbers, k = 30,000" },
      { gen: "args = ([2] * 50000 + [1] + [2] * 49999, 1)", large: true, note: "100,000 numbers, one odd" },
    ],
  },
  hints: [
    "Replace every number with `n % 2`. Now it's Binary Subarrays With Sum.",
    "exactly(k) = at_most(k) − at_most(k − 1), each a sliding window over the odd count.",
    "def at_most(g):\n    for right: odds += v % 2; while odds > g: shrink; count += right - left + 1\nreturn at_most(k) - at_most(k - 1)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Every start, every end, counting odds (stop once past k)."],
      code: `def number_of_nice_subarrays(nums: list[int], k: int) -> int:
    count = 0
    for i in range(len(nums)):
        odds = 0
        for j in range(i, len(nums)):
            odds += nums[j] % 2
            if odds > k:
                break
            if odds == k:
                count += 1
    return count
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Map to 0/1 and use at most − at most.**"],
      code: `def number_of_nice_subarrays(nums: list[int], k: int) -> int:
    def at_most(g: int) -> int:
        left = odds = count = 0
        for right, v in enumerate(nums):
            odds += v % 2
            while odds > g:
                odds -= nums[left] % 2
                left += 1
            count += right - left + 1
        return count

    return at_most(k) - at_most(k - 1)
`,
      time: "O(n)",
      space: "O(1)",
      why: "Same trick as the previous problem.",
    },
  ],
  vizInput: "[1, 1, 2, 1, 1], 3",
};

export default content;
