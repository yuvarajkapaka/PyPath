import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-count-occurrences-in-a-sorted-array",
  story: "A sorted guest list: how many people share the surname Sharma?",
  task: [
    "`nums` is sorted in ascending order. Return how many times `x` appears in it, in O(log n) time.",
  ],
  examples: [
    { input: "nums = [2, 2, 2, 3, 4, 7, 7], x = 2", output: "3", why: "2 sits at indexes 0 to 2." },
    { input: "nums = [1, 1, 2, 2, 2, 2, 3], x = 2", output: "4", why: "Indexes 2 to 5: 4 times." },
    { input: "nums = [1, 3, 5], x = 4", output: "0", why: "4 isn't there." },
  ],
  constraints: ["0 ≤ n ≤ 10⁶", "nums is sorted"],
  starter: `def count_occurrences(nums: list[int], x: int) -> int:
    # Count how many times x appears in the sorted list.
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_occurrences",
    complexity: "O(log n)",
    reference: `def count_occurrences(nums: list[int], x: int) -> int:
    def first_at_least(v: int) -> int:  # lower bound
        lo, hi = 0, len(nums)
        while lo < hi:
            mid = (lo + hi) // 2
            if nums[mid] < v:
                lo = mid + 1
            else:
                hi = mid
        return lo

    return first_at_least(x + 1) - first_at_least(x)
`,
    tests: [
      { args: "[2, 2, 2, 3, 4, 7, 7], 2", visible: true, note: "example 1" },
      { args: "[1, 1, 2, 2, 2, 2, 3], 2", visible: true, note: "example 2" },
      { args: "[1, 3, 5], 4", visible: true, note: "example 3 – missing" },
      { args: "[], 1", note: "empty" },
      { args: "[5], 5", note: "one item" },
      { args: "[4, 4, 4, 4], 4", note: "all equal" },
      { args: "[1, 2, 3], 0", note: "smaller than everything" },
      { args: "[1, 2, 3], 9", note: "bigger than everything" },
      { args: "[-3, -3, 0, 0, 0, 8], 0", note: "negatives" },
      { gen: "args = (sorted(random.randint(0, 50) for _ in range(10**6)), 25)", large: true, note: "1,000,000 items" },
      { gen: "args = ([7] * 10**6, 7)", large: true, note: "1,000,000 copies of x" },
    ],
  },
  hints: [
    "Where is the first copy of x, and where is the first item after the last copy?",
    "The first index with `nums[i] >= x` (lower bound) and the first index with `nums[i] > x` (upper bound) are both binary searches. Their difference is the count.",
    "first = lower_bound(x)\nafter = lower_bound(x + 1)   # = upper bound for integers\nreturn after - first",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Walk through the list and count matches."],
      code: `def count_occurrences(nums: list[int], x: int) -> int:
    return sum(1 for v in nums if v == x)
`,
      time: "O(n)",
      space: "O(1)",
      why: "Ignores the fact that the list is sorted.",
    },
    {
      name: "Optimal",
      idea: ["**Two binary searches.** Lower bound of x and lower bound of x + 1 mark where the run of x starts and ends."],
      code: `def count_occurrences(nums: list[int], x: int) -> int:
    def first_at_least(v: int) -> int:  # lower bound
        lo, hi = 0, len(nums)
        while lo < hi:
            mid = (lo + hi) // 2
            if nums[mid] < v:
                lo = mid + 1
            else:
                hi = mid
        return lo

    return first_at_least(x + 1) - first_at_least(x)
`,
      time: "O(log n)",
      space: "O(1)",
      why: "In Python, `bisect_right(nums, x) − bisect_left(nums, x)` does the same.",
    },
  ],
  vizInput: "[1, 1, 2, 2, 2, 2, 3], 2",
};

export default content;
