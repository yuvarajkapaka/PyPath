import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s04-count-subarrays-with-given-sum",
  story: "A cashier checks how many runs of consecutive receipts add up exactly to the amount in the till.",
  task: [
    "Given a list of integers `nums` (they may be negative) and an integer `k`, return **how many** contiguous subarrays sum to `k`.",
  ],
  examples: [
    { input: "nums = [1, 1, 1], k = 2", output: "2", why: "[1, 1] twice." },
    { input: "nums = [1, 2, 3], k = 3", output: "2", why: "[1, 2] and [3]." },
    { input: "nums = [1, -1, 0], k = 0", output: "3", why: "[1, -1], [0] and [1, -1, 0]." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁵", "-10³ ≤ nums[i] ≤ 10³"],
  starter: `def count_subarrays_sum(nums: list[int], k: int) -> int:
    # Count the slices that sum to k.
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_subarrays_sum",
    complexity: "O(n)",
    reference: `def count_subarrays_sum(nums: list[int], k: int) -> int:
    seen = {0: 1}
    prefix = count = 0
    for x in nums:
        prefix += x
        count += seen.get(prefix - k, 0)
        seen[prefix] = seen.get(prefix, 0) + 1
    return count
`,
    tests: [
      { args: "[1, 1, 1], 2", visible: true, note: "example 1" },
      { args: "[1, 2, 3], 3", visible: true, note: "example 2" },
      { args: "[1, -1, 0], 0", visible: true, note: "example 3 – zeros and negatives" },
      { args: "[5], 5", note: "one number" },
      { args: "[5], 3", note: "no match" },
      { args: "[0, 0, 0], 0", note: "all zeros: 6 slices" },
      { args: "[3, 4, 7, 2, -3, 1, 4, 2], 7", note: "several overlapping" },
      { gen: "args = ([random.randint(-10**3, 10**3) for _ in range(10**5)], 0)", large: true, note: "100,000 numbers, k = 0" },
      { gen: "args = ([0] * 10**5, 0)", large: true, note: "100,000 zeros: about 5 billion slices" },
    ],
  },
  hints: [
    "Like the longest-sum-k problem, but now you count every earlier prefix that works, not just the first.",
    "Keep a dict `prefix value → how many times seen`, starting with `{0: 1}`. At each step add `seen[prefix - k]` to the count.",
    "seen = {0: 1}; prefix = count = 0\nfor x in nums:\n    prefix += x\n    count += seen.get(prefix - k, 0)\n    seen[prefix] += 1\nreturn count",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Every start, extend the end with a running sum, and count the hits."],
      code: `def count_subarrays_sum(nums: list[int], k: int) -> int:
    count = 0
    for i in range(len(nums)):
        s = 0
        for j in range(i, len(nums)):
            s += nums[j]
            if s == k:
                count += 1
    return count
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Prefix sums with counts.** Every earlier prefix equal to `prefix - k` marks the start of a slice ending here that sums to `k`, so add how many there were.", "Seeding the dict with `{0: 1}` counts slices that start at index 0."],
      code: `def count_subarrays_sum(nums: list[int], k: int) -> int:
    seen = {0: 1}
    prefix = count = 0
    for x in nums:
        prefix += x
        count += seen.get(prefix - k, 0)
        seen[prefix] = seen.get(prefix, 0) + 1
    return count
`,
      time: "O(n)",
      space: "O(n)",
      why: "The count can be in the billions, yet the work stays linear.",
    },
  ],
  vizInput: "[1, 2, 3], 3",
};

export default content;
