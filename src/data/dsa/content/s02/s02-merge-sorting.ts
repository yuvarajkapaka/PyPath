import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s02-merge-sorting",
  story: "Two librarians each sort half the returned books, then merge their piles by always taking the smaller book on top.",
  task: [
    "Given a list of integers `nums`, sort it in ascending order using **merge sort**, and return the sorted list.",
    "Merge sort: split the list in half, sort each half (recursively), then merge the two sorted halves. Implement the algorithm yourself: don't call `sorted()` or `.sort()`.",
  ],
  examples: [
    { input: "nums = [5, 2, 9, 1, 5]", output: "[1, 2, 5, 5, 9]", why: "Duplicates stay next to each other." },
    { input: "nums = [3, -1, 0]", output: "[-1, 0, 3]", why: "Negatives sort before zero." },
    { input: "nums = []", output: "[]", why: "Nothing to sort." },
  ],
  constraints: ["0 ≤ len(nums) ≤ 10⁵"],
  starter: `def merge_sort(nums: list[int]) -> list[int]:
    # Split, sort each half recursively, merge.
    pass
`,
  judge: {
    mode: "exact",
    fn: "merge_sort",
    complexity: "O(n log n)",
    timeLimitMs: 3000,
    reference: `def merge_sort(nums: list[int]) -> list[int]:
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    left = merge_sort(nums[:mid])
    right = merge_sort(nums[mid:])
    merged = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged
`,
    tests: [
      { args: "[5, 2, 9, 1, 5]", visible: true, note: "example 1" },
      { args: "[3, -1, 0]", visible: true, note: "example 2 – negatives" },
      { args: "[]", visible: true, note: "example 3 – empty" },
      { args: "[7]", note: "one element" },
      { args: "[1, 2, 3, 4]", note: "already sorted" },
      { args: "[4, 3, 2, 1]", note: "reverse sorted" },
      { args: "[2, 2, 2]", note: "all equal" },
      { args: "[10**9, -10**9, 0]", note: "extreme values" },
      { gen: "args = ([random.randint(-10**9, 10**9) for _ in range(10**5)],)", large: true, note: "100,000 random numbers" },
      { gen: "args = (list(range(10**5, 0, -1)),)", large: true, note: "100,000 numbers in reverse order" },
      { gen: "args = ([random.randint(0, 9) for _ in range(10**5)],)", large: true, note: "100,000 numbers with lots of duplicates" },
    ],
  },
  hints: [
    "Merging two lists that are *already sorted* is easy: compare their front items and take the smaller.",
    "Recursively sort `nums[:mid]` and `nums[mid:]`. A list of 0 or 1 items is already sorted (the base case). Then merge with two pointers.",
    "merge_sort(a):\n    if len(a) <= 1: return a\n    left = merge_sort(a[:mid]); right = merge_sort(a[mid:])\n    merge: while both have items, take the smaller front item\n    append whatever is left over\n    return merged",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Any simple O(n²) sort, like insertion sort. Fine for 1000 items, hopeless for 100,000."],
      code: `def merge_sort(nums: list[int]) -> list[int]:
    for i in range(1, len(nums)):
        item, j = nums[i], i - 1
        while j >= 0 and nums[j] > item:
            nums[j + 1] = nums[j]
            j -= 1
        nums[j + 1] = item
    return nums
`,
      time: "O(n²): about 5 × 10⁹ steps for 10⁵ items",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Divide and conquer.** Halving gives about log₂ n levels (17 for 10⁵), and each level does O(n) merging work.", "Taking from the left on ties (`<=`) keeps equal items in their original order, so merge sort is **stable**. The recursion is only log n deep."],
      code: `def merge_sort(nums: list[int]) -> list[int]:
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    left = merge_sort(nums[:mid])
    right = merge_sort(nums[mid:])
    merged = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged
`,
      time: "O(n log n) in every case",
      space: "O(n) for the merged lists",
      why: "From 10¹⁰ steps to about 2 × 10⁶. The same merge step returns in Count Inversions and Reverse Pairs.",
    },
  ],
  vizInput: "[5, 2, 9, 1, 7]",
};

export default content;
