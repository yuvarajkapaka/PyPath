import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s15-heapify-algorithm",
  story: "One patient's urgency changes in the waiting-room queue. Fix their place without re-sorting everyone.",
  task: [
    "`nums` is a valid **min-heap**. Set `nums[ind] = val`, then restore the heap property (moving that item up or down as needed) and return `nums`. Any valid min-heap of the right values is accepted.",
  ],
  examples: [
    { input: "nums = [1, 4, 5, 5, 7, 6], ind = 5, val = 2", output: "[1, 4, 2, 5, 7, 5]", why: "2 moves up past 5: [1, 4, 2, 5, 7, 5]." },
    { input: "nums = [2, 10, 15, 20], ind = 0, val = 25", output: "[10, 20, 15, 25]", why: "It sinks: [10, 20, 15, 25]." },
    { input: "nums = [3], ind = 0, val = 9", output: "[9]", why: "One item: [9]." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "0 ≤ ind < n"],
  starter: `def heapify_at(nums: list[int], ind: int, val: int) -> list[int]:
    # Set nums[ind] = val, fix the min-heap and return nums.
    pass
`,
  judge: {
    mode: "custom",
    fn: "heapify_at",
    complexity: "O(log n)",
    checker: `def check(args, result, expected):
    if not isinstance(result, list):
        return "Return the list."
    if sorted(result) != sorted(expected):
        return "The list should hold exactly the expected values."
    for i in range(1, len(result)):
        p = (i - 1) // 2
        if result[p] > result[i]:
            return f"Not a min-heap: index {p} holds {result[p]} but its child at index {i} holds {result[i]}."
    return True
`,
    reference: `def heapify_at(nums: list[int], ind: int, val: int) -> list[int]:
    n = len(nums)
    nums[ind] = val
    i = ind
    while i > 0 and nums[(i - 1) // 2] > nums[i]:  # sift up
        p = (i - 1) // 2
        nums[i], nums[p] = nums[p], nums[i]
        i = p
    while True:  # sift down
        small = i
        for c in (2 * i + 1, 2 * i + 2):
            if c < n and nums[c] < nums[small]:
                small = c
        if small == i:
            return nums
        nums[i], nums[small] = nums[small], nums[i]
        i = small
`,
    tests: [
      { args: "[1, 4, 5, 5, 7, 6], 5, 2", visible: true, note: "example 1 – moves up" },
      { args: "[2, 10, 15, 20], 0, 25", visible: true, note: "example 2 – moves down" },
      { args: "[3], 0, 9", visible: true, note: "example 3" },
      { args: "[1, 2, 3], 1, 2", note: "same value" },
      { args: "[1, 2, 3, 4, 5, 6, 7], 6, 0", note: "a leaf becomes the minimum" },
      { args: "[1, 2, 3, 4, 5, 6, 7], 0, 100", note: "the root becomes the maximum" },
      { args: "[5, 5, 5, 5], 2, 4", note: "duplicates" },
      { gen: "nums = sorted(random.randint(0, 10**9) for _ in range(10**5))\nargs = (nums, 10**5 - 1, -1)", large: true, note: "100,000 items, the last becomes the minimum" },
      { gen: "nums = list(range(10**5))\nheapq.heapify(nums)\nargs = (nums, 0, 10**9)", large: true, note: "100,000 items, the root becomes the maximum" },
    ],
  },
  hints: [
    "Only one item changed. If it got smaller it might need to go up; if bigger, down.",
    "Sift up while it's smaller than its parent; then sift down while a child is smaller (swap with the smaller child).",
    "nums[ind] = val\nwhile parent > nums[i]: swap with the parent\nwhile a child is smaller: swap with the smallest child\nreturn nums",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Change the value and rebuild the whole heap (here, by sorting: a sorted list is a valid min-heap)."],
      code: `def heapify_at(nums: list[int], ind: int, val: int) -> list[int]:
    nums[ind] = val
    nums.sort()
    return nums
`,
      time: "O(n log n)",
      space: "O(1)",
      why: "Throws away the existing order.",
    },
    {
      name: "Optimal",
      idea: ["**Sift up or sift down from the changed index.** At most one path from that index to the root or to a leaf is touched."],
      code: `def heapify_at(nums: list[int], ind: int, val: int) -> list[int]:
    n = len(nums)
    nums[ind] = val
    i = ind
    while i > 0 and nums[(i - 1) // 2] > nums[i]:  # sift up
        p = (i - 1) // 2
        nums[i], nums[p] = nums[p], nums[i]
        i = p
    while True:  # sift down
        small = i
        for c in (2 * i + 1, 2 * i + 2):
            if c < n and nums[c] < nums[small]:
                small = c
        if small == i:
            return nums
        nums[i], nums[small] = nums[small], nums[i]
        i = small
`,
      time: "O(log n)",
      space: "O(1)",
      why: "The building block of every heap operation.",
    },
  ],
  vizInput: "[1, 4, 5, 5, 7, 6], 5, 2",
};

export default content;
