import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-longest-common-subsequence",
  story: "Comparing two versions of a document: what's the longest sequence of characters they share, in order?",
  task: [
    "Return the length of the longest **common subsequence** of strings `a` and `b` (characters in order, not necessarily adjacent).",
  ],
  examples: [
    { input: "a = 'abcde', b = 'ace'", output: "3", why: "\"ace\": 3." },
    { input: "a = 'abc', b = 'def'", output: "0", why: "Nothing shared: 0." },
    { input: "a = 'abc', b = 'abc'", output: "3", why: "Identical: 3." },
  ],
  constraints: ["1 ≤ |a|, |b| ≤ 1000"],
  starter: `def lcs(a: str, b: str) -> int:
    # Return the longest common subsequence length.
    pass
`,
  judge: {
    mode: "exact",
    fn: "lcs",
    complexity: "O(|a| · |b|)",
    reference: `def lcs(a: str, b: str) -> int:
    m = len(b)
    prev = [0] * (m + 1)
    for ca in a:
        cur = [0] * (m + 1)
        for j in range(1, m + 1):
            if ca == b[j - 1]:
                cur[j] = prev[j - 1] + 1
            else:
                cur[j] = cur[j - 1] if cur[j - 1] > prev[j] else prev[j]
        prev = cur
    return prev[m]
`,
    tests: [
      { args: "\"abcde\", \"ace\"", visible: true, note: "example 1" },
      { args: "\"abc\", \"def\"", visible: true, note: "example 2" },
      { args: "\"abc\", \"abc\"", visible: true, note: "example 3" },
      { args: "\"a\", \"a\"", note: "one letter" },
      { args: "\"ab\", \"ba\"", note: "swapped" },
      { args: "\"aaaa\", \"aa\"", note: "repeats" },
      { args: "\"bdcaba\", \"abcbdab\"", note: "a classic pair" },
      { gen: "a = ''.join(random.choice('abcd') for _ in range(1000))\nb = ''.join(random.choice('abcd') for _ in range(1000))\nargs = (a, b)", large: true, note: "two 1000-letter strings" },
      { gen: "a = ''.join(random.choice('ab') for _ in range(1000))\nb = ''.join(random.choice('ab') for _ in range(300))\nargs = (a, b)", large: true, note: "1000 vs 300 letters" },
    ],
  },
  hints: [
    "Compare the last characters. If they match, they can end the common subsequence. If not, drop one of them.",
    "`dp[i][j]` = LCS of a[:i] and b[:j]: equal last letters → dp[i − 1][j − 1] + 1, otherwise max(dp[i − 1][j], dp[i][j − 1]). One previous row is enough.",
    "dp row by row\nmatch: diag + 1\nelse: max(up, left)\nreturn dp[n][m]",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["The full 2D table."],
      code: `def lcs(a: str, b: str) -> int:
    n, m = len(a), len(b)
    dp = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[n][m]
`,
      time: "O(n · m)",
      space: "O(n · m)",
      why: "Keeping the table lets you rebuild the subsequence itself.",
    },
    {
      name: "Optimal",
      idea: ["**Two rows.** Each row only needs the one above it. (Plain recursion would be exponential, and memoised recursion would nest up to n + m calls.)"],
      code: `def lcs(a: str, b: str) -> int:
    m = len(b)
    prev = [0] * (m + 1)
    for ca in a:
        cur = [0] * (m + 1)
        for j in range(1, m + 1):
            if ca == b[j - 1]:
                cur[j] = prev[j - 1] + 1
            else:
                cur[j] = cur[j - 1] if cur[j - 1] > prev[j] else prev[j]
        prev = cur
    return prev[m]
`,
      time: "O(n · m)",
      space: "O(m)",
      why: "The parent of most string DPs.",
    },
  ],
  vizInput: "\"abcde\", \"ace\"",
};

export default content;
