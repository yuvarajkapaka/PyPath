import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-single-element-in-sorted-array",
  story: "Socks sorted in pairs along a drawer, but one sock lost its partner. Find it without checking every pair.",
  task: [
    "Given a sorted list where every value appears **exactly twice** except one value that appears once, return that single value in O(log n).",
  ],
  examples: [
    { input: "nums = [1, 1, 2, 3, 3, 4, 4, 8, 8]", output: "2", why: "2 has no partner." },
    { input: "nums = [3, 3, 7, 7, 10, 11, 11]", output: "10", why: "10." },
    { input: "nums = [5]", output: "5", why: "Just one item." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁶ (odd)", "sorted"],
  starter: `def single_non_duplicate(nums: list[int]) -> int:
    # Return the value that appears only once.
    pass
`,
  judge: {
    mode: "exact",
    fn: "single_non_duplicate",
    complexity: "O(log n)",
    reference: `def single_non_duplicate(nums: list[int]) -> int:
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if mid % 2 == 1:
            mid -= 1
        if nums[mid] == nums[mid + 1]:
            lo = mid + 2
        else:
            hi = mid
    return nums[lo]
`,
    tests: [
      { args: "[1, 1, 2, 3, 3, 4, 4, 8, 8]", visible: true, note: "example 1" },
      { args: "[3, 3, 7, 7, 10, 11, 11]", visible: true, note: "example 2" },
      { args: "[5]", visible: true, note: "example 3" },
      { args: "[1, 2, 2]", note: "single first" },
      { args: "[1, 1, 2]", note: "single last" },
      { args: "[-2, -2, 0, 4, 4]", note: "negatives" },
      { args: "[0, 0, 1, 1, 2, 2, 3]", note: "at the very end" },
      { gen: "n = 5 * 10**5\nv = [2 * i for i in range(n)]\ns = random.randrange(n)\nargs = (sorted(v + [x for i, x in enumerate(v) if i != s]),)", large: true, note: "a million numbers" },
    ],
  },
  hints: [
    "Before the single item, pairs start at even indexes. After it, they start at odd ones.",
    "Look at an even index `mid`. If `nums[mid] == nums[mid + 1]`, the pairs are still aligned, so the single is to the right (`lo = mid + 2`). Otherwise it's at `mid` or to the left (`hi = mid`).",
    "while lo < hi:\n    mid = (lo + hi) // 2; if mid is odd: mid -= 1\n    if nums[mid] == nums[mid+1]: lo = mid + 2\n    else: hi = mid\nreturn nums[lo]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["XOR everything: pairs cancel out and the single value is left."],
      code: `def single_non_duplicate(nums: list[int]) -> int:
    x = 0
    for v in nums:
        x ^= v
    return x
`,
      time: "O(n)",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["**Binary search on pair alignment.** The single value breaks the even/odd pattern of pair starts, so check whether `mid`'s pair is still aligned."],
      code: `def single_non_duplicate(nums: list[int]) -> int:
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if mid % 2 == 1:
            mid -= 1
        if nums[mid] == nums[mid + 1]:
            lo = mid + 2
        else:
            hi = mid
    return nums[lo]
`,
      time: "O(log n)",
      space: "O(1)",
      why: "It uses the sorted order, which the XOR trick ignores.",
    },
  ],
  vizInput: "[1, 1, 2, 3, 3, 4, 4, 8, 8]",
};

export default content;
