import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s07-palindrome-partitioning",
  story: "Cutting a ribbon of letters into pieces that each read the same backwards.",
  task: [
    "Given a string `s`, return every way to cut it into pieces where **every piece is a palindrome**. Each answer is a list of pieces in order; the order of the answers doesn't matter.",
  ],
  examples: [
    { input: "s = \"aab\"", output: "[['a', 'a', 'b'], ['aa', 'b']]", why: "[\"a\", \"a\", \"b\"] and [\"aa\", \"b\"]." },
    { input: "s = \"a\"", output: "[['a']]", why: "Just [\"a\"]." },
    { input: "s = \"aba\"", output: "[['a', 'b', 'a'], ['aba']]", why: "[\"a\", \"b\", \"a\"] and [\"aba\"]." },
  ],
  constraints: ["1 ≤ len(s) ≤ 14", "lowercase letters"],
  starter: `def partition(s: str) -> list[list[str]]:
    # Return all ways to split s into palindromic pieces.
    pass
`,
  judge: {
    mode: "unordered",
    fn: "partition",
    complexity: "O(n · 2ⁿ)",
    reference: `def partition(s: str) -> list[list[str]]:
    out, cur = [], []

    def go(start: int) -> None:
        if start == len(s):
            out.append(cur[:])
            return
        for end in range(start + 1, len(s) + 1):
            piece = s[start:end]
            if piece == piece[::-1]:
                cur.append(piece)
                go(end)
                cur.pop()

    go(0)
    return out
`,
    tests: [
      { args: "\"aab\"", visible: true, note: "example 1" },
      { args: "\"a\"", visible: true, note: "example 2" },
      { args: "\"aba\"", visible: true, note: "example 3" },
      { args: "\"ab\"", note: "no long palindromes" },
      { args: "\"aaaa\"", note: "all the same: 8 ways" },
      { args: "\"racecar\"", note: "a whole-word palindrome" },
      { args: "\"abcba\"", note: "nested" },
      { args: "\"aaaaaaaaaaaaaa\"", large: true, note: "14 a's: 8,192 ways" },
      { args: "\"abababababab\"", large: true, note: "alternating" },
    ],
  },
  hints: [
    "Decide where the first piece ends. Then the rest is the same problem on a shorter string.",
    "Backtrack from `start`: for each `end`, if `s[start:end]` is a palindrome, add it and recurse from `end`. Reaching the end of the string means one full answer.",
    "go(start):\n    if start == len(s): save copy of cur\n    for end in start+1 .. len(s):\n        piece = s[start:end]\n        if piece is a palindrome: cur.append(piece); go(end); cur.pop()",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["**With a palindrome table.** Precompute `pal[i][j]` (is `s[i..j]` a palindrome?) with DP, so each check is O(1) instead of re-slicing."],
      code: `def partition(s: str) -> list[list[str]]:
    n = len(s)
    pal = [[False] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        for j in range(i, n):
            pal[i][j] = s[i] == s[j] and (j - i < 2 or pal[i + 1][j - 1])
    out, cur = [], []

    def go(start: int) -> None:
        if start == n:
            out.append(cur[:])
            return
        for end in range(start, n):
            if pal[start][end]:
                cur.append(s[start:end + 1])
                go(end + 1)
                cur.pop()

    go(0)
    return out
`,
      time: "O(n · 2ⁿ) answers, O(n²) table",
      space: "O(n²)",
      why: "Saves the repeated palindrome checks.",
    },
    {
      name: "Optimal",
      idea: ["**Backtracking.** Try every first cut that gives a palindrome and recurse on the rest, checking each piece with slicing."],
      code: `def partition(s: str) -> list[list[str]]:
    out, cur = [], []

    def go(start: int) -> None:
        if start == len(s):
            out.append(cur[:])
            return
        for end in range(start + 1, len(s) + 1):
            piece = s[start:end]
            if piece == piece[::-1]:
                cur.append(piece)
                go(end)
                cur.pop()

    go(0)
    return out
`,
      time: "O(n · 2ⁿ)",
      space: "O(n) depth",
      why: "There can be 2ⁿ⁻¹ answers (all letters equal), so exponential time is unavoidable.",
    },
  ],
  vizInput: "\"aab\"",
};

export default content;
