import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-split-array-largest-sum",
  story: "Splitting a long reading list into k weekly chunks, keeping the order, so that the heaviest week is as light as possible.",
  task: [
    "Split `nums` into `k` non-empty **contiguous** parts so that the largest part sum is as small as possible. Return that smallest largest sum.",
  ],
  examples: [
    { input: "nums = [7, 2, 5, 10, 8], k = 2", output: "18", why: "[7, 2, 5] and [10, 8]: the largest is 18." },
    { input: "nums = [1, 2, 3, 4, 5], k = 2", output: "9", why: "[1, 2, 3] and [4, 5]: 9." },
    { input: "nums = [1, 4, 4], k = 3", output: "4", why: "One each: 4." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁵", "0 ≤ nums[i] ≤ 10⁴", "1 ≤ k ≤ min(50, len(nums))"],
  starter: `def split_array(nums: list[int], k: int) -> int:
    # Return the minimum possible largest part sum with k contiguous parts.
    pass
`,
  judge: {
    mode: "exact",
    fn: "split_array",
    complexity: "O(n log sum)",
    reference: `def split_array(nums: list[int], k: int) -> int:
    def groups_needed(limit: int) -> int:
        groups, load = 1, 0
        for x in nums:
            if load + x > limit:
                groups += 1
                load = 0
            load += x
        return groups

    lo, hi = max(nums), sum(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if groups_needed(mid) <= k:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
    tests: [
      { args: "[7, 2, 5, 10, 8], 2", visible: true, note: "example 1" },
      { args: "[1, 2, 3, 4, 5], 2", visible: true, note: "example 2" },
      { args: "[1, 4, 4], 3", visible: true, note: "example 3" },
      { args: "[9], 1", note: "one number" },
      { args: "[0, 0, 0], 2", note: "zeros" },
      { args: "[2, 3, 1, 2, 4, 3], 5", note: "nearly one each" },
      { args: "[10, 5, 13, 4, 8, 4, 5, 11, 14, 9, 16, 10, 20, 8], 8", note: "fourteen numbers" },
      { gen: "args = ([random.randint(0, 10**4) for _ in range(10**5)], 50)", large: true, note: "100,000 numbers, 50 parts" },
      { gen: "args = ([random.randint(0, 10**4) for _ in range(10**5)], 2)", large: true, note: "100,000 numbers, 2 parts" },
    ],
  },
  hints: [
    "You've seen this one twice already in this section.",
    "Binary search the largest-sum limit in `[max, sum]`; check it by greedily filling parts. If the greedy uses ≤ k parts, the limit works (extra parts can always be made by splitting).",
    "lo, hi = max(nums), sum(nums)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if parts_needed(mid) <= k: hi = mid\n    else: lo = mid + 1\nreturn lo",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every limit from the biggest number upward."],
      code: `def split_array(nums: list[int], k: int) -> int:
    limit = max(nums)
    while True:
        groups, load = 1, 0
        for x in nums:
            if load + x > limit:
                groups += 1
                load = 0
            load += x
        if groups <= k:
            return limit
        limit += 1
`,
      time: "O(n · sum)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["Binary search on the answer with a greedy check. Book Allocation and Painter's Partition are the same problem."],
      code: `def split_array(nums: list[int], k: int) -> int:
    def groups_needed(limit: int) -> int:
        groups, load = 1, 0
        for x in nums:
            if load + x > limit:
                groups += 1
                load = 0
            load += x
        return groups

    lo, hi = max(nums), sum(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if groups_needed(mid) <= k:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
      time: "O(n log sum)",
      space: "O(1)",
      why: "Recognising the pattern is the real skill here.",
    },
  ],
  vizInput: "[7, 2, 5, 10, 8], 2",
};

export default content;
