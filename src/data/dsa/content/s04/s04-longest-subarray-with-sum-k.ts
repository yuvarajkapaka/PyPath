import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s04-longest-subarray-with-sum-k",
  story: "A delivery driver's daily earnings and costs: what's the longest stretch of days that netted exactly k?",
  task: [
    "Given a list of integers `nums` (they may be negative) and an integer `k`, return the length of the **longest contiguous subarray** whose sum is exactly `k`, or 0 if there is none.",
  ],
  examples: [
    { input: "nums = [10, 5, 2, 7, 1, 9], k = 15", output: "4", why: "[5, 2, 7, 1] has length 4." },
    { input: "nums = [-1, 1, 1], k = 1", output: "3", why: "The whole list sums to 1." },
    { input: "nums = [1, 2, 3], k = 7", output: "0", why: "No slice sums to 7." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁵", "-10³ ≤ nums[i] ≤ 10³"],
  starter: `def longest_subarray_sum_k(nums: list[int], k: int) -> int:
    # Return the length of the longest slice that sums to k.
    pass
`,
  judge: {
    mode: "exact",
    fn: "longest_subarray_sum_k",
    complexity: "O(n)",
    reference: `def longest_subarray_sum_k(nums: list[int], k: int) -> int:
    first = {0: -1}
    prefix = best = 0
    for i, x in enumerate(nums):
        prefix += x
        if prefix - k in first:
            best = max(best, i - first[prefix - k])
        if prefix not in first:
            first[prefix] = i
    return best
`,
    tests: [
      { args: "[10, 5, 2, 7, 1, 9], 15", visible: true, note: "example 1" },
      { args: "[-1, 1, 1], 1", visible: true, note: "example 2 – negatives" },
      { args: "[1, 2, 3], 7", visible: true, note: "example 3 – none" },
      { args: "[5], 5", note: "one number" },
      { args: "[0, 0, 0], 0", note: "zeros" },
      { args: "[1, -1, 5, -2, 3], 3", note: "the longest isn't the first found" },
      { args: "[2, 0, 0, 3], 3", note: "zeros extend the answer" },
      { gen: "args = ([random.randint(-10**3, 10**3) for _ in range(10**5)], 500)", large: true, note: "100,000 numbers" },
      { gen: "args = ([1] * 10**5, 99999)", large: true, note: "100,000 ones" },
    ],
  },
  hints: [
    "The sum of `nums[i+1..j]` is `prefix[j] - prefix[i]`. You want that to equal `k`.",
    "Walk once, keeping a running prefix sum and a dict from each prefix value to the **first** index it appeared at (keep the earliest: longer slices). At each `j`, look up `prefix - k`.",
    "first = {0: -1}; prefix = best = 0\nfor i, x in enumerate(nums):\n    prefix += x\n    if prefix - k in first: best = max(best, i - first[prefix - k])\n    if prefix not in first: first[prefix] = i\nreturn best",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every start, extending the end with a running sum."],
      code: `def longest_subarray_sum_k(nums: list[int], k: int) -> int:
    best = 0
    for i in range(len(nums)):
        s = 0
        for j in range(i, len(nums)):
            s += nums[j]
            if s == k:
                best = max(best, j - i + 1)
    return best
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Prefix sums + hash map.** A slice ending at `i` sums to `k` exactly when an earlier prefix equals `prefix - k`. Storing each prefix's first index gives the longest such slice.", "(If every number is positive, a two-pointer sliding window also works in O(n) with O(1) space. Negatives break it, which is why the map is the general answer.)"],
      code: `def longest_subarray_sum_k(nums: list[int], k: int) -> int:
    first = {0: -1}
    prefix = best = 0
    for i, x in enumerate(nums):
        prefix += x
        if prefix - k in first:
            best = max(best, i - first[prefix - k])
        if prefix not in first:
            first[prefix] = i
    return best
`,
      time: "O(n)",
      space: "O(n) for the map",
      why: "One pass instead of every pair of endpoints.",
    },
  ],
  vizInput: "[10, 5, 2, 7, 1, 9], 15",
};

export default content;
