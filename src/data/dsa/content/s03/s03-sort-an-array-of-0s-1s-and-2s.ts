import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-sort-an-array-of-0s-1s-and-2s",
  story: "Sorting a basket of red, white and blue balls into three groups, in one pass, without a second basket.",
  task: [
    "Given a list `nums` containing only `0`, `1` and `2`, sort it **in place** so all 0s come first, then 1s, then 2s. Return nothing.",
    "Don't use a library sort.",
  ],
  examples: [
    { input: "nums = [2, 0, 2, 1, 1, 0]", output: "[0, 0, 1, 1, 2, 2]", why: "nums becomes [0, 0, 1, 1, 2, 2]." },
    { input: "nums = [2, 0, 1]", output: "[0, 1, 2]", why: "nums becomes [0, 1, 2]." },
    { input: "nums = [1]", output: "[1]", why: "Nothing to do." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁶"],
  starter: `def sort_colors(nums: list[int]) -> None:
    # Sort the 0s, 1s and 2s in place in one pass.
    pass
`,
  judge: {
    mode: "inplace",
    fn: "sort_colors",
    arg: 0,
    complexity: "O(n)",
    reference: `def sort_colors(nums: list[int]) -> None:
    low, mid, high = 0, 0, len(nums) - 1
    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1
            mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1
`,
    tests: [
      { args: "[2, 0, 2, 1, 1, 0]", visible: true, note: "example 1" },
      { args: "[2, 0, 1]", visible: true, note: "example 2" },
      { args: "[1]", visible: true, note: "example 3" },
      { args: "[0, 0, 0]", note: "all zeros" },
      { args: "[2, 2, 1, 1]", note: "no zeros" },
      { args: "[0, 1, 2]", note: "already sorted" },
      { args: "[2, 1, 0]", note: "reverse sorted" },
      { gen: "args = ([random.randint(0, 2) for _ in range(10**6)],)", large: true, note: "a million balls" },
    ],
  },
  hints: [
    "Counting how many 0s, 1s and 2s, then rewriting, takes two passes. Can you do one?",
    "**Dutch national flag:** three pointers. Everything before `low` is 0, everything after `high` is 2, and `mid` scans the unknown part in between.",
    "low = mid = 0; high = n - 1\nwhile mid <= high:\n    0 → swap(low, mid); low += 1; mid += 1\n    1 → mid += 1\n    2 → swap(mid, high); high -= 1   (don't move mid)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Sort the list (copying the sorted result back)."],
      code: `def sort_colors(nums: list[int]) -> None:
    nums[:] = sorted(nums)
`,
      time: "O(n log n)",
      space: "O(n)",
    },
    {
      name: "Better",
      idea: ["Count the 0s, 1s and 2s, then overwrite the list."],
      code: `def sort_colors(nums: list[int]) -> None:
    counts = [0, 0, 0]
    for x in nums:
        counts[x] += 1
    i = 0
    for value in range(3):
        for _ in range(counts[value]):
            nums[i] = value
            i += 1
`,
      time: "O(n), two passes",
      space: "O(1)",
      why: "Linear time without comparisons.",
    },
    {
      name: "Optimal",
      idea: ["**Dutch national flag (three pointers).** 0s are swapped to the front, 2s to the back, and 1s stay in the middle.", "After swapping a 2 to the back, don't move `mid`: the item swapped in hasn't been checked yet."],
      code: `def sort_colors(nums: list[int]) -> None:
    low, mid, high = 0, 0, len(nums) - 1
    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1
            mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1
`,
      time: "O(n), one pass",
      space: "O(1)",
      why: "A single pass. The three-way partition also powers quick sort's duplicate handling.",
    },
  ],
  vizInput: "[2, 0, 2, 1, 1, 0]",
};

export default content;
