import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-longest-common-substring",
  story: "Two DNA fragments: what's the longest stretch of letters they share, unbroken?",
  task: [
    "Return the length of the longest string that appears as a **contiguous substring** of both `a` and `b`.",
  ],
  examples: [
    { input: "a = 'abcjklp', b = 'acjkp'", output: "3", why: "\"cjk\": 3." },
    { input: "a = 'abc', b = 'xyz'", output: "0", why: "Nothing shared: 0." },
    { input: "a = 'zxabcdezy', b = 'yzabcdezx'", output: "6", why: "\"abcdez\": 6." },
  ],
  constraints: ["1 ≤ |a|, |b| ≤ 1000"],
  starter: `def longest_common_substring(a: str, b: str) -> int:
    # Return the longest common substring length.
    pass
`,
  judge: {
    mode: "exact",
    fn: "longest_common_substring",
    complexity: "O(|a| · |b|)",
    reference: `def longest_common_substring(a: str, b: str) -> int:
    m = len(b)
    prev = [0] * (m + 1)  # prev[j]: common run ending at a[i - 1] and b[j - 1]
    best = 0
    for ca in a:
        cur = [0] * (m + 1)
        for j in range(1, m + 1):
            if ca == b[j - 1]:
                cur[j] = prev[j - 1] + 1  # extend the run; a mismatch resets it to 0
                if cur[j] > best:
                    best = cur[j]
        prev = cur
    return best
`,
    tests: [
      { args: "\"abcjklp\", \"acjkp\"", visible: true, note: "example 1" },
      { args: "\"abc\", \"xyz\"", visible: true, note: "example 2" },
      { args: "\"zxabcdezy\", \"yzabcdezx\"", visible: true, note: "example 3" },
      { args: "\"a\", \"a\"", note: "one letter" },
      { args: "\"aaaa\", \"aa\"", note: "repeats" },
      { args: "\"abab\", \"baba\"", note: "overlapping" },
      { args: "\"abcde\", \"ace\"", note: "subsequence, not substring" },
      { gen: "a = ''.join(random.choice('ab') for _ in range(1000))\nb = ''.join(random.choice('ab') for _ in range(1000))\nargs = (a, b)", large: true, note: "two 1000-letter strings" },
      { gen: "s = ''.join(random.choice('abc') for _ in range(1000))\nargs = (s, s[200:700])", large: true, note: "one contains a 500-letter piece of the other" },
    ],
  },
  hints: [
    "Like LCS, but a mismatch breaks the run.",
    "`dp[i][j]` = length of the common run **ending** at a[i − 1] and b[j − 1]: diag + 1 on a match, 0 otherwise. The answer is the largest value anywhere.",
    "match: cur[j] = prev[j-1] + 1; best = max(best, cur[j])\nmismatch: 0",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**LCS-style table where mismatches reset to 0.** The maximum over the table, not the corner, is the answer."],
      code: `def longest_common_substring(a: str, b: str) -> int:
    m = len(b)
    prev = [0] * (m + 1)  # prev[j]: common run ending at a[i - 1] and b[j - 1]
    best = 0
    for ca in a:
        cur = [0] * (m + 1)
        for j in range(1, m + 1):
            if ca == b[j - 1]:
                cur[j] = prev[j - 1] + 1  # extend the run; a mismatch resets it to 0
                if cur[j] > best:
                    best = cur[j]
        prev = cur
    return best
`,
      time: "O(n · m)",
      space: "O(m)",
      why: "One change to LCS turns 'subsequence' into 'substring'.",
    },
  ],
  vizInput: "\"abcjklp\", \"acjkp\"",
};

export default content;
