import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-3-sum",
  story: "Three friends split a bill so their shares balance out to zero: debts and credits cancel.",
  task: [
    "Given a list `nums`, return every **unique** triplet `[a, b, c]` of values from different positions with `a + b + c == 0`.",
    "The order of the triplets, and of numbers inside each triplet, doesn't matter. No duplicate triplets.",
  ],
  examples: [
    { input: "nums = [-1, 0, 1, 2, -1, -4]", output: "[[-1, -1, 2], [-1, 0, 1]]", why: "[-1, -1, 2] and [-1, 0, 1]." },
    { input: "nums = [0, 1, 1]", output: "[]", why: "No triplet sums to 0." },
    { input: "nums = [0, 0, 0, 0]", output: "[[0, 0, 0]]", why: "[0, 0, 0] once." },
  ],
  constraints: ["3 ≤ len(nums) ≤ 1500", "-10⁵ ≤ nums[i] ≤ 10⁵"],
  starter: `def three_sum(nums: list[int]) -> list[list[int]]:
    # Return all unique triplets that sum to 0.
    pass
`,
  judge: {
    mode: "unordered-nested",
    fn: "three_sum",
    complexity: "O(n²)",
    reference: `def three_sum(nums: list[int]) -> list[list[int]]:
    nums = sorted(nums)
    out = []
    n = len(nums)
    for i in range(n - 2):
        if nums[i] > 0:
            break
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        lo, hi = i + 1, n - 1
        while lo < hi:
            s = nums[i] + nums[lo] + nums[hi]
            if s < 0:
                lo += 1
            elif s > 0:
                hi -= 1
            else:
                out.append([nums[i], nums[lo], nums[hi]])
                lo += 1
                hi -= 1
                while lo < hi and nums[lo] == nums[lo - 1]:
                    lo += 1
    return out
`,
    tests: [
      { args: "[-1, 0, 1, 2, -1, -4]", visible: true, note: "example 1" },
      { args: "[0, 1, 1]", visible: true, note: "example 2 – none" },
      { args: "[0, 0, 0, 0]", visible: true, note: "example 3 – zeros" },
      { args: "[-2, 0, 1, 1, 2]", note: "two triplets" },
      { args: "[1, 2, -3]", note: "exactly three numbers" },
      { args: "[-1, -1, -1, 2, 2]", note: "repeats" },
      { args: "[3, -2, 1, 0]", note: "no zero sum" },
      { gen: "args = ([random.randint(-1000, 1000) for _ in range(1500)],)", large: true, note: "1500 numbers, many triplets" },
      { gen: "args = ([random.randint(-10**5, 10**5) for _ in range(1500)],)", large: true, note: "1500 spread-out numbers" },
    ],
  },
  hints: [
    "Fix the first number. Now you need two numbers that sum to its negative: that's Two Sum.",
    "Sort first. For each `i`, run two pointers on the part to its right. Skip equal neighbours (for `i` and after each match) to avoid duplicate triplets.",
    "sort nums\nfor i in 0..n-3:\n    skip if nums[i] == nums[i-1]\n    lo, hi = i+1, n-1\n    while lo < hi:\n        s = nums[i] + nums[lo] + nums[hi]\n        s < 0: lo += 1;  s > 0: hi -= 1\n        s == 0: record; move both; skip duplicate lo values",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every triple of positions; store each sorted triplet in a set to remove duplicates."],
      code: `def three_sum(nums: list[int]) -> list[list[int]]:
    found = set()
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                if nums[i] + nums[j] + nums[k] == 0:
                    found.add(tuple(sorted((nums[i], nums[j], nums[k]))))
    return [list(t) for t in found]
`,
      time: "O(n³)",
      space: "O(number of triplets)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["Fix `i`; for each `j` after it, look up the third value in a set of the numbers between them."],
      code: `def three_sum(nums: list[int]) -> list[list[int]]:
    found = set()
    for i in range(len(nums)):
        seen = set()
        for j in range(i + 1, len(nums)):
            third = -(nums[i] + nums[j])
            if third in seen:
                found.add(tuple(sorted((nums[i], nums[j], third))))
            seen.add(nums[j])
    return [list(t) for t in found]
`,
      time: "O(n²)",
      space: "O(n) for the set, plus the answers",
      why: "Hashing removes one loop.",
    },
    {
      name: "Optimal",
      idea: ["**Sort + two pointers.** After sorting, for each first number, squeeze two pointers inward: too small → move `lo` right, too big → move `hi` left.", "Sorted order also makes duplicates adjacent, so skipping them is easy and no set is needed. Stop once `nums[i] > 0`."],
      code: `def three_sum(nums: list[int]) -> list[list[int]]:
    nums = sorted(nums)
    out = []
    n = len(nums)
    for i in range(n - 2):
        if nums[i] > 0:
            break
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        lo, hi = i + 1, n - 1
        while lo < hi:
            s = nums[i] + nums[lo] + nums[hi]
            if s < 0:
                lo += 1
            elif s > 0:
                hi -= 1
            else:
                out.append([nums[i], nums[lo], nums[hi]])
                lo += 1
                hi -= 1
                while lo < hi and nums[lo] == nums[lo - 1]:
                    lo += 1
    return out
`,
      time: "O(n²)",
      space: "O(1) extra besides sorting and the answer",
      why: "Same O(n²) as hashing, but faster in practice and with no extra sets.",
    },
  ],
  vizInput: "[-1, 0, 1, 2, -1, -4]",
};

export default content;
