import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s07-combination-sum-ii",
  story: "A box of mixed coins, some of equal value. Each coin can be spent once. List each different way to pay exactly.",
  task: [
    "Given `candidates` (may contain duplicates) and a `target`, return every **unique** combination summing to `target`, where each item is used **at most once**. Order doesn't matter.",
  ],
  examples: [
    { input: "candidates = [10, 1, 2, 7, 6, 1, 5], target = 8", output: "[[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]]", why: "[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]." },
    { input: "candidates = [2, 5, 2, 1, 2], target = 5", output: "[[1, 2, 2], [5]]", why: "[1, 2, 2] and [5]." },
    { input: "candidates = [3], target = 2", output: "[]", why: "None." },
  ],
  constraints: ["1 ≤ len(candidates) ≤ 100", "1 ≤ candidates[i] ≤ 50", "1 ≤ target ≤ 30"],
  starter: `def combination_sum2(candidates: list[int], target: int) -> list[list[int]]:
    # Return unique combinations (each item once) summing to target.
    pass
`,
  judge: {
    mode: "unordered-nested",
    fn: "combination_sum2",
    complexity: "exponential (pruned)",
    reference: `def combination_sum2(candidates: list[int], target: int) -> list[list[int]]:
    nums = sorted(candidates)
    out, cur = [], []

    def go(start: int, left: int) -> None:
        if left == 0:
            out.append(cur[:])
            return
        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue
            if nums[i] > left:
                break
            cur.append(nums[i])
            go(i + 1, left - nums[i])
            cur.pop()

    go(0, target)
    return out
`,
    tests: [
      { args: "[10, 1, 2, 7, 6, 1, 5], 8", visible: true, note: "example 1" },
      { args: "[2, 5, 2, 1, 2], 5", visible: true, note: "example 2" },
      { args: "[3], 2", visible: true, note: "example 3 – none" },
      { args: "[1, 1, 1, 1], 2", note: "all equal" },
      { args: "[4, 4, 2, 1, 4, 2, 2, 1, 3], 6", note: "many duplicates" },
      { args: "[5], 5", note: "one item" },
      { args: "[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 15", note: "distinct values" },
      { args: "[1] * 100, 30", large: true, note: "a hundred ones: one answer" },
      { args: "[1, 2] * 50, 20", large: true, note: "a hundred items, two values" },
    ],
  },
  hints: [
    "Like Combination Sum, but move to `i + 1` after picking. The new problem is duplicates: [1(a), 7] and [1(b), 7] are the same answer.",
    "Sort. In the loop at one level, skip `nums[i]` if it equals `nums[i - 1]` and `i > start`. That means 'don't start the same branch twice at this level'.",
    "go(start, left):\n    if left == 0: save\n    for i from start:\n        if i > start and nums[i] == nums[i-1]: continue\n        if nums[i] > left: break\n        pick nums[i]; go(i + 1, left - nums[i]); unpick",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Generate every take/skip selection, store sorted tuples in a set to remove duplicates."],
      code: `def combination_sum2(candidates: list[int], target: int) -> list[list[int]]:
    nums = sorted(candidates)
    found = set()
    cur = []

    def go(i: int, left: int) -> None:
        if left == 0:
            found.add(tuple(cur))
            return
        if i == len(nums) or nums[i] > left:
            return
        cur.append(nums[i])
        go(i + 1, left - nums[i])
        cur.pop()
        go(i + 1, left)

    go(0, target)
    return [list(t) for t in found]
`,
      time: "O(2ⁿ) selections",
      space: "O(answers)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Sorted backtracking that skips equal siblings.** At each depth, a value is tried as the next item only once, so duplicate answers are never generated and no set is needed."],
      code: `def combination_sum2(candidates: list[int], target: int) -> list[list[int]]:
    nums = sorted(candidates)
    out, cur = [], []

    def go(start: int, left: int) -> None:
        if left == 0:
            out.append(cur[:])
            return
        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue
            if nums[i] > left:
                break
            cur.append(nums[i])
            go(i + 1, left - nums[i])
            cur.pop()

    go(0, target)
    return out
`,
      time: "exponential in the number of distinct answers",
      space: "O(n) depth",
      why: "Work is proportional to the answers, not to every subset.",
    },
  ],
  vizInput: "[10, 1, 2, 7, 6, 1, 5], 8",
};

export default content;
