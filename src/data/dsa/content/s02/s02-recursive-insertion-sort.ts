import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s02-recursive-insertion-sort",
  story: "Sorting a hand of cards, where each new card is slipped into a hand that's already in order.",
  task: [
    "Sort `nums` in ascending order with **insertion sort written recursively**: sort the first n − 1 items by calling yourself, then slide the last item left into its place.",
    "Return the sorted list.",
  ],
  examples: [
    { input: "nums = [5, 2, 4, 6, 1, 3]", output: "[1, 2, 3, 4, 5, 6]", why: "Sort [5, 2, 4, 6, 1] first, then slide 3 in." },
    { input: "nums = [1, 2, 3]", output: "[1, 2, 3]", why: "Already sorted: nothing moves." },
    { input: "nums = [9, -1]", output: "[-1, 9]", why: "-1 slides past 9." },
  ],
  constraints: ["0 ≤ n ≤ 500", "−10⁹ ≤ nums[i] ≤ 10⁹"],
  starter: `def recursive_insertion_sort(nums: list[int]) -> list[int]:
    # Sort nums with recursive insertion sort and return it.
    pass
`,
  judge: {
    mode: "exact",
    fn: "recursive_insertion_sort",
    complexity: "O(n²)",
    reference: `def recursive_insertion_sort(nums: list[int]) -> list[int]:
    def sort(n: int) -> None:
        if n <= 1:
            return
        sort(n - 1)  # nums[:n - 1] is now sorted
        last = nums[n - 1]
        j = n - 2
        while j >= 0 and nums[j] > last:  # shift bigger items right
            nums[j + 1] = nums[j]
            j -= 1
        nums[j + 1] = last

    sort(len(nums))
    return nums
`,
    tests: [
      { args: "[5, 2, 4, 6, 1, 3]", visible: true, note: "example 1" },
      { args: "[1, 2, 3]", visible: true, note: "example 2 – sorted" },
      { args: "[9, -1]", visible: true, note: "example 3" },
      { args: "[]", note: "empty" },
      { args: "[4]", note: "one item" },
      { args: "[3, 3, 1, 1]", note: "duplicates" },
      { args: "[6, 5, 4, 3, 2, 1]", note: "reversed" },
      { args: "[0, -5, 5, -10, 10]", note: "negatives" },
      { gen: "args = ([random.randint(-10**9, 10**9) for _ in range(500)],)", large: true, note: "500 random values" },
      { gen: "args = (list(range(500, 0, -1)),)", large: true, note: "500 values in reverse" },
    ],
  },
  hints: [
    "If the first n − 1 items were already sorted, how would you place the last one?",
    "Recursively sort `nums[:n − 1]`, then shift bigger items one step right until the last item's place appears.",
    "def sort(n):\n    if n <= 1: return\n    sort(n - 1)\n    last = nums[n - 1]; j = n - 2\n    while j >= 0 and nums[j] > last: nums[j + 1] = nums[j]; j -= 1\n    nums[j + 1] = last",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["The loop version: for each index, slide its item left into the sorted part before it."],
      code: `def recursive_insertion_sort(nums: list[int]) -> list[int]:
    for i in range(1, len(nums)):
        x = nums[i]
        j = i - 1
        while j >= 0 and nums[j] > x:
            nums[j + 1] = nums[j]
            j -= 1
        nums[j + 1] = x
    return nums
`,
      time: "O(n²)",
      space: "O(1)",
      why: "Same steps in the same order; the recursion just runs them from the inside out.",
    },
    {
      name: "Optimal",
      idea: ["**Sort n − 1 items, then insert the last.** The recursion goes all the way down to one item, and each return inserts one more."],
      code: `def recursive_insertion_sort(nums: list[int]) -> list[int]:
    def sort(n: int) -> None:
        if n <= 1:
            return
        sort(n - 1)  # nums[:n - 1] is now sorted
        last = nums[n - 1]
        j = n - 2
        while j >= 0 and nums[j] > last:  # shift bigger items right
            nums[j + 1] = nums[j]
            j -= 1
        nums[j + 1] = last

    sort(len(nums))
    return nums
`,
      time: "O(n²), O(n) if nearly sorted",
      space: "O(n) call stack",
      why: "Fast on nearly sorted input, like the loop version.",
    },
  ],
  vizInput: "[5, 2, 4, 6, 1, 3]",
};

export default content;
