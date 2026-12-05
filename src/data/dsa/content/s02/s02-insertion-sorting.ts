import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s02-insertion-sorting",
  story: "Sorting a hand of cards: you pick up one card at a time and slide it into the right spot among the cards you already hold.",
  task: [
    "Given a list of integers `nums`, sort it in ascending order using **insertion sort**, and return it.",
    "Insertion sort: grow a sorted part at the front. Take the next item and shift larger sorted items right until its spot opens up. Implement the algorithm yourself: don't call `sorted()` or `.sort()`.",
  ],
  examples: [
    { input: "nums = [5, 2, 9, 1, 5]", output: "[1, 2, 5, 5, 9]", why: "Duplicates stay next to each other." },
    { input: "nums = [3, -1, 0]", output: "[-1, 0, 3]", why: "Negatives sort before zero." },
    { input: "nums = []", output: "[]", why: "Nothing to sort." },
  ],
  constraints: ["0 ≤ len(nums) ≤ 1000"],
  starter: `def insertion_sort(nums: list[int]) -> list[int]:
    # Insert each item into the sorted part on its left.
    pass
`,
  judge: {
    mode: "exact",
    fn: "insertion_sort",
    complexity: "O(n²)",
    reference: `def insertion_sort(nums: list[int]) -> list[int]:
    for i in range(1, len(nums)):
        item = nums[i]
        j = i - 1
        while j >= 0 and nums[j] > item:
            nums[j + 1] = nums[j]
            j -= 1
        nums[j + 1] = item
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
    "Everything left of `i` is already sorted. Where does `nums[i]` belong in it?",
    "Hold `item = nums[i]`. Shift each bigger item one place right, moving left, then drop `item` into the gap.",
    "for i in 1..n-1:\n    item = nums[i]; j = i - 1\n    while j >= 0 and nums[j] > item:\n        nums[j+1] = nums[j]; j -= 1\n    nums[j+1] = item\nreturn nums",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Build a new sorted list, scanning it from the start to find where each item goes and inserting it there."],
      code: `def insertion_sort(nums: list[int]) -> list[int]:
    result = []
    for x in nums:
        pos = 0
        while pos < len(result) and result[pos] <= x:
            pos += 1
        result.insert(pos, x)
    return result
`,
      time: "O(n²)",
      space: "O(n) for the second list",
    },
    {
      name: "Optimal",
      idea: ["**In place:** hold the current item, shift bigger items one step right, and drop it into the gap.", "On nearly sorted data each item moves only a little, so it's very fast. That's why real sorting libraries use it for small chunks."],
      code: `def insertion_sort(nums: list[int]) -> list[int]:
    for i in range(1, len(nums)):
        item = nums[i]
        j = i - 1
        while j >= 0 and nums[j] > item:
            nums[j + 1] = nums[j]
            j -= 1
        nums[j + 1] = item
    return nums
`,
      time: "O(n²) worst case, O(n) on sorted input",
      space: "O(1)",
      why: "No second list, and it adapts to input that's already almost in order.",
    },
  ],
  vizInput: "[5, 2, 9, 1]",
};

export default content;
