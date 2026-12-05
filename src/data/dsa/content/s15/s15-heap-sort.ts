import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s15-heap-sort",
  story: "Sorting a stack of exam scripts using only a priority pile: build it, then repeatedly take the top.",
  task: [
    "Sort `nums` in **ascending** order using heap sort (build a max-heap, then repeatedly move the maximum to the end), in place, and return it. Don't call `sorted` or `list.sort`.",
  ],
  examples: [
    { input: "nums = [4, 1, 3, 9, 7]", output: "[1, 3, 4, 7, 9]", why: "[1, 3, 4, 7, 9]." },
    { input: "nums = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]", output: "[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]", why: "Ascending." },
    { input: "nums = [2, 2, 1]", output: "[1, 2, 2]", why: "Duplicates: [1, 2, 2]." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵"],
  starter: `def heap_sort(nums: list[int]) -> list[int]:
    # Heap-sort nums ascending in place and return it.
    pass
`,
  judge: {
    mode: "exact",
    fn: "heap_sort",
    complexity: "O(n log n)",
    reference: `def heap_sort(nums: list[int]) -> list[int]:
    def sift_down(i: int, n: int) -> None:
        while True:
            big = i
            for c in (2 * i + 1, 2 * i + 2):
                if c < n and nums[c] > nums[big]:
                    big = c
            if big == i:
                return
            nums[i], nums[big] = nums[big], nums[i]
            i = big

    n = len(nums)
    for i in range(n // 2 - 1, -1, -1):  # build a max-heap
        sift_down(i, n)
    for end in range(n - 1, 0, -1):  # move the max to the end, shrink the heap
        nums[0], nums[end] = nums[end], nums[0]
        sift_down(0, end)
    return nums
`,
    tests: [
      { args: "[4, 1, 3, 9, 7]", visible: true, note: "example 1" },
      { args: "[10, 9, 8, 7, 6, 5, 4, 3, 2, 1]", visible: true, note: "example 2 – reversed" },
      { args: "[2, 2, 1]", visible: true, note: "example 3 – duplicates" },
      { args: "[5]", note: "one item" },
      { args: "[1, 2, 3]", note: "already sorted" },
      { args: "[-3, 0, -7, 5]", note: "negatives" },
      { args: "[0, 0, 0, 0]", note: "all equal" },
      { gen: "args = ([random.randint(-10**9, 10**9) for _ in range(10**5)],)", large: true, note: "100,000 random values" },
      { gen: "args = (list(range(10**5, 0, -1)),)", large: true, note: "100,000 reversed values" },
    ],
  },
  hints: [
    "A max-heap gives you the largest item. Where does the largest item belong in a sorted list?",
    "Build a max-heap in the list. Then, for `end` from n − 1 down to 1: swap the root (the max) with `nums[end]`, and sift the new root down within the first `end` items.",
    "build max-heap (sift down parents)\nfor end from n - 1 down to 1:\n    swap nums[0], nums[end]\n    sift_down(0, limit=end)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Selection sort: repeatedly find the minimum of the rest and swap it into place."],
      code: `def heap_sort(nums: list[int]) -> list[int]:
    n = len(nums)
    for i in range(n):
        m = min(range(i, n), key=nums.__getitem__)
        nums[i], nums[m] = nums[m], nums[i]
    return nums
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Heap sort.** Building the heap is O(n); each of the n extractions sifts down O(log n). In place, with no extra list.", "It's like selection sort, but a heap finds the next maximum in O(log n) instead of O(n)."],
      code: `def heap_sort(nums: list[int]) -> list[int]:
    def sift_down(i: int, n: int) -> None:
        while True:
            big = i
            for c in (2 * i + 1, 2 * i + 2):
                if c < n and nums[c] > nums[big]:
                    big = c
            if big == i:
                return
            nums[i], nums[big] = nums[big], nums[i]
            i = big

    n = len(nums)
    for i in range(n // 2 - 1, -1, -1):  # build a max-heap
        sift_down(i, n)
    for end in range(n - 1, 0, -1):  # move the max to the end, shrink the heap
        nums[0], nums[end] = nums[end], nums[0]
        sift_down(0, end)
    return nums
`,
      time: "O(n log n)",
      space: "O(1)",
      why: "Guaranteed O(n log n) with constant extra memory.",
    },
  ],
  vizInput: "[4, 1, 3, 9, 7]",
};

export default content;
