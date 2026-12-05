import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s07-subsets-i",
  story: "A shop sells items at different prices. List the total of every possible basket (including the empty one).",
  task: [
    "Given a list `nums`, return the sums of **all** its 2ⁿ subsets, sorted in increasing order (duplicates kept).",
  ],
  examples: [
    { input: "nums = [2, 3]", output: "[0, 2, 3, 5]", why: "Subsets [], [2], [3], [2, 3] give 0, 2, 3, 5." },
    { input: "nums = [5, 2, 1]", output: "[0, 1, 2, 3, 5, 6, 7, 8]", why: "Eight sums." },
    { input: "nums = [1, 1]", output: "[0, 1, 1, 2]", why: "0, 1, 1, 2: duplicates stay." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 16", "0 ≤ nums[i] ≤ 10⁴"],
  starter: `def subset_sums(nums: list[int]) -> list[int]:
    # Return the sums of all subsets, sorted ascending.
    pass
`,
  judge: {
    mode: "exact",
    fn: "subset_sums",
    complexity: "O(2ⁿ log 2ⁿ)",
    reference: `def subset_sums(nums: list[int]) -> list[int]:
    sums = [0]
    for x in nums:
        sums += [s + x for s in sums]
    return sorted(sums)
`,
    tests: [
      { args: "[2, 3]", visible: true, note: "example 1" },
      { args: "[5, 2, 1]", visible: true, note: "example 2" },
      { args: "[1, 1]", visible: true, note: "example 3 – duplicates" },
      { args: "[0]", note: "a zero" },
      { args: "[7]", note: "one item" },
      { args: "[3, 1, 2]", note: "three items" },
      { args: "[10, 20, 30, 40]", note: "four items" },
      { args: "list(range(1, 17))", large: true, note: "sixteen items: 65,536 sums" },
    ],
  },
  hints: [
    "Each item is either in a subset or not. Carry the running sum instead of the subset itself.",
    "Recursion `go(i, total)`: at the end, record `total`; otherwise branch on adding `nums[i]` or not. Sort at the end. (Or: start from [0], and for each x append `s + x` for every existing sum.)",
    "sums = [0]\nfor x in nums:\n    sums += [s + x for s in sums]\nreturn sorted(sums)",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["**Iterative.** Each new item doubles the list of sums: the old ones, and the old ones plus the item."],
      code: `def subset_sums(nums: list[int]) -> list[int]:
    sums = [0]
    for x in nums:
        sums += [s + x for s in sums]
    return sorted(sums)
`,
      time: "O(2ⁿ log 2ⁿ)",
      space: "O(2ⁿ)",
      why: "No recursion, and it shows why there are exactly 2ⁿ sums.",
    },
    {
      name: "Optimal",
      idea: ["**Recursive.** Take-or-skip recursion carrying the running sum."],
      code: `def subset_sums(nums: list[int]) -> list[int]:
    out = []

    def go(i: int, total: int) -> None:
        if i == len(nums):
            out.append(total)
            return
        go(i + 1, total + nums[i])
        go(i + 1, total)

    go(0, 0)
    return sorted(out)
`,
      time: "O(2ⁿ log 2ⁿ) with the sort",
      space: "O(n) depth",
      why: "The pick / not-pick tree with a number instead of a list.",
    },
  ],
  vizInput: "[5, 2, 1]",
};

export default content;
