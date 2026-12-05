import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-count-inversions",
  story: "Judging how shuffled a playlist is: count the pairs of songs that are in the wrong order relative to each other.",
  task: [
    "Given a list `nums`, return the number of **inversions**: pairs of positions `i < j` with `nums[i] > nums[j]`.",
  ],
  examples: [
    { input: "nums = [5, 3, 2, 4, 1]", output: "8", why: "(5,3) (5,2) (5,4) (5,1) (3,2) (3,1) (2,1) (4,1): 8 pairs." },
    { input: "nums = [1, 2, 3]", output: "0", why: "Sorted: no inversions." },
    { input: "nums = [2, 2]", output: "0", why: "Equal values aren't inversions." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁵"],
  starter: `def count_inversions(nums: list[int]) -> int:
    # Count pairs i < j with nums[i] > nums[j].
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_inversions",
    complexity: "O(n log n)",
    timeLimitMs: 3000,
    reference: `def count_inversions(nums: list[int]) -> int:
    def sort(a: list[int]) -> tuple[list[int], int]:
        if len(a) <= 1:
            return a, 0
        mid = len(a) // 2
        left, x = sort(a[:mid])
        right, y = sort(a[mid:])
        merged, count = [], x + y
        i = j = 0
        while i < len(left) and j < len(right):
            if left[i] <= right[j]:
                merged.append(left[i])
                i += 1
            else:
                merged.append(right[j])
                count += len(left) - i
                j += 1
        merged += left[i:]
        merged += right[j:]
        return merged, count

    return sort(nums)[1]
`,
    tests: [
      { args: "[5, 3, 2, 4, 1]", visible: true, note: "example 1" },
      { args: "[1, 2, 3]", visible: true, note: "example 2 – sorted" },
      { args: "[2, 2]", visible: true, note: "example 3 – equal values" },
      { args: "[1]", note: "one item" },
      { args: "[3, 2, 1]", note: "reverse sorted" },
      { args: "[1, 20, 6, 4, 5]", note: "mixed" },
      { args: "[-1, -3, 2]", note: "negatives" },
      { gen: "args = ([random.randint(1, 10**9) for _ in range(10**5)],)", large: true, note: "100,000 numbers" },
      { gen: "args = (list(range(10**5, 0, -1)),)", large: true, note: "100,000 numbers in reverse: about 5 billion inversions" },
    ],
  },
  hints: [
    "Checking every pair is n². What if both halves were already sorted?",
    "During merge sort's merge step, when a right-half item is taken before left item `left[i]`, it's smaller than **every** item from `i` to the end of the left half. That's `len(left) - i` inversions at once.",
    "sort(a): split; (L, x) = sort(left); (R, y) = sort(right)\nmerge: when right[j] < left[i]: count += len(left) - i\nreturn merged, x + y + count",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Check every pair."],
      code: `def count_inversions(nums: list[int]) -> int:
    n = len(nums)
    return sum(1 for i in range(n) for j in range(i + 1, n) if nums[i] > nums[j])
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Merge sort with a counter.** Inversions are counted in three parts: inside the left half, inside the right half (both handled by recursion) and across the halves (counted during the merge).", "Because both halves are sorted, one comparison accounts for a whole block of cross pairs."],
      code: `def count_inversions(nums: list[int]) -> int:
    def sort(a: list[int]) -> tuple[list[int], int]:
        if len(a) <= 1:
            return a, 0
        mid = len(a) // 2
        left, x = sort(a[:mid])
        right, y = sort(a[mid:])
        merged, count = [], x + y
        i = j = 0
        while i < len(left) and j < len(right):
            if left[i] <= right[j]:
                merged.append(left[i])
                i += 1
            else:
                merged.append(right[j])
                count += len(left) - i
                j += 1
        merged += left[i:]
        merged += right[j:]
        return merged, count

    return sort(nums)[1]
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "From 5 × 10⁹ pair checks to about 1.7 × 10⁶ merge steps.",
    },
  ],
  vizInput: "[5, 3, 2, 4, 1]",
};

export default content;
