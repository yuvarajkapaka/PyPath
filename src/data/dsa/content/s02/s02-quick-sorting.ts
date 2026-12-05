import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s02-quick-sorting",
  story: "Sorting exam papers: pick one paper's score, put lower ones on the left pile and higher ones on the right, then sort each pile the same way.",
  task: [
    "Given a list of integers `nums`, sort it in ascending order using **quick sort**, and return it.",
    "Quick sort: choose a pivot, partition the list so smaller items come before it and larger after it, then quick-sort each side. Implement the algorithm yourself: don't call `sorted()` or `.sort()`.",
    "The hidden tests include sorted and all-equal inputs. Choose your pivot and handle duplicates so those don't become O(n²).",
  ],
  examples: [
    { input: "nums = [5, 2, 9, 1, 5]", output: "[1, 2, 5, 5, 9]", why: "Duplicates stay next to each other." },
    { input: "nums = [3, -1, 0]", output: "[-1, 0, 3]", why: "Negatives sort before zero." },
    { input: "nums = []", output: "[]", why: "Nothing to sort." },
  ],
  constraints: ["0 ≤ len(nums) ≤ 10⁵"],
  starter: `def quick_sort(nums: list[int]) -> list[int]:
    # Pick a pivot, partition, recurse on both sides.
    pass
`,
  judge: {
    mode: "exact",
    fn: "quick_sort",
    complexity: "O(n log n)",
    timeLimitMs: 3000,
    reference: `import random


def quick_sort(nums: list[int]) -> list[int]:
    def sort(lo: int, hi: int) -> None:
        while lo < hi:
            pivot = nums[random.randint(lo, hi)]
            lt, i, gt = lo, lo, hi
            while i <= gt:
                if nums[i] < pivot:
                    nums[lt], nums[i] = nums[i], nums[lt]
                    lt += 1
                    i += 1
                elif nums[i] > pivot:
                    nums[i], nums[gt] = nums[gt], nums[i]
                    gt -= 1
                else:
                    i += 1
            if lt - lo < hi - gt:
                sort(lo, lt - 1)
                lo = gt + 1
            else:
                sort(gt + 1, hi)
                hi = lt - 1

    sort(0, len(nums) - 1)
    return nums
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
      { gen: "args = (list(range(10**5)),)", large: true, note: "100,000 numbers already sorted" },
      { gen: "args = ([7] * 10**5,)", large: true, note: "100,000 equal numbers" },
      { gen: "args = ([random.randint(0, 2) for _ in range(10**5)],)", large: true, note: "100,000 numbers, only three values" },
    ],
  },
  hints: [
    "After partitioning, the pivot is already in its final place. Only the two sides still need sorting.",
    "A random pivot avoids the sorted-input trap. A **three-way partition** (less / equal / greater) stops lots of duplicates from making it O(n²).",
    "sort(lo, hi):\n    if lo >= hi: return\n    pivot = nums[random index in lo..hi]\n    partition into  < pivot | == pivot | > pivot  (three pointers lt, i, gt)\n    sort(lo, lt - 1); sort(gt + 1, hi)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Textbook quick sort with the **last item** as the pivot (Lomuto partition).", "On sorted or all-equal input every partition is lopsided, giving n² work. (A recursive version would also be n calls deep, past Python's limit, so this one keeps its own stack of ranges.)"],
      code: `def quick_sort(nums: list[int]) -> list[int]:
    ranges = [(0, len(nums) - 1)]
    while ranges:
        lo, hi = ranges.pop()
        if lo >= hi:
            continue
        pivot, i = nums[hi], lo
        for j in range(lo, hi):
            if nums[j] < pivot:
                nums[i], nums[j] = nums[j], nums[i]
                i += 1
        nums[i], nums[hi] = nums[hi], nums[i]
        ranges.append((lo, i - 1))
        ranges.append((i + 1, hi))
    return nums
`,
      time: "O(n²) on sorted or equal input",
      space: "O(n) for the stack of ranges in the worst case",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Random pivot** makes lopsided splits very unlikely. A **three-way partition** (Dutch national flag) groups everything equal to the pivot in the middle, so duplicates are finished in one go.", "Recursing on the **smaller** side and looping on the larger keeps the recursion O(log n) deep."],
      code: `import random


def quick_sort(nums: list[int]) -> list[int]:
    def sort(lo: int, hi: int) -> None:
        while lo < hi:
            pivot = nums[random.randint(lo, hi)]
            lt, i, gt = lo, lo, hi
            while i <= gt:
                if nums[i] < pivot:
                    nums[lt], nums[i] = nums[i], nums[lt]
                    lt += 1
                    i += 1
                elif nums[i] > pivot:
                    nums[i], nums[gt] = nums[gt], nums[i]
                    gt -= 1
                else:
                    i += 1
            if lt - lo < hi - gt:
                sort(lo, lt - 1)
                lo = gt + 1
            else:
                sort(gt + 1, hi)
                hi = lt - 1

    sort(0, len(nums) - 1)
    return nums
`,
      time: "O(n log n) expected",
      space: "O(log n) for the recursion",
      why: "Sorted input, equal input and random input all run in n log n. That's what real-world quick sorts do.",
    },
  ],
  vizInput: "[5, 2, 9, 1, 5]",
};

export default content;
