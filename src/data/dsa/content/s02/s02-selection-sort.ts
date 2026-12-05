import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s02-selection-sort",
  story: "Picking a football team: each round, the captain picks the best remaining player and puts them next in line.",
  task: [
    "Given a list of integers `nums`, sort it in ascending order using **selection sort**, and return it.",
    "Selection sort: find the smallest item in the unsorted part, swap it to the front of that part, then repeat on the rest. Implement the algorithm yourself: don't call `sorted()` or `.sort()`.",
  ],
  examples: [
    { input: "nums = [5, 2, 9, 1, 5]", output: "[1, 2, 5, 5, 9]", why: "Duplicates stay next to each other." },
    { input: "nums = [3, -1, 0]", output: "[-1, 0, 3]", why: "Negatives sort before zero." },
    { input: "nums = []", output: "[]", why: "Nothing to sort." },
  ],
  constraints: ["0 ≤ len(nums) ≤ 1000"],
  starter: `def selection_sort(nums: list[int]) -> list[int]:
    # Repeatedly select the smallest remaining item and swap it into place.
    pass
`,
  judge: {
    mode: "exact",
    fn: "selection_sort",
    complexity: "O(n²)",
    reference: `def selection_sort(nums: list[int]) -> list[int]:
    n = len(nums)
    for i in range(n - 1):
        smallest = i
        for j in range(i + 1, n):
            if nums[j] < nums[smallest]:
                smallest = j
        nums[i], nums[smallest] = nums[smallest], nums[i]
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
      { gen: "args = (list(range(1000, 0, -1)),)", note: "1000 numbers in reverse order" },
    ],
  },
  hints: [
    "After round 1 the smallest number should be at index 0. After round 2, the two smallest are at 0 and 1…",
    "For each `i`, scan `i..n-1` for the index of the smallest value, then swap it with `nums[i]`.",
    "for i in 0..n-2:\n    smallest = i\n    for j in i+1..n-1:\n        if nums[j] < nums[smallest]: smallest = j\n    swap nums[i], nums[smallest]\nreturn nums",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Build a new list: repeatedly find the minimum of what's left, remove it, and append it to the result.", "`remove` and `min` each scan the list, and it uses a second list."],
      code: `def selection_sort(nums: list[int]) -> list[int]:
    rest = nums[:]
    result = []
    while rest:
        smallest = min(rest)
        rest.remove(smallest)
        result.append(smallest)
    return result
`,
      time: "O(n²)",
      space: "O(n) for the copies",
    },
    {
      name: "Optimal",
      idea: ["**In-place selection sort.** The front of the list is the sorted part. Each round scans the unsorted part for its smallest item and swaps it to the boundary.", "It always does about n²/2 comparisons, even on sorted input, but at most n − 1 swaps. That's handy when writes are expensive."],
      code: `def selection_sort(nums: list[int]) -> list[int]:
    n = len(nums)
    for i in range(n - 1):
        smallest = i
        for j in range(i + 1, n):
            if nums[j] < nums[smallest]:
                smallest = j
        nums[i], nums[smallest] = nums[smallest], nums[i]
    return nums
`,
      time: "O(n²) in every case",
      space: "O(1)",
      why: "Same comparisons, but sorts in place with at most n − 1 swaps.",
    },
  ],
  vizInput: "[5, 2, 9, 1]",
};

export default content;
