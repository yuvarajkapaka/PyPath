import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s02-recursive-bubble-sort",
  story: "Sorting a row of books by height, one pass at a time, and letting the function call itself for the rest.",
  task: [
    "Sort `nums` in ascending order with **bubble sort written recursively**: one pass of neighbour swaps moves the largest item to the end, then the function sorts the first n − 1 items by calling itself.",
    "Return the sorted list. (The judge checks the result; the recursion is the point of the exercise.)",
  ],
  examples: [
    { input: "nums = [5, 1, 4, 2, 8]", output: "[1, 2, 4, 5, 8]", why: "After the first pass 8 is last; recursion sorts [1, 4, 2, 5]." },
    { input: "nums = [3, -2, 3, 0]", output: "[-2, 0, 3, 3]", why: "Equal items stay together." },
    { input: "nums = []", output: "[]", why: "Nothing to sort." },
  ],
  constraints: ["0 ≤ n ≤ 500", "−10⁹ ≤ nums[i] ≤ 10⁹"],
  starter: `def recursive_bubble_sort(nums: list[int]) -> list[int]:
    # Sort nums with recursive bubble sort and return it.
    pass
`,
  judge: {
    mode: "exact",
    fn: "recursive_bubble_sort",
    complexity: "O(n²)",
    reference: `def recursive_bubble_sort(nums: list[int]) -> list[int]:
    def sort(n: int) -> None:
        if n <= 1:
            return
        swapped = False
        for i in range(n - 1):  # one pass: the largest of nums[:n] ends at n - 1
            if nums[i] > nums[i + 1]:
                nums[i], nums[i + 1] = nums[i + 1], nums[i]
                swapped = True
        if swapped:  # no swaps means already sorted
            sort(n - 1)

    sort(len(nums))
    return nums
`,
    tests: [
      { args: "[5, 1, 4, 2, 8]", visible: true, note: "example 1" },
      { args: "[3, -2, 3, 0]", visible: true, note: "example 2" },
      { args: "[]", visible: true, note: "example 3 – empty" },
      { args: "[7]", note: "one item" },
      { args: "[1, 2, 3, 4]", note: "already sorted" },
      { args: "[4, 3, 2, 1]", note: "reversed" },
      { args: "[2, 2, 2]", note: "all equal" },
      { args: "[10, -10, 0, 5, -5]", note: "negatives" },
      { gen: "args = ([random.randint(-10**9, 10**9) for _ in range(500)],)", large: true, note: "500 random values" },
      { gen: "args = (list(range(500, 0, -1)),)", large: true, note: "500 values in reverse" },
    ],
  },
  hints: [
    "What does one pass of bubble sort guarantee about the last position?",
    "After one pass the largest item is at index n − 1. So sort the first n − 1 items the same way: call yourself with n − 1. Stop at n ≤ 1.",
    "def sort(n):\n    if n <= 1: return\n    for i in range(n - 1):\n        if nums[i] > nums[i + 1]: swap\n    sort(n - 1)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["The usual loop version: an outer loop shrinks the unsorted part, an inner loop does one pass."],
      code: `def recursive_bubble_sort(nums: list[int]) -> list[int]:
    n = len(nums)
    for end in range(n - 1, 0, -1):
        for i in range(end):
            if nums[i] > nums[i + 1]:
                nums[i], nums[i + 1] = nums[i + 1], nums[i]
    return nums
`,
      time: "O(n²)",
      space: "O(1)",
      why: "Same work. The recursive version replaces the outer loop with a call.",
    },
    {
      name: "Optimal",
      idea: ["**One pass, then recurse on n − 1.** Stop early when a pass makes no swaps."],
      code: `def recursive_bubble_sort(nums: list[int]) -> list[int]:
    def sort(n: int) -> None:
        if n <= 1:
            return
        swapped = False
        for i in range(n - 1):  # one pass: the largest of nums[:n] ends at n - 1
            if nums[i] > nums[i + 1]:
                nums[i], nums[i + 1] = nums[i + 1], nums[i]
                swapped = True
        if swapped:  # no swaps means already sorted
            sort(n - 1)

    sort(len(nums))
    return nums
`,
      time: "O(n²), O(n) if already sorted",
      space: "O(n) call stack",
      why: "Shows how any loop can become recursion: the loop variable turns into the argument.",
    },
  ],
  vizInput: "[5, 1, 4, 2, 8]",
};

export default content;
