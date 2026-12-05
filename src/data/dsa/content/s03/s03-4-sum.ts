import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-4-sum",
  story: "Four investors each pick a project so that the gains and losses add up to exactly the target.",
  task: [
    "Given a list `nums` and a `target`, return every **unique** quadruplet `[a, b, c, d]` of values from different positions with `a + b + c + d == target`.",
    "The order of the quadruplets, and of the numbers inside each, doesn't matter.",
  ],
  examples: [
    { input: "nums = [1, 0, -1, 0, -2, 2], target = 0", output: "[[-2, -1, 1, 2], [-2, 0, 0, 2], [-1, 0, 0, 1]]", why: "Three quadruplets sum to 0." },
    { input: "nums = [2, 2, 2, 2, 2], target = 8", output: "[[2, 2, 2, 2]]", why: "Only one unique quadruplet." },
    { input: "nums = [1, 2, 3], target = 6", output: "[]", why: "Fewer than four numbers." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 200", "-10⁹ ≤ nums[i], target ≤ 10⁹"],
  starter: `def four_sum(nums: list[int], target: int) -> list[list[int]]:
    # Return all unique quadruplets that sum to target.
    pass
`,
  judge: {
    mode: "unordered-nested",
    fn: "four_sum",
    complexity: "O(n³)",
    reference: `def four_sum(nums: list[int], target: int) -> list[list[int]]:
    nums = sorted(nums)
    n = len(nums)
    out = []
    for i in range(n - 3):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        for j in range(i + 1, n - 2):
            if j > i + 1 and nums[j] == nums[j - 1]:
                continue
            lo, hi = j + 1, n - 1
            while lo < hi:
                s = nums[i] + nums[j] + nums[lo] + nums[hi]
                if s < target:
                    lo += 1
                elif s > target:
                    hi -= 1
                else:
                    out.append([nums[i], nums[j], nums[lo], nums[hi]])
                    lo += 1
                    hi -= 1
                    while lo < hi and nums[lo] == nums[lo - 1]:
                        lo += 1
    return out
`,
    tests: [
      { args: "[1, 0, -1, 0, -2, 2], 0", visible: true, note: "example 1" },
      { args: "[2, 2, 2, 2, 2], 8", visible: true, note: "example 2 – all equal" },
      { args: "[1, 2, 3], 6", visible: true, note: "example 3 – too short" },
      { args: "[1, 2, 3, 4], 10", note: "exactly four numbers" },
      { args: "[0, 0, 0, 0], 1", note: "no answer" },
      { args: "[-3, -1, 0, 2, 4, 5], 2", note: "mixed signs" },
      { args: "[10**9, 10**9, 10**9, 10**9], 4 * 10**9", note: "sums beyond 32 bits" },
      { gen: "args = ([random.randint(-50, 50) for _ in range(200)], 7)", large: true, note: "200 numbers, many answers" },
      { gen: "args = ([random.randint(-10**9, 10**9) for _ in range(200)], 12345)", large: true, note: "200 spread-out numbers" },
    ],
  },
  hints: [
    "It's 3 Sum with one more fixed number.",
    "Sort. Fix `i` and `j` with two loops (skipping duplicates), then two pointers for the last two numbers.",
    "sort\nfor i: (skip dups)\n    for j > i: (skip dups)\n        lo, hi = j+1, n-1\n        squeeze lo/hi towards target - nums[i] - nums[j], skipping dups after a match",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Four nested loops over positions, with a set of sorted tuples to remove duplicates."],
      code: `def four_sum(nums: list[int], target: int) -> list[list[int]]:
    n = len(nums)
    found = set()
    for a in range(n):
        for b in range(a + 1, n):
            for c in range(b + 1, n):
                for d in range(c + 1, n):
                    if nums[a] + nums[b] + nums[c] + nums[d] == target:
                        found.add(tuple(sorted((nums[a], nums[b], nums[c], nums[d]))))
    return [list(t) for t in found]
`,
      time: "O(n⁴)",
      space: "O(answers)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["Three loops, plus a set lookup for the fourth number."],
      code: `def four_sum(nums: list[int], target: int) -> list[list[int]]:
    n = len(nums)
    found = set()
    for a in range(n):
        for b in range(a + 1, n):
            seen = set()
            for c in range(b + 1, n):
                d = target - nums[a] - nums[b] - nums[c]
                if d in seen:
                    found.add(tuple(sorted((nums[a], nums[b], nums[c], d))))
                seen.add(nums[c])
    return [list(t) for t in found]
`,
      time: "O(n³)",
      space: "O(n) plus the answers",
      why: "Hashing replaces the innermost loop.",
    },
    {
      name: "Optimal",
      idea: ["**Sort + two fixed numbers + two pointers.** Same idea as 3 Sum, one level deeper. Duplicate skipping at every level keeps the answers unique without a set."],
      code: `def four_sum(nums: list[int], target: int) -> list[list[int]]:
    nums = sorted(nums)
    n = len(nums)
    out = []
    for i in range(n - 3):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        for j in range(i + 1, n - 2):
            if j > i + 1 and nums[j] == nums[j - 1]:
                continue
            lo, hi = j + 1, n - 1
            while lo < hi:
                s = nums[i] + nums[j] + nums[lo] + nums[hi]
                if s < target:
                    lo += 1
                elif s > target:
                    hi -= 1
                else:
                    out.append([nums[i], nums[j], nums[lo], nums[hi]])
                    lo += 1
                    hi -= 1
                    while lo < hi and nums[lo] == nums[lo - 1]:
                        lo += 1
    return out
`,
      time: "O(n³)",
      space: "O(1) extra besides sorting and the answer",
      why: "Same complexity as hashing, with less memory and a smaller constant.",
    },
  ],
  vizInput: "[1, 0, -1, 0, -2, 2], 0",
};

export default content;
