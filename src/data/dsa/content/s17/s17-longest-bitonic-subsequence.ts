import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-longest-bitonic-subsequence",
  story: "The longest hike you can trace through a list of altitudes: going strictly up, then strictly down.",
  task: [
    "A subsequence is **bitonic** if it strictly increases and then strictly decreases (either part may be empty, so a purely increasing or decreasing one counts). Return the length of the longest bitonic subsequence of `nums`.",
  ],
  examples: [
    { input: "nums = [1, 11, 2, 10, 4, 5, 2, 1]", output: "6", why: "1, 2, 10, 4, 2, 1: 6." },
    { input: "nums = [12, 11, 40, 5, 3, 1]", output: "5", why: "12, 11, 5, 3, 1 (or with 40): 5." },
    { input: "nums = [80, 60, 30, 40, 20, 10]", output: "5", why: "80, 60, 30, 20, 10: 5." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵"],
  starter: `def longest_bitonic(nums: list[int]) -> int:
    # Return the longest up-then-down subsequence length.
    pass
`,
  judge: {
    mode: "exact",
    fn: "longest_bitonic",
    complexity: "O(n log n)",
    reference: `def longest_bitonic(nums: list[int]) -> int:
    from bisect import bisect_left

    def lis_ending(arr: list[int]) -> list[int]:
        tails, out = [], []
        for x in arr:
            i = bisect_left(tails, x)
            if i == len(tails):
                tails.append(x)
            else:
                tails[i] = x
            out.append(i + 1)  # longest increasing subsequence ending at x
        return out

    up = lis_ending(nums)
    down = lis_ending(nums[::-1])[::-1]  # longest decreasing subsequence starting at each index
    return max(u + d - 1 for u, d in zip(up, down))  # the peak is counted twice
`,
    tests: [
      { args: "[1, 11, 2, 10, 4, 5, 2, 1]", visible: true, note: "example 1" },
      { args: "[12, 11, 40, 5, 3, 1]", visible: true, note: "example 2" },
      { args: "[80, 60, 30, 40, 20, 10]", visible: true, note: "example 3" },
      { args: "[5]", note: "one number" },
      { args: "[1, 2, 3]", note: "only rising" },
      { args: "[3, 3, 3]", note: "all equal" },
      { args: "[1, 3, 5, 4, 2, 6, 0]", note: "a peak at 5 or 6" },
      { gen: "args = ([random.randint(0, 1000000000) for _ in range(100000)],)", large: true, note: "100,000 random numbers" },
      { gen: "args = ([random.randint(0, 1000000) for _ in range(4000)],)", large: true, note: "4,000 random numbers" },
    ],
  },
  hints: [
    "Pick the peak. The best answer through peak i is (longest increasing ending at i) + (longest decreasing starting at i) − 1.",
    "Compute LIS-ending-at-i from the left and the same from the right (on the reversed array). Combine them for every i. The binary-search LIS can report each element's length as it goes.",
    "up[i] = LIS ending at i; down[i] = LIS ending at i on the reversed array\nreturn max(up[i] + down[i] - 1)",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Two O(n²) LIS passes."],
      code: `def longest_bitonic(nums: list[int]) -> int:
    n = len(nums)
    up, down = [1] * n, [1] * n
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i]:
                up[i] = max(up[i], up[j] + 1)
    for i in range(n - 1, -1, -1):
        for j in range(n - 1, i, -1):
            if nums[j] < nums[i]:
                down[i] = max(down[i], down[j] + 1)
    return max(u + d - 1 for u, d in zip(up, down))
`,
      time: "O(n²)",
      space: "O(n)",
      why: "Straightforward from the LIS DP.",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Two binary-search LIS passes.** Record each element's length as it's placed."],
      code: `def longest_bitonic(nums: list[int]) -> int:
    from bisect import bisect_left

    def lis_ending(arr: list[int]) -> list[int]:
        tails, out = [], []
        for x in arr:
            i = bisect_left(tails, x)
            if i == len(tails):
                tails.append(x)
            else:
                tails[i] = x
            out.append(i + 1)  # longest increasing subsequence ending at x
        return out

    up = lis_ending(nums)
    down = lis_ending(nums[::-1])[::-1]  # longest decreasing subsequence starting at each index
    return max(u + d - 1 for u, d in zip(up, down))  # the peak is counted twice
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "Split at the peak; combine two one-sided answers.",
    },
  ],
  vizInput: "[1, 11, 2, 10, 4, 5, 2, 1]",
};

export default content;
