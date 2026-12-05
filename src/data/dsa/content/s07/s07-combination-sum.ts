import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s07-combination-sum",
  story: "A vending machine takes a few coin types, as many of each as you like. List every way to pay exactly.",
  task: [
    "Given **distinct** positive `candidates` and a `target`, return every unique combination of candidates that sums to `target`. Each candidate may be used **any number of times**.",
    "Two combinations are the same if they use the same numbers the same number of times. Order doesn't matter.",
  ],
  examples: [
    { input: "candidates = [2, 3, 6, 7], target = 7", output: "[[2, 2, 3], [7]]", why: "[2, 2, 3] and [7]." },
    { input: "candidates = [2, 3, 5], target = 8", output: "[[2, 2, 2, 2], [2, 3, 3], [3, 5]]", why: "[2, 2, 2, 2], [2, 3, 3], [3, 5]." },
    { input: "candidates = [2], target = 1", output: "[]", why: "Impossible." },
  ],
  constraints: ["1 ≤ len(candidates) ≤ 30", "2 ≤ candidates[i] ≤ 40, distinct", "1 ≤ target ≤ 40"],
  starter: `def combination_sum(candidates: list[int], target: int) -> list[list[int]]:
    # Return all combinations (with reuse) summing to target.
    pass
`,
  judge: {
    mode: "unordered-nested",
    fn: "combination_sum",
    complexity: "exponential in target",
    reference: `def combination_sum(candidates: list[int], target: int) -> list[list[int]]:
    nums = sorted(candidates)
    out, cur = [], []

    def go(start: int, left: int) -> None:
        if left == 0:
            out.append(cur[:])
            return
        for i in range(start, len(nums)):
            if nums[i] > left:
                break
            cur.append(nums[i])
            go(i, left - nums[i])
            cur.pop()

    go(0, target)
    return out
`,
    tests: [
      { args: "[2, 3, 6, 7], 7", visible: true, note: "example 1" },
      { args: "[2, 3, 5], 8", visible: true, note: "example 2" },
      { args: "[2], 1", visible: true, note: "example 3 – none" },
      { args: "[7], 7", note: "one candidate" },
      { args: "[3, 2], 6", note: "unsorted input" },
      { args: "[8, 7, 4, 3], 11", note: "several" },
      { args: "[2, 4, 6, 8], 16", note: "many even ways" },
      { args: "[2, 3, 4, 5, 6, 7, 8], 30", large: true, note: "lots of answers" },
      { args: "[5, 10], 3", note: "all too big" },
    ],
  },
  hints: [
    "Pick the next number to add, then recurse with a smaller target. How do you avoid listing [2, 3] and [3, 2] separately?",
    "Only allow numbers at index ≥ the one you last picked (`start`). Recurse with the **same** index to allow reuse. Sort first so you can stop when a number is bigger than what's left.",
    "go(start, left):\n    if left == 0: save copy of cur\n    for i from start:\n        if nums[i] > left: break\n        cur.append(nums[i]); go(i, left - nums[i]); cur.pop()",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["**Pick or skip.** At each candidate, either use it again (stay on it) or move on to the next one."],
      code: `def combination_sum(candidates: list[int], target: int) -> list[list[int]]:
    out, cur = [], []

    def go(i: int, left: int) -> None:
        if left == 0:
            out.append(cur[:])
            return
        if i == len(candidates) or left < 0:
            return
        cur.append(candidates[i])
        go(i, left - candidates[i])
        cur.pop()
        go(i + 1, left)

    go(0, target)
    return out
`,
      time: "exponential",
      space: "O(target) depth",
      why: "The textbook recursion.",
    },
    {
      name: "Optimal",
      idea: ["**Loop-based backtracking with sorting and pruning.** Choosing from index `start` onwards keeps every combination in non-decreasing order, so each appears once. Sorting lets you `break` as soon as a candidate overshoots."],
      code: `def combination_sum(candidates: list[int], target: int) -> list[list[int]]:
    nums = sorted(candidates)
    out, cur = [], []

    def go(start: int, left: int) -> None:
        if left == 0:
            out.append(cur[:])
            return
        for i in range(start, len(nums)):
            if nums[i] > left:
                break
            cur.append(nums[i])
            go(i, left - nums[i])
            cur.pop()

    go(0, target)
    return out
`,
      time: "exponential in target (but pruned)",
      space: "O(target) depth",
      why: "Branches that can't work are cut immediately.",
    },
  ],
  vizInput: "[2, 3, 6, 7], 7",
};

export default content;
