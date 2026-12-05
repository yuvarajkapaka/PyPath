import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-distinct-subsequences",
  story: "How many ways can you cross out letters of a long word to leave exactly a shorter word?",
  task: [
    "Return the number of distinct ways to choose a subsequence of `s` equal to `t` (choices at different positions count separately). Return the count modulo 10⁹ + 7.",
  ],
  examples: [
    { input: "s = 'rabbbit', t = 'rabbit'", output: "3", why: "Drop any one of the three b's: 3." },
    { input: "s = 'babgbag', t = 'bag'", output: "5", why: "Babgbag / bag: 5." },
    { input: "s = 'abc', t = 'abcd'", output: "0", why: "T is longer: 0." },
  ],
  constraints: ["1 ≤ |s|, |t| ≤ 1000"],
  starter: `def num_distinct(s: str, t: str) -> int:
    # Count the ways t appears as a subsequence of s (mod 1e9 + 7).
    pass
`,
  judge: {
    mode: "exact",
    fn: "num_distinct",
    complexity: "O(|s| · |t|)",
    reference: `def num_distinct(s: str, t: str) -> int:
    MOD = 10**9 + 7
    m = len(t)
    ways = [1] + [0] * m  # ways[j]: ways to form t[:j] from the letters seen so far
    for ch in s:
        for j in range(m, 0, -1):  # backwards: each letter of s is used at most once per way
            if t[j - 1] == ch:
                ways[j] = (ways[j] + ways[j - 1]) % MOD
    return ways[m]
`,
    tests: [
      { args: "\"rabbbit\", \"rabbit\"", visible: true, note: "example 1" },
      { args: "\"babgbag\", \"bag\"", visible: true, note: "example 2" },
      { args: "\"abc\", \"abcd\"", visible: true, note: "example 3" },
      { args: "\"a\", \"a\"", note: "one letter" },
      { args: "\"aaa\", \"a\"", note: "three choices" },
      { args: "\"aaaa\", \"aa\"", note: "choose 2 of 4" },
      { args: "\"abc\", \"x\"", note: "missing letter" },
      { gen: "args = ('a' * 1000, 'a' * 500)", large: true, note: "C(1000, 500), modulo" },
      { gen: "a = ''.join(random.choice('ab') for _ in range(1000))\nb = ''.join(random.choice('ab') for _ in range(30))\nargs = (a, b)", large: true, note: "1000 letters, 30-letter target" },
    ],
  },
  hints: [
    "For each letter of s, you can use it (if it matches the current letter of t) or skip it.",
    "`ways[i][j]` = ways[i − 1][j] + (s[i − 1] == t[j − 1] ? ways[i − 1][j − 1] : 0). With one row, loop j downwards.",
    "ways = [1] + [0] * len(t)\nfor ch in s: for j from len(t) down to 1: if t[j-1] == ch: ways[j] += ways[j-1]\nreturn ways[-1] % MOD",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Counting DP over (letters of s, prefix of t).** Looping j downwards with one row reuses the previous row's values, like 0/1 knapsack."],
      code: `def num_distinct(s: str, t: str) -> int:
    MOD = 10**9 + 7
    m = len(t)
    ways = [1] + [0] * m  # ways[j]: ways to form t[:j] from the letters seen so far
    for ch in s:
        for j in range(m, 0, -1):  # backwards: each letter of s is used at most once per way
            if t[j - 1] == ch:
                ways[j] = (ways[j] + ways[j - 1]) % MOD
    return ways[m]
`,
      time: "O(n · m)",
      space: "O(m)",
      why: "Counting with take/skip.",
    },
  ],
  vizInput: "\"babgbag\", \"bag\"",
};

export default content;
