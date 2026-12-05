import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s15-convert-min-heap-to-max-heap",
  story: "The waiting room switches rules: now the least urgent patient is called first. Reorganise the queue.",
  task: [
    "`nums` is a min-heap. Rearrange it into a valid **max-heap** and return it. Any valid max-heap of the same values is accepted.",
  ],
  examples: [
    { input: "nums = [3, 5, 9, 6, 8, 20, 10, 12, 18, 9]", output: "[20, 18, 10, 12, 9, 9, 3, 5, 6, 8]", why: "One valid max-heap is shown." },
    { input: "nums = [1, 2]", output: "[2, 1]", why: "Two items: [2, 1]." },
    { input: "nums = [7]", output: "[7]", why: "One item: [7]." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵"],
  starter: `def min_to_max_heap(nums: list[int]) -> list[int]:
    # Turn the min-heap into a max-heap and return it.
    pass
`,
  judge: {
    mode: "custom",
    fn: "min_to_max_heap",
    complexity: "O(n)",
    checker: `def check(args, result, expected):
    if not isinstance(result, list):
        return "Return the list."
    if sorted(result) != sorted(expected):
        return "The list should hold exactly the expected values."
    for i in range(1, len(result)):
        p = (i - 1) // 2
        if result[p] < result[i]:
            return f"Not a max-heap: index {p} holds {result[p]} but its child at index {i} holds {result[i]}."
    return True
`,
    reference: `def min_to_max_heap(nums: list[int]) -> list[int]:
    n = len(nums)

    def sift_down(i: int) -> None:
        while True:
            big = i
            for c in (2 * i + 1, 2 * i + 2):
                if c < n and nums[c] > nums[big]:
                    big = c
            if big == i:
                return
            nums[i], nums[big] = nums[big], nums[i]
            i = big

    for i in range(n // 2 - 1, -1, -1):
        sift_down(i)
    return nums
`,
    tests: [
      { args: "[3, 5, 9, 6, 8, 20, 10, 12, 18, 9]", visible: true, note: "example 1" },
      { args: "[1, 2]", visible: true, note: "example 2" },
      { args: "[7]", visible: true, note: "example 3" },
      { args: "[1, 2, 3]", note: "three items" },
      { args: "[1, 1, 1]", note: "equal values" },
      { args: "[-5, -3, -4]", note: "negatives" },
      { args: "[0, 1, 2, 3, 4, 5, 6]", note: "sorted" },
      { gen: "v = [random.randint(0, 10**9) for _ in range(10**5)]\nheapq.heapify(v)\nargs = (v,)", large: true, note: "a 100,000-item min-heap" },
      { gen: "args = (list(range(10**5)),)", large: true, note: "100,000 sorted values" },
    ],
  },
  hints: [
    "The min-heap's order doesn't help much: just treat it as an unordered list.",
    "Build a max-heap bottom-up: sift down every parent from the last one to the root, moving towards the **larger** child.",
    "for i in range(n // 2 - 1, -1, -1):\n    sift_down towards the larger child\nreturn nums",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Sort in descending order (a list sorted from largest to smallest is a max-heap)."],
      code: `def min_to_max_heap(nums: list[int]) -> list[int]:
    nums.sort(reverse=True)
    return nums
`,
      time: "O(n log n)",
      space: "O(1)",
      why: "Does more ordering than needed.",
    },
    {
      name: "Optimal",
      idea: ["**Bottom-up max-heapify.** Same as building a heap, just with the comparison reversed."],
      code: `def min_to_max_heap(nums: list[int]) -> list[int]:
    n = len(nums)

    def sift_down(i: int) -> None:
        while True:
            big = i
            for c in (2 * i + 1, 2 * i + 2):
                if c < n and nums[c] > nums[big]:
                    big = c
            if big == i:
                return
            nums[i], nums[big] = nums[big], nums[i]
            i = big

    for i in range(n // 2 - 1, -1, -1):
        sift_down(i)
    return nums
`,
      time: "O(n)",
      space: "O(1)",
      why: "Linear.",
    },
  ],
  vizInput: "[3, 5, 9, 6, 8, 20, 10, 12, 18, 9]",
};

export default content;
