import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-two-sum",
  story: "You have a gift card for an exact amount and want two items that use it up perfectly.",
  task: [
    "Given a list `nums` and a `target`, return the indexes `[i, j]` (with `i < j`) of the two numbers that add up to `target`.",
    "There is exactly one answer, and you can't use the same item twice.",
  ],
  examples: [
    { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", why: "2 + 7 = 9, at indexes 0 and 1." },
    { input: "nums = [3, 2, 4], target = 6", output: "[1, 2]", why: "2 + 4 = 6. Using 3 twice isn't allowed." },
    { input: "nums = [3, 3], target = 6", output: "[0, 1]", why: "Two different items can have the same value." },
  ],
  constraints: ["2 ≤ len(nums) ≤ 10⁵", "exactly one answer"],
  starter: `def two_sum(nums: list[int], target: int) -> list[int]:
    # Return [i, j] with i < j and nums[i] + nums[j] == target.
    pass
`,
  judge: {
    mode: "exact",
    fn: "two_sum",
    complexity: "O(n)",
    reference: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for j, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], j]
        seen[x] = j
    return []
`,
    tests: [
      { args: "[2, 7, 11, 15], 9", visible: true, note: "example 1" },
      { args: "[3, 2, 4], 6", visible: true, note: "example 2 – don't reuse an item" },
      { args: "[3, 3], 6", visible: true, note: "example 3 – equal values" },
      { args: "[1, 5], 6", note: "just two numbers" },
      { args: "[-3, 4, 3, 90], 0", note: "negatives" },
      { args: "[0, 4, 3, 0], 0", note: "two zeros" },
      { args: "[5, 75, 25], 100", note: "answer at the end" },
      { gen: "n = 10**5\nv = random.sample(range(0, 2 * 10**9, 2), n)\np, q = sorted(random.sample(range(n), 2))\nv[p] += 1\nargs = (v, v[p] + v[q])", large: true, note: "100,000 numbers" },
      { gen: "n = 10**5\nv = random.sample(range(0, 2 * 10**9, 2), n)\nv[n - 2] += 1\nargs = (v, v[n - 2] + v[n - 1])", large: true, note: "100,000 numbers, the pair at the very end" },
    ],
  },
  hints: [
    "For each number `x`, you're looking for its partner `target - x`. How can you check 'have I seen it?' quickly?",
    "Keep a dict `value → index` of the numbers you've passed. Before storing `x`, look up `target - x`.",
    "seen = {}\nfor j, x in enumerate(nums):\n    if target - x in seen: return [seen[target - x], j]\n    seen[x] = j",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every pair."],
      code: `def two_sum(nums: list[int], target: int) -> list[int]:
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                return [i, j]
    return []
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["Sort (value, index) pairs, then move two pointers inward from both ends."],
      code: `def two_sum(nums: list[int], target: int) -> list[int]:
    pairs = sorted((x, i) for i, x in enumerate(nums))
    lo, hi = 0, len(pairs) - 1
    while lo < hi:
        s = pairs[lo][0] + pairs[hi][0]
        if s == target:
            return sorted([pairs[lo][1], pairs[hi][1]])
        if s < target:
            lo += 1
        else:
            hi -= 1
    return []
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "Sorting enables the two-pointer squeeze. That's the core of 3 Sum and 4 Sum.",
    },
    {
      name: "Optimal",
      idea: ["**Hash map of complements.** Walking left to right, check whether `target - x` has already been seen (O(1)), then remember `x`.", "Checking before storing is what stops you using the same item twice."],
      code: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for j, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], j]
        seen[x] = j
    return []
`,
      time: "O(n)",
      space: "O(n) for the dict",
      why: "One pass. Probably the most famous interview problem, and the start of the 'hash the complement' pattern.",
    },
  ],
  vizInput: "[2, 7, 11, 15], 9",
};

export default content;
