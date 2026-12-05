import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s07-subsets-ii",
  story: "A fruit bowl with two identical apples: how many genuinely different handfuls can you take?",
  task: [
    "Given `nums` (may contain duplicates), return all **unique** subsets. Order doesn't matter, inside or between subsets.",
  ],
  examples: [
    { input: "nums = [1, 2, 2]", output: "[[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]", why: "[], [1], [1, 2], [1, 2, 2], [2], [2, 2]." },
    { input: "nums = [0]", output: "[[], [0]]", why: "[] and [0]." },
    { input: "nums = [3, 3, 3]", output: "[[], [3], [3, 3], [3, 3, 3]]", why: "Zero to three 3s: 4 subsets." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 14", "-10 ≤ nums[i] ≤ 10"],
  starter: `def subsets_with_dup(nums: list[int]) -> list[list[int]]:
    # Return every distinct subset.
    pass
`,
  judge: {
    mode: "unordered-nested",
    fn: "subsets_with_dup",
    complexity: "O(n · 2ⁿ)",
    reference: `def subsets_with_dup(nums: list[int]) -> list[list[int]]:
    nums = sorted(nums)
    out, cur = [], []

    def go(start: int) -> None:
        out.append(cur[:])
        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue
            cur.append(nums[i])
            go(i + 1)
            cur.pop()

    go(0)
    return out
`,
    tests: [
      { args: "[1, 2, 2]", visible: true, note: "example 1" },
      { args: "[0]", visible: true, note: "example 2" },
      { args: "[3, 3, 3]", visible: true, note: "example 3 – all equal" },
      { args: "[4, 4, 4, 1, 4]", note: "mixed" },
      { args: "[1, 2, 3]", note: "no duplicates" },
      { args: "[-1, 1, -1]", note: "negatives" },
      { args: "[2, 1, 2, 1, 3]", note: "two pairs" },
      { args: "list(range(14))", large: true, note: "14 distinct: 16,384 subsets" },
      { args: "[1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7]", large: true, note: "seven pairs" },
    ],
  },
  hints: [
    "Generating all 2ⁿ subsets and removing duplicates with a set works, but wastes time. Sorting puts equal values next to each other.",
    "Build subsets by choosing the next item from index `start` onwards. Every node of the recursion is an answer. At one level, skip a value equal to the previous sibling.",
    "sort nums\ngo(start):\n    save copy of cur\n    for i from start:\n        if i > start and nums[i] == nums[i-1]: continue\n        cur.append(nums[i]); go(i + 1); cur.pop()",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["All 2ⁿ subsets of the sorted list, deduplicated with a set of tuples."],
      code: `def subsets_with_dup(nums: list[int]) -> list[list[int]]:
    nums = sorted(nums)
    found = set()
    for mask in range(1 << len(nums)):
        found.add(tuple(nums[i] for i in range(len(nums)) if mask >> i & 1))
    return [list(t) for t in found]
`,
      time: "O(n · 2ⁿ)",
      space: "O(n · 2ⁿ)",
      why: "Correct, but it builds duplicates just to throw them away.",
    },
    {
      name: "Optimal",
      idea: ["**Sorted backtracking, every node an answer, equal siblings skipped.** Each distinct subset is generated exactly once."],
      code: `def subsets_with_dup(nums: list[int]) -> list[list[int]]:
    nums = sorted(nums)
    out, cur = [], []

    def go(start: int) -> None:
        out.append(cur[:])
        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue
            cur.append(nums[i])
            go(i + 1)
            cur.pop()

    go(0)
    return out
`,
      time: "O(n · 2ⁿ) worst case",
      space: "O(n) depth",
      why: "No duplicates are ever built.",
    },
  ],
  vizInput: "[1, 2, 2]",
};

export default content;
