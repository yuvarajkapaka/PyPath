import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s15-sort-a-k-sorted-array",
  story: "Parcels arrive at a depot almost in order: each one is at most k places from where it belongs. Line them up properly.",
  task: [
    "Every item of `nums` is at most `k` positions away from its place in sorted order. Return `nums` sorted, faster than a full sort when k is small.",
  ],
  examples: [
    { input: "nums = [6, 5, 3, 2, 8, 10, 9], k = 3", output: "[2, 3, 5, 6, 8, 9, 10]", why: "2 is 3 places from the front, 9 is one place from its spot." },
    { input: "nums = [2, 1, 4, 3], k = 1", output: "[1, 2, 3, 4]", why: "Neighbours swap." },
    { input: "nums = [1, 2, 3], k = 0", output: "[1, 2, 3]", why: "Already sorted." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "0 ≤ k < n"],
  starter: `def sort_k_sorted(nums: list[int], k: int) -> list[int]:
    # Return nums sorted, using the fact that items are at most k places off.
    pass
`,
  judge: {
    mode: "exact",
    fn: "sort_k_sorted",
    complexity: "O(n log k)",
    reference: `def sort_k_sorted(nums: list[int], k: int) -> list[int]:
    heap = nums[:k + 1]  # the smallest item must be among the first k + 1
    heapq.heapify(heap)
    out = []
    for x in nums[k + 1:]:
        out.append(heapq.heappushpop(heap, x))  # push x, pop the smallest
    while heap:
        out.append(heapq.heappop(heap))
    return out
`,
    tests: [
      { args: "[6, 5, 3, 2, 8, 10, 9], 3", visible: true, note: "example 1" },
      { args: "[2, 1, 4, 3], 1", visible: true, note: "example 2" },
      { args: "[1, 2, 3], 0", visible: true, note: "example 3 – k = 0" },
      { args: "[5], 0", note: "one item" },
      { args: "[3, 2, 1], 2", note: "fully reversed, k = n − 1" },
      { args: "[1, 1, 0, 0], 2", note: "duplicates" },
      { args: "[10, 9, 8, 7, 4, 70, 60, 50], 4", note: "k = 4" },
      { args: "[-1, -3, -2], 1", note: "negatives" },
      { gen: "nums = list(range(10**5))\nfor i in range(0, 10**5 - 3, 4):\n    nums[i], nums[i + 3] = nums[i + 3], nums[i]\nargs = (nums, 3)", large: true, note: "100,000 items, k = 3" },
      { gen: "nums = list(range(10**5))\nfor s in range(0, 10**5, 50):\n    nums[s:s + 50] = nums[s:s + 50][::-1]\nargs = (nums, 49)", large: true, note: "100,000 items, k = 49" },
    ],
  },
  hints: [
    "Which items could be the smallest one overall?",
    "The smallest item is somewhere in the first k + 1 positions. Keep a min-heap of k + 1 items: pop the smallest into the answer and push the next item.",
    "heap = first k + 1 items (heapify)\nfor x in the rest: out.append(heappushpop(heap, x))\nthen pop everything left",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Ignore the hint and sort."],
      code: `def sort_k_sorted(nums: list[int], k: int) -> list[int]:
    return sorted(nums)
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "Correct, and in Python very fast in practice. The heap version shows the idea interviewers want.",
    },
    {
      name: "Better",
      idea: ["**Insertion sort.** Each item moves at most k places, so the inner loop is short."],
      code: `def sort_k_sorted(nums: list[int], k: int) -> list[int]:
    for i in range(1, len(nums)):
        x = nums[i]
        j = i - 1
        while j >= 0 and nums[j] > x:
            nums[j + 1] = nums[j]
            j -= 1
        nums[j + 1] = x
    return nums
`,
      time: "O(n · k)",
      space: "O(1)",
      why: "Great for tiny k, slower as k grows.",
    },
    {
      name: "Optimal",
      idea: ["**Min-heap of size k + 1.** The next item of the answer is always the smallest in the window."],
      code: `def sort_k_sorted(nums: list[int], k: int) -> list[int]:
    heap = nums[:k + 1]  # the smallest item must be among the first k + 1
    heapq.heapify(heap)
    out = []
    for x in nums[k + 1:]:
        out.append(heapq.heappushpop(heap, x))  # push x, pop the smallest
    while heap:
        out.append(heapq.heappop(heap))
    return out
`,
      time: "O(n log k)",
      space: "O(k)",
      why: "Uses the 'at most k away' promise directly.",
    },
  ],
  vizInput: "[6, 5, 3, 2, 8, 10, 9], 3",
};

export default content;
