import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s07-check-if-there-exists-a-subsequence-with-sum-k",
  story: "Paying exactly with the coins in your pocket: is there some handful that adds up to the price?",
  task: [
    "Given a list of positive integers `nums` and a target `k`, return `True` if some subsequence (any selection of items, keeping or skipping each) sums to exactly `k`.",
  ],
  examples: [
    { input: "nums = [1, 2, 3, 4, 5], k = 8", output: "True", why: "1 + 3 + 4 = 8." },
    { input: "nums = [4, 3, 9, 2], k = 10", output: "False", why: "No selection works." },
    { input: "nums = [7], k = 7", output: "True", why: "Take the only item." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 200", "1 ≤ nums[i] ≤ 1000", "1 ≤ k ≤ 2 × 10⁴"],
  starter: `def has_subsequence_sum(nums: list[int], k: int) -> bool:
    # Return True if some selection of items sums to k.
    pass
`,
  judge: {
    mode: "exact",
    fn: "has_subsequence_sum",
    complexity: "O(n · k)",
    reference: `def has_subsequence_sum(nums: list[int], k: int) -> bool:
    reach = 1  # bit s is set when some selection sums to s
    mask = (1 << (k + 1)) - 1
    for x in nums:
        reach = (reach | (reach << x)) & mask
    return bool(reach >> k & 1)
`,
    tests: [
      { args: "[1, 2, 3, 4, 5], 8", visible: true, note: "example 1" },
      { args: "[4, 3, 9, 2], 10", visible: true, note: "example 2 – impossible" },
      { args: "[7], 7", visible: true, note: "example 3" },
      { args: "[7], 3", note: "one item, no" },
      { args: "[2, 2, 2], 6", note: "everything" },
      { args: "[5, 10, 12], 22", note: "two of three" },
      { args: "[3, 34, 4, 12, 5, 2], 9", note: "a classic" },
      { args: "[3, 34, 4, 12, 5, 2], 30", note: "another classic: no" },
      { gen: "args = ([random.randint(500, 1000) * 2 for _ in range(200)], 19999)", large: true, note: "200 even numbers, odd target" },
      { gen: "args = ([random.randint(1, 1000) for _ in range(200)], 15432)", large: true, note: "200 numbers" },
    ],
  },
  hints: [
    "Try every selection: for each item, take it or skip it. When is that too slow?",
    "With 200 items there are 2²⁰⁰ selections. Instead, track the **set of reachable sums**: start with {0}; each item adds `s + x` for every reachable `s`.",
    "reach = {0}\nfor x in nums:\n    reach |= {s + x for s in reach if s + x <= k}\nreturn k in reach",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Take-or-skip recursion, stopping as soon as a selection works."],
      code: `def has_subsequence_sum(nums: list[int], k: int) -> bool:
    def go(i: int, left: int) -> bool:
        if left == 0:
            return True
        if i == len(nums) or left < 0:
            return False
        return go(i + 1, left - nums[i]) or go(i + 1, left)

    return go(0, k)
`,
      time: "O(2ⁿ)",
      space: "O(n) depth",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["Keep a set of the sums you can reach (ignoring anything above k)."],
      code: `def has_subsequence_sum(nums: list[int], k: int) -> bool:
    reach = {0}
    for x in nums:
        reach |= {s + x for s in reach if s + x <= k}
    return k in reach
`,
      time: "O(n · k)",
      space: "O(k)",
      why: "Different selections with the same sum are merged, which is the whole trick (it's DP).",
    },
    {
      name: "Optimal",
      idea: ["**Bitset DP.** Store the reachable sums as bits of one big integer: `reach | (reach << x)` adds x to every reachable sum at once.", "Same O(n · k) idea as the set, but the shifts run in C on whole machine words."],
      code: `def has_subsequence_sum(nums: list[int], k: int) -> bool:
    reach = 1  # bit s is set when some selection sums to s
    mask = (1 << (k + 1)) - 1
    for x in nums:
        reach = (reach | (reach << x)) & mask
    return bool(reach >> k & 1)
`,
      time: "O(n · k / 64)",
      space: "O(k) bits",
      why: "Python's big integers make this a one-liner, and it's very fast.",
    },
  ],
  vizInput: "[1, 2, 3, 4, 5], 8",
};

export default content;
