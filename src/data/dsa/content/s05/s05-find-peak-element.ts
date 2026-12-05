import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-find-peak-element",
  story: "Hiking a trail with an altitude log: find any summit, a point higher than the points on either side.",
  task: [
    "Given a list `nums` where neighbours are never equal, return the index of **any peak**: an item strictly greater than its neighbours. Treat the positions outside the list as −∞.",
    "Aim for O(log n). Any valid peak is accepted.",
  ],
  examples: [
    { input: "nums = [1, 2, 3, 1]", output: "2", why: "3 at index 2 is a peak." },
    { input: "nums = [1, 2, 1, 3, 5, 6, 4]", output: "5", why: "Index 1 or index 5: either is accepted." },
    { input: "nums = [3, 2, 1]", output: "0", why: "The first item: its left side counts as −∞." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁶", "nums[i] != nums[i + 1]"],
  starter: `def find_peak(nums: list[int]) -> int:
    # Return the index of any item bigger than both neighbours.
    pass
`,
  judge: {
    mode: "custom",
    fn: "find_peak",
    complexity: "O(log n)",
    checker: `def check(args, result, expected):
    nums = args[0]
    if not isinstance(result, int) or not 0 <= result < len(nums):
        return "return an index between 0 and len(nums) - 1"
    left = nums[result - 1] if result > 0 else float("-inf")
    right = nums[result + 1] if result + 1 < len(nums) else float("-inf")
    if nums[result] > left and nums[result] > right:
        return True
    return f"index {result} (value {nums[result]}) isn't bigger than both neighbours"
`,
    reference: `def find_peak(nums: list[int]) -> int:
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < nums[mid + 1]:
            lo = mid + 1
        else:
            hi = mid
    return lo
`,
    tests: [
      { args: "[1, 2, 3, 1]", visible: true, note: "example 1" },
      { args: "[1, 2, 1, 3, 5, 6, 4]", visible: true, note: "example 2 – two peaks" },
      { args: "[3, 2, 1]", visible: true, note: "example 3 – peak first" },
      { args: "[5]", note: "one item" },
      { args: "[1, 2]", note: "peak last" },
      { args: "[1, 3, 2, 4, 3]", note: "two peaks" },
      { args: "[-3, -1, -2]", note: "negatives" },
      { gen: "args = (list(range(10**6)),)", large: true, note: "a million increasing numbers" },
      { gen: "n = 10**6\np = random.randrange(n)\nargs = (list(range(p)) + list(range(n, p, -1)),)", large: true, note: "a million numbers, one mountain" },
    ],
  },
  hints: [
    "If `nums[mid] < nums[mid + 1]`, you're walking uphill. Is there definitely a peak ahead?",
    "Yes: keep climbing right and you either find a drop (a peak) or hit the end (also a peak, since outside is −∞). So go right when going uphill, else left (`mid` itself may be the peak).",
    "lo, hi = 0, n - 1\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if nums[mid] < nums[mid + 1]: lo = mid + 1\n    else: hi = mid\nreturn lo",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Scan for the first item bigger than the next one."],
      code: `def find_peak(nums: list[int]) -> int:
    for i in range(len(nums) - 1):
        if nums[i] > nums[i + 1]:
            return i
    return len(nums) - 1
`,
      time: "O(n)",
      space: "O(1)",
    },
    {
      name: "Optimal",
      idea: ["**Binary search on the slope.** You don't need a sorted list, just a guarantee that one side contains an answer. Uphill to the right means a peak lies to the right."],
      code: `def find_peak(nums: list[int]) -> int:
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < nums[mid + 1]:
            lo = mid + 1
        else:
            hi = mid
    return lo
`,
      time: "O(log n)",
      space: "O(1)",
      why: "Binary search works whenever you can rule out half the space.",
    },
  ],
  vizInput: "[1, 2, 1, 3, 5, 6, 4]",
};

export default content;
