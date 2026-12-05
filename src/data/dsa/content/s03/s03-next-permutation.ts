import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-next-permutation",
  story: "A combination lock's settings listed in dictionary order: given the current setting, find the very next one.",
  task: [
    "Rearrange `nums` **in place** into the next permutation in lexicographic (dictionary) order. Return nothing.",
    "If `nums` is already the largest arrangement (sorted descending), rearrange it into the smallest (sorted ascending).",
  ],
  examples: [
    { input: "nums = [1, 2, 3]", output: "[1, 3, 2]", why: "The next arrangement is [1, 3, 2]." },
    { input: "nums = [3, 2, 1]", output: "[1, 2, 3]", why: "The last arrangement wraps round to [1, 2, 3]." },
    { input: "nums = [1, 1, 5]", output: "[1, 5, 1]", why: "The next is [1, 5, 1]." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁵", "0 ≤ nums[i] ≤ 100"],
  starter: `def next_permutation(nums: list[int]) -> None:
    # Turn nums into the next arrangement in dictionary order, in place.
    pass
`,
  judge: {
    mode: "inplace",
    fn: "next_permutation",
    arg: 0,
    complexity: "O(n)",
    reference: `def next_permutation(nums: list[int]) -> None:
    i = len(nums) - 2
    while i >= 0 and nums[i] >= nums[i + 1]:
        i -= 1
    if i >= 0:
        j = len(nums) - 1
        while nums[j] <= nums[i]:
            j -= 1
        nums[i], nums[j] = nums[j], nums[i]
    lo, hi = i + 1, len(nums) - 1
    while lo < hi:
        nums[lo], nums[hi] = nums[hi], nums[lo]
        lo += 1
        hi -= 1
`,
    tests: [
      { args: "[1, 2, 3]", visible: true, note: "example 1" },
      { args: "[3, 2, 1]", visible: true, note: "example 2 – wraps around" },
      { args: "[1, 1, 5]", visible: true, note: "example 3 – duplicates" },
      { args: "[1]", note: "one number" },
      { args: "[1, 3, 2]", note: "the pivot is the first number" },
      { args: "[2, 3, 1]", note: "middle case" },
      { args: "[1, 5, 8, 4, 7, 6, 5, 3, 1]", note: "a long descending tail" },
      { args: "[5, 5, 5]", note: "all equal" },
      { gen: "args = ([random.randint(0, 100) for _ in range(10**5)],)", large: true, note: "100,000 numbers" },
      { gen: "args = (list(range(10**5, 0, -1)),)", large: true, note: "100,000 numbers, the last permutation" },
    ],
  },
  hints: [
    "Look at the end of the list. The longest descending tail is already at its 'largest'; the change must happen just before it.",
    "Find the rightmost `i` with `nums[i] < nums[i+1]` (the pivot). Swap it with the smallest tail value that's bigger than it (scanning from the right), then reverse the tail.",
    "i = rightmost index with nums[i] < nums[i+1]\nif i exists:\n    j = rightmost index with nums[j] > nums[i]\n    swap nums[i], nums[j]\nreverse nums[i+1:]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Walk through every arrangement in dictionary order (`permutations` of the sorted list yields them that way) and stop at the first one bigger than the current list.", "There are n! arrangements: fine for 3 items, impossible for 10⁵."],
      code: `from itertools import permutations


def next_permutation(nums: list[int]) -> None:
    current = tuple(nums)
    for p in permutations(sorted(nums)):
        if p > current:
            nums[:] = p
            return
    nums.sort()
`,
      time: "O(n! · n)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["1. **Pivot:** scan from the right for the first `nums[i] < nums[i+1]`. Everything after `i` is descending.", "2. **Swap** `nums[i]` with the rightmost value bigger than it: the smallest possible increase.", "3. **Reverse** the tail, which is still descending, so it becomes its smallest arrangement. No pivot means the whole list is descending: reversing it wraps round."],
      code: `def next_permutation(nums: list[int]) -> None:
    i = len(nums) - 2
    while i >= 0 and nums[i] >= nums[i + 1]:
        i -= 1
    if i >= 0:
        j = len(nums) - 1
        while nums[j] <= nums[i]:
            j -= 1
        nums[i], nums[j] = nums[j], nums[i]
    lo, hi = i + 1, len(nums) - 1
    while lo < hi:
        nums[lo], nums[hi] = nums[hi], nums[lo]
        lo += 1
        hi -= 1
`,
      time: "O(n)",
      space: "O(1)",
      why: "Three linear scans in place, from n! to n.",
    },
  ],
  vizInput: "[1, 3, 2]",
};

export default content;
