import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s07-combination-sum-iii",
  story: "A lock with digits 1 to 9: pick k different digits that add up to n.",
  task: [
    "Return every combination of `k` **distinct** digits from 1 to 9 that sum to `n`. Order doesn't matter.",
  ],
  examples: [
    { input: "k = 3, n = 7", output: "[[1, 2, 4]]", why: "Only [1, 2, 4]." },
    { input: "k = 3, n = 9", output: "[[1, 2, 6], [1, 3, 5], [2, 3, 4]]", why: "[1, 2, 6], [1, 3, 5], [2, 3, 4]." },
    { input: "k = 4, n = 1", output: "[]", why: "Impossible." },
  ],
  constraints: ["2 ≤ k ≤ 9", "1 ≤ n ≤ 60"],
  starter: `def combination_sum3(k: int, n: int) -> list[list[int]]:
    # Return all sets of k distinct digits 1..9 summing to n.
    pass
`,
  judge: {
    mode: "unordered-nested",
    fn: "combination_sum3",
    complexity: "O(C(9, k) · k)",
    reference: `def combination_sum3(k: int, n: int) -> list[list[int]]:
    out, cur = [], []

    def go(start: int, left: int) -> None:
        if len(cur) == k:
            if left == 0:
                out.append(cur[:])
            return
        for d in range(start, 10):
            if d > left:
                break
            cur.append(d)
            go(d + 1, left - d)
            cur.pop()

    go(1, n)
    return out
`,
    tests: [
      { args: "3, 7", visible: true, note: "example 1" },
      { args: "3, 9", visible: true, note: "example 2" },
      { args: "4, 1", visible: true, note: "example 3 – impossible" },
      { args: "2, 17", note: "8 + 9" },
      { args: "9, 45", note: "all nine digits" },
      { args: "9, 46", note: "too big" },
      { args: "4, 20", note: "many answers" },
      { args: "5, 25", note: "five digits" },
      { args: "2, 3", note: "1 + 2" },
    ],
  },
  hints: [
    "Choose digits in increasing order so each set appears once.",
    "Backtrack: `go(start, left)` tries each digit from `start` to 9. Stop a branch when you have k digits (save if `left == 0`) or the digit is bigger than what's left.",
    "go(start, left):\n    if len(cur) == k: save if left == 0; return\n    for d in start..9:\n        if d > left: break\n        cur.append(d); go(d + 1, left - d); cur.pop()",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Check every k-subset of 1..9."],
      code: `from itertools import combinations


def combination_sum3(k: int, n: int) -> list[list[int]]:
    return [list(c) for c in combinations(range(1, 10), k) if sum(c) == n]
`,
      time: "O(C(9, k) · k)",
      space: "O(answers)",
      why: "Only 126 subsets at most, so even brute force is instant.",
    },
    {
      name: "Optimal",
      idea: ["Backtracking with increasing digits and early stopping when a digit overshoots."],
      code: `def combination_sum3(k: int, n: int) -> list[list[int]]:
    out, cur = [], []

    def go(start: int, left: int) -> None:
        if len(cur) == k:
            if left == 0:
                out.append(cur[:])
            return
        for d in range(start, 10):
            if d > left:
                break
            cur.append(d)
            go(d + 1, left - d)
            cur.pop()

    go(1, n)
    return out
`,
      time: "O(C(9, k) · k) worst case",
      space: "O(k) depth",
      why: "The pruning matters on bigger versions of the problem.",
    },
  ],
  vizInput: "3, 9",
};

export default content;
