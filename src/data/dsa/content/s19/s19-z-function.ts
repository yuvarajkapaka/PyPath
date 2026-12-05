import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s19-z-function",
  story: "For every position of a string, how far does the text starting there agree with the start of the string?",
  task: [
    "Return the **Z-array** of `s`: `z[i]` is the length of the longest substring starting at i that is also a prefix of s. By convention `z[0] = 0`.",
  ],
  examples: [
    { input: "s = 'aabxaab'", output: "[0, 1, 0, 0, 3, 1, 0]", why: "7 letters: [0, 1, 0, 0, 3, 1, 0]." },
    { input: "s = 'aaaaa'", output: "[0, 4, 3, 2, 1]", why: "All equal: [0, 4, 3, 2, 1]." },
    { input: "s = 'abc'", output: "[0, 0, 0]", why: "No repeats: [0, 0, 0]." },
  ],
  constraints: ["1 ≤ |s| ≤ 10⁵"],
  starter: `def z_function(s: str) -> list[int]:
    # Return the Z-array (z[0] = 0).
    pass
`,
  judge: {
    mode: "exact",
    fn: "z_function",
    complexity: "O(n)",
    reference: `def z_function(s: str) -> list[int]:
    n = len(s)
    z = [0] * n
    l = r = 0  # [l, r) is the rightmost window known to match a prefix
    for i in range(1, n):
        if i < r:
            z[i] = min(r - i, z[i - l])  # reuse what we know inside the window
        while i + z[i] < n and s[z[i]] == s[i + z[i]]:
            z[i] += 1
        if i + z[i] > r:
            l, r = i, i + z[i]
    return z
`,
    tests: [
      { args: "\"aabxaab\"", visible: true, note: "example 1" },
      { args: "\"aaaaa\"", visible: true, note: "example 2" },
      { args: "\"abc\"", visible: true, note: "example 3" },
      { args: "\"a\"", note: "one letter" },
      { args: "\"abab\"", note: "periodic" },
      { args: "\"abacaba\"", note: "abacaba" },
      { args: "\"aabaaab\"", note: "aabaaab" },
      { gen: "args = ('a' * 10**5,)", large: true, note: "100,000 a's" },
      { gen: "args = (''.join(random.choice('ab') for _ in range(100000)),)", large: true, note: "100,000 random letters" },
    ],
  },
  hints: [
    "Comparing from scratch at every position is O(n²) on strings like 'aaaa…'. Reuse earlier comparisons.",
    "Keep the window [l, r) that reaches furthest right and matches a prefix. For i inside it, s[i..r) equals s[i − l..r − l), so z[i] is at least min(r − i, z[i − l]); only extend beyond r with real comparisons.",
    "for i in 1..n-1:\n    if i < r: z[i] = min(r - i, z[i - l])\n    extend while s[z[i]] == s[i + z[i]]\n    if i + z[i] > r: l, r = i, i + z[i]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Extend a match from scratch at every position."],
      code: `def z_function(s: str) -> list[int]:
    n = len(s)
    z = [0] * n
    for i in range(1, n):
        while i + z[i] < n and s[z[i]] == s[i + z[i]]:
            z[i] += 1
    return z
`,
      time: "O(n²)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**The Z-box.** Every successful comparison pushes r to the right, and r never moves back, so the total work is O(n).", "For pattern search, compute the Z-array of `pattern + '$' + text`: positions with z = |pattern| are matches."],
      code: `def z_function(s: str) -> list[int]:
    n = len(s)
    z = [0] * n
    l = r = 0  # [l, r) is the rightmost window known to match a prefix
    for i in range(1, n):
        if i < r:
            z[i] = min(r - i, z[i - l])  # reuse what we know inside the window
        while i + z[i] < n and s[z[i]] == s[i + z[i]]:
            z[i] += 1
        if i + z[i] > r:
            l, r = i, i + z[i]
    return z
`,
      time: "O(n)",
      space: "O(n)",
      why: "Reuse knowledge about matched windows.",
    },
  ],
  vizInput: "\"aabxaab\"",
};

export default content;
