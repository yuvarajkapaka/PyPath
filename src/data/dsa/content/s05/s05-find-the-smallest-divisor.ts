import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-find-the-smallest-divisor",
  story: "Splitting each pile of leaflets into bundles of at most d sheets, with a limit on the total number of bundles. How small can the bundles be?",
  task: [
    "Given a list of positive integers `nums` and a `threshold`, find the **smallest positive divisor d** such that the sum of `ceil(x / d)` over all `x` is at most `threshold`.",
    "It's guaranteed that `threshold >= len(nums)`, so an answer exists.",
  ],
  examples: [
    { input: "nums = [1, 2, 5, 9], threshold = 6", output: "5", why: "d = 5 gives 1 + 1 + 1 + 2 = 5; d = 4 gives 1 + 1 + 2 + 3 = 7." },
    { input: "nums = [44, 22, 33, 11, 1], threshold = 5", output: "44", why: "d = 44: every item becomes 1." },
    { input: "nums = [2, 3], threshold = 5", output: "1", why: "d = 1 already gives 5." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 5 × 10⁴", "1 ≤ nums[i] ≤ 10⁶", "len(nums) ≤ threshold ≤ 10⁶"],
  starter: `def smallest_divisor(nums: list[int], threshold: int) -> int:
    # Return the smallest d with sum(ceil(x / d)) <= threshold.
    pass
`,
  judge: {
    mode: "exact",
    fn: "smallest_divisor",
    complexity: "O(n log max)",
    reference: `def smallest_divisor(nums: list[int], threshold: int) -> int:
    def total(d: int) -> int:
        return sum((x + d - 1) // d for x in nums)

    lo, hi = 1, max(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if total(mid) <= threshold:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
    tests: [
      { args: "[1, 2, 5, 9], 6", visible: true, note: "example 1" },
      { args: "[44, 22, 33, 11, 1], 5", visible: true, note: "example 2" },
      { args: "[2, 3], 5", visible: true, note: "example 3 – d = 1" },
      { args: "[7], 1", note: "one item" },
      { args: "[19], 5", note: "one item, room for 5 bundles" },
      { args: "[1, 1, 1], 3", note: "all ones" },
      { args: "[21212, 10101, 12121], 1000000", note: "a generous threshold" },
      { gen: "args = ([random.randint(1, 10**6) for _ in range(5 * 10**4)], 10**5)", large: true, note: "50,000 numbers" },
      { gen: "args = ([10**6] * (5 * 10**4), 5 * 10**4)", large: true, note: "50,000 maximums, tight threshold" },
    ],
  },
  hints: [
    "A bigger divisor always gives a smaller (or equal) total. That's a yes/no test that flips once.",
    "Binary search d between 1 and `max(nums)`. For each `mid`, compute the total of ceilings; if it fits, try smaller.",
    "lo, hi = 1, max(nums)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if sum(ceil(x / mid)) <= threshold: hi = mid\n    else: lo = mid + 1\nreturn lo",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try d = 1, 2, 3, … and return the first that fits."],
      code: `def smallest_divisor(nums: list[int], threshold: int) -> int:
    d = 1
    while sum((x + d - 1) // d for x in nums) > threshold:
        d += 1
    return d
`,
      time: "O(n · max)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Binary search on the answer.** `ceil(x / d)` with integers is `(x + d - 1) // d`. The answer is never above `max(nums)`, where every item becomes 1."],
      code: `def smallest_divisor(nums: list[int], threshold: int) -> int:
    def total(d: int) -> int:
        return sum((x + d - 1) // d for x in nums)

    lo, hi = 1, max(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if total(mid) <= threshold:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
      time: "O(n log max)",
      space: "O(1)",
      why: "About 20 totals instead of up to a million.",
    },
  ],
  vizInput: "[1, 2, 5, 9], 6",
};

export default content;
