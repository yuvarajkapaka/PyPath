import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-left-rotate-array-by-k-places",
  story: "A rotating restaurant at the top of a tower: after k turns of the floor, who's sitting where?",
  task: [
    "Given a list `nums` and an integer `k ≥ 0`, rotate the list **left by k places, in place**. Return nothing.",
    "`k` can be bigger than the length: rotating by `len(nums)` changes nothing.",
  ],
  examples: [
    { input: "nums = [1, 2, 3, 4, 5, 6, 7], k = 3", output: "[4, 5, 6, 7, 1, 2, 3]", why: "nums becomes [4, 5, 6, 7, 1, 2, 3]." },
    { input: "nums = [1, 2, 3], k = 4", output: "[2, 3, 1]", why: "Rotating by 4 is the same as rotating by 1." },
    { input: "nums = [5, 6], k = 0", output: "[5, 6]", why: "No rotation." },
  ],
  constraints: ["0 ≤ len(nums) ≤ 10⁵", "0 ≤ k ≤ 10⁹"],
  starter: `def rotate_left(nums: list[int], k: int) -> None:
    # Rotate nums left by k places, in place.
    pass
`,
  judge: {
    mode: "inplace",
    fn: "rotate_left",
    arg: 0,
    complexity: "O(n)",
    reference: `def rotate_left(nums: list[int], k: int) -> None:
    n = len(nums)
    if n == 0:
        return
    k %= n

    def reverse(lo: int, hi: int) -> None:
        while lo < hi:
            nums[lo], nums[hi] = nums[hi], nums[lo]
            lo += 1
            hi -= 1

    reverse(0, k - 1)
    reverse(k, n - 1)
    reverse(0, n - 1)
`,
    tests: [
      { args: "[1, 2, 3, 4, 5, 6, 7], 3", visible: true, note: "example 1" },
      { args: "[1, 2, 3], 4", visible: true, note: "example 2 – k bigger than the length" },
      { args: "[5, 6], 0", visible: true, note: "example 3 – no rotation" },
      { args: "[], 5", note: "empty list" },
      { args: "[1], 100", note: "one item" },
      { args: "[1, 2, 3, 4], 4", note: "k equals the length" },
      { args: "[1, 2, 3, 4], 1", note: "rotate by one" },
      { args: "[1, 2, 3, 4, 5], 10**9", note: "huge k" },
      { gen: "args = ([random.randint(0, 10**9) for _ in range(10**5)], 50000)", large: true, note: "100,000 numbers, k = 50,000" },
    ],
  },
  hints: [
    "First shrink `k`: rotating by `k` and by `k % n` give the same result.",
    "Reversal trick: reverse the first `k` items, reverse the rest, then reverse the whole list.",
    "k %= n\nreverse nums[0..k-1]\nreverse nums[k..n-1]\nreverse nums[0..n-1]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Rotate by one place, k times."],
      code: `def rotate_left(nums: list[int], k: int) -> None:
    if not nums:
        return
    for _ in range(k % len(nums)):
        first = nums[0]
        for i in range(1, len(nums)):
            nums[i - 1] = nums[i]
        nums[-1] = first
`,
      time: "O(n · k): about 5 × 10⁹ steps for the big test",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["Copy the first `k` items aside, shift the rest left by `k`, then put the copied items at the end."],
      code: `def rotate_left(nums: list[int], k: int) -> None:
    n = len(nums)
    if n == 0:
        return
    k %= n
    temp = nums[:k]
    for i in range(k, n):
        nums[i - k] = nums[i]
    for i in range(k):
        nums[n - k + i] = temp[i]
`,
      time: "O(n)",
      space: "O(k) for the temporary copy",
      why: "Linear time, but it needs extra space.",
    },
    {
      name: "Optimal",
      idea: ["**Reversal algorithm.** Reverse the first k items, reverse the rest, then reverse everything.", "Example with k = 2: [1 2 3 4 5] → [2 1 | 5 4 3] → [3 4 5 1 2]."],
      code: `def rotate_left(nums: list[int], k: int) -> None:
    n = len(nums)
    if n == 0:
        return
    k %= n

    def reverse(lo: int, hi: int) -> None:
        while lo < hi:
            nums[lo], nums[hi] = nums[hi], nums[lo]
            lo += 1
            hi -= 1

    reverse(0, k - 1)
    reverse(k, n - 1)
    reverse(0, n - 1)
`,
      time: "O(n): each item is swapped about twice",
      space: "O(1)",
      why: "Linear time and no extra list. It's a neat trick worth remembering.",
    },
  ],
  vizInput: "[1, 2, 3, 4, 5], 2",
};

export default content;
