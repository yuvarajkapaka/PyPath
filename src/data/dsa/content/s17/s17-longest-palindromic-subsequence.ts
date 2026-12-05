import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-longest-palindromic-subsequence",
  story: "From a jumble of letters, keep as many as possible (in order) so the result reads the same both ways.",
  task: [
    "Return the length of the longest **palindromic subsequence** of `s`.",
  ],
  examples: [
    { input: "s = 'bbbab'", output: "4", why: "\"bbbb\": 4." },
    { input: "s = 'cbbd'", output: "2", why: "\"bb\": 2." },
    { input: "s = 'a'", output: "1", why: "One letter: 1." },
  ],
  constraints: ["1 ≤ |s| ≤ 1000"],
  starter: `def longest_palindrome_subseq(s: str) -> int:
    # Return the longest palindromic subsequence length.
    pass
`,
  judge: {
    mode: "exact",
    fn: "longest_palindrome_subseq",
    complexity: "O(n²)",
    reference: `def longest_palindrome_subseq(s: str) -> int:
    a, b = s, s[::-1]  # a palindrome reads the same in s and in its reverse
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
      { args: "\"bbbab\"", visible: true, note: "example 1" },
      { args: "\"cbbd\"", visible: true, note: "example 2" },
      { args: "\"a\"", visible: true, note: "example 3" },
      { args: "\"abcde\"", note: "no repeats" },
      { args: "\"racecar\"", note: "already a palindrome" },
      { args: "\"agbdba\"", note: "abdba" },
      { args: "\"aabaa\"", note: "five" },
      { gen: "args = (''.join(random.choice('abc') for _ in range(1000)),)", large: true, note: "1000 letters" },
      { gen: "args = (''.join(random.choice('ab') for _ in range(1000)),)", large: true, note: "1000 letters from two" },
    ],
  },
  hints: [
    "A palindrome is the same forwards and backwards. Compare s with its reverse.",
    "The answer is the LCS of s and reversed(s).",
    "return lcs(s, s[::-1])",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Interval DP: dp[i][j] for the substring s[i..j]."],
      code: `def longest_palindrome_subseq(s: str) -> int:
    n = len(s)
    dp = [[0] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        dp[i][i] = 1
        for j in range(i + 1, n):
            if s[i] == s[j]:
                dp[i][j] = dp[i + 1][j - 1] + 2
            else:
                dp[i][j] = max(dp[i + 1][j], dp[i][j - 1])
    return dp[0][n - 1]
`,
      time: "O(n²)",
      space: "O(n²)",
      why: "A direct definition on the string itself.",
    },
    {
      name: "Optimal",
      idea: ["**LCS of the string and its reverse.**"],
      code: `def longest_palindrome_subseq(s: str) -> int:
    a, b = s, s[::-1]  # a palindrome reads the same in s and in its reverse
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
      time: "O(n²)",
      space: "O(n)",
      why: "Reuse LCS.",
    },
  ],
  vizInput: "\"bbbab\"",
};

export default content;
