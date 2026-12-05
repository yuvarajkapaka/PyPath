import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s02-bubble-sort",
  story: "Bubbles in a glass of soda: the biggest ones rise to the top first.",
  task: [
    "Given a list of integers `nums`, sort it in ascending order using **bubble sort**, and return it.",
    "Bubble sort: walk through the list swapping neighbours that are in the wrong order. After each pass the largest unsorted item has 'bubbled' to the end. Implement the algorithm yourself: don't call `sorted()` or `.sort()`.",
  ],
  examples: [
    { input: "nums = [5, 2, 9, 1, 5]", output: "[1, 2, 5, 5, 9]", why: "Duplicates stay next to each other." },
    { input: "nums = [3, -1, 0]", output: "[-1, 0, 3]", why: "Negatives sort before zero." },
    { input: "nums = []", output: "[]", why: "Nothing to sort." },
  ],
  constraints: ["0 ≤ len(nums) ≤ 1000"],
  starter: `def bubble_sort(nums: list[int]) -> list[int]:
    # Swap out-of-order neighbours, pass after pass.
    pass
`,
  judge: {
    mode: "exact",
    fn: "bubble_sort",
    complexity: "O(n²)",
    reference: `def bubble_sort(nums: list[int]) -> list[int]:
    n = len(nums)
    for end in range(n - 1, 0, -1):
        swapped = False
        for j in range(end):
            if nums[j] > nums[j + 1]:
                nums[j], nums[j + 1] = nums[j + 1], nums[j]
                swapped = True
        if not swapped:
            break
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
      { gen: "args = ([random.randint(-10**9, 10**9) for _ in range(1000)],)", note: "1000 random numbers" },
      { gen: "args = (list(range(1000)),)", note: "1000 numbers already sorted" },
    ],
  },
  hints: [
    "After one pass of neighbour swaps, where does the largest number end up?",
    "Each pass can stop one position earlier, since the end is already sorted. If a pass makes no swaps, the list is sorted: stop.",
    "for end from n-1 down to 1:\n    swapped = False\n    for j in 0..end-1:\n        if nums[j] > nums[j+1]: swap them; swapped = True\n    if not swapped: break\nreturn nums",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Always do n − 1 full passes over the whole list, swapping neighbours."],
      code: `def bubble_sort(nums: list[int]) -> list[int]:
    n = len(nums)
    for _ in range(n - 1):
        for j in range(n - 1):
            if nums[j] > nums[j + 1]:
                nums[j], nums[j + 1] = nums[j + 1], nums[j]
    return nums
`,
      time: "O(n²) in every case",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["Shrink each pass (the tail is already sorted), and **stop early** when a pass makes no swaps."],
      code: `def bubble_sort(nums: list[int]) -> list[int]:
    n = len(nums)
    for end in range(n - 1, 0, -1):
        swapped = False
        for j in range(end):
            if nums[j] > nums[j + 1]:
                nums[j], nums[j + 1] = nums[j + 1], nums[j]
                swapped = True
        if not swapped:
            break
    return nums
`,
      time: "O(n²) worst case, O(n) when the list is already sorted",
      space: "O(1)",
      why: "On sorted or nearly sorted input, the early exit turns n passes into one.",
    },
  ],
  vizInput: "[5, 2, 9, 1]",
};

export default content;
