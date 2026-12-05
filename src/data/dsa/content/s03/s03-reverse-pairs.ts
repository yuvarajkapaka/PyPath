import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-reverse-pairs",
  story: "Ranking chess players by past scores: count the pairs where an earlier player scored more than double a later one.",
  task: [
    "Given a list `nums`, return the number of **reverse pairs**: positions `i < j` with `nums[i] > 2 × nums[j]`.",
  ],
  examples: [
    { input: "nums = [1, 3, 2, 3, 1]", output: "2", why: "(3, 1) at positions 1 and 4, and (3, 1) at positions 3 and 4." },
    { input: "nums = [2, 4, 3, 5, 1]", output: "3", why: "4>2, 3>2 and 5>2 against the final 1." },
    { input: "nums = [5, 1]", output: "1", why: "5 > 2." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 5 × 10⁴", "-2³¹ ≤ nums[i] ≤ 2³¹ - 1"],
  starter: `def reverse_pairs(nums: list[int]) -> int:
    # Count pairs i < j with nums[i] > 2 * nums[j].
    pass
`,
  judge: {
    mode: "exact",
    fn: "reverse_pairs",
    complexity: "O(n log n)",
    timeLimitMs: 3000,
    reference: `def reverse_pairs(nums: list[int]) -> int:
    def sort(a: list[int]) -> tuple[list[int], int]:
        if len(a) <= 1:
            return a, 0
        mid = len(a) // 2
        left, x = sort(a[:mid])
        right, y = sort(a[mid:])
        count = x + y
        j = 0
        for v in left:
            while j < len(right) and v > 2 * right[j]:
                j += 1
            count += j
        merged = []
        i = k = 0
        while i < len(left) and k < len(right):
            if left[i] <= right[k]:
                merged.append(left[i])
                i += 1
            else:
                merged.append(right[k])
                k += 1
        merged += left[i:]
        merged += right[k:]
        return merged, count

    return sort(nums)[1]
`,
    tests: [
      { args: "[1, 3, 2, 3, 1]", visible: true, note: "example 1" },
      { args: "[2, 4, 3, 5, 1]", visible: true, note: "example 2" },
      { args: "[5, 1]", visible: true, note: "example 3" },
      { args: "[1]", note: "one item" },
      { args: "[2, 1]", note: "exactly double isn't enough" },
      { args: "[-5, -5]", note: "negatives: -5 > -10" },
      { args: "[2147483647, 2147483647, -2147483648]", note: "32-bit extremes" },
      { gen: "args = ([random.randint(-2**31, 2**31 - 1) for _ in range(5 * 10**4)],)", large: true, note: "50,000 numbers" },
      { gen: "args = (list(range(5 * 10**4, 0, -1)),)", large: true, note: "50,000 decreasing numbers" },
    ],
  },
  hints: [
    "Like counting inversions, but the condition is `nums[i] > 2 * nums[j]`.",
    "In merge sort, before merging, both halves are sorted. Walk the left half with a pointer `j` into the right half that only moves forward: for each left value, `j` ends at how many right values it beats.",
    "sort(a): split, recurse\nj = 0\nfor v in left (sorted):\n    while j < len(right) and v > 2 * right[j]: j += 1\n    count += j\nthen merge normally",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Check every pair."],
      code: `def reverse_pairs(nums: list[int]) -> int:
    n = len(nums)
    return sum(1 for i in range(n) for j in range(i + 1, n) if nums[i] > 2 * nums[j])
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Merge sort, counting before merging.** The counting uses a separate pointer that only moves forward, because both halves are sorted.", "Count first, then merge: the pair condition (`> 2×`) isn't the same comparison the merge uses, so they can't be done in one loop."],
      code: `def reverse_pairs(nums: list[int]) -> int:
    def sort(a: list[int]) -> tuple[list[int], int]:
        if len(a) <= 1:
            return a, 0
        mid = len(a) // 2
        left, x = sort(a[:mid])
        right, y = sort(a[mid:])
        count = x + y
        j = 0
        for v in left:
            while j < len(right) and v > 2 * right[j]:
                j += 1
            count += j
        merged = []
        i = k = 0
        while i < len(left) and k < len(right):
            if left[i] <= right[k]:
                merged.append(left[i])
                i += 1
            else:
                merged.append(right[k])
                k += 1
        merged += left[i:]
        merged += right[k:]
        return merged, count

    return sort(nums)[1]
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "The same divide-and-conquer as Count Inversions, adapted to a different condition.",
    },
  ],
  vizInput: "[1, 3, 2, 3, 1]",
};

export default content;
