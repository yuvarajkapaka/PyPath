import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-count-palindromic-subsequences",
  story: "How many ways can you pick letters from a word, keeping their order, so the picked letters read the same both ways?",
  task: [
    "Return how many **subsequences** of `s` are palindromes, modulo 10⁹ + 7. Subsequences are counted by the positions picked, so the same text picked from different positions counts again. The empty subsequence doesn't count.",
  ],
  examples: [
    { input: "s = \"abcd\"", output: "4", why: "Only the four single letters." },
    { input: "s = \"aab\"", output: "4", why: "\"a\", \"a\", \"b\" and \"aa\": 4." },
    { input: "s = \"aaaa\"", output: "15", why: "Every non-empty pick of a's: 2⁴ − 1 = 15." },
  ],
  constraints: ["1 ≤ len(s) ≤ 1000"],
  starter: `def count_palindromic_subsequences(s: str) -> int:
    # Count palindromic subsequences (by position), mod 10**9 + 7.
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_palindromic_subsequences",
    complexity: "O(n²)",
    reference: `MOD = 10**9 + 7


def count_palindromic_subsequences(s: str) -> int:
    n = len(s)
    # dp[i][j]: palindromic subsequences inside s[i..j]
    dp = [[0] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        dp[i][i] = 1
        row, below = dp[i], dp[i + 1] if i + 1 < n else None
        for j in range(i + 1, n):
            if s[i] == s[j]:
                # those without s[i] + those without s[j] (overlap cancels) + the pair on its own
                row[j] = (below[j] + row[j - 1] + 1) % MOD
            else:
                row[j] = (below[j] + row[j - 1] - (below[j - 1] if j - 1 >= i + 1 else 0)) % MOD
    return dp[0][n - 1]
`,
    tests: [
      { args: "\"abcd\"", visible: true, note: "example 1" },
      { args: "\"aab\"", visible: true, note: "example 2" },
      { args: "\"aaaa\"", visible: true, note: "example 3" },
      { args: "\"a\"", note: "one letter" },
      { args: "\"ab\"", note: "two different" },
      { args: "\"aba\"", note: "a short palindrome" },
      { args: "\"abba\"", note: "even palindrome" },
      { args: "\"abcba\"", note: "five letters" },
      { args: "\"geeksforgeeks\"", note: "a longer word" },
      { gen: "args = (\"\".join(random.choice(\"ab\") for _ in range(1000)),)", large: true, note: "1,000 random a/b letters" },
      { gen: "args = (\"a\" * 1000,)", large: true, note: "1,000 a's: 2¹⁰⁰⁰ − 1 mod p" },
    ],
  },
  hints: [
    "Split by whether the first and last letters are used. What happens when they're equal?",
    "Let dp[i][j] count palindromic subsequences in s[i..j]. Those that skip s[i] plus those that skip s[j] counts the ones skipping both twice, so subtract dp[i+1][j−1]. If s[i] == s[j], every palindrome inside (and the empty one) can be wrapped by the pair: add dp[i+1][j−1] + 1, which cancels the subtraction.",
    "dp[i][i] = 1\nif s[i] == s[j]: dp[i][j] = dp[i+1][j] + dp[i][j-1] + 1\nelse: dp[i][j] = dp[i+1][j] + dp[i][j-1] - dp[i+1][j-1]\n(all mod 10**9 + 7)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every non-empty set of positions and check whether the picked letters form a palindrome."],
      code: `MOD = 10**9 + 7


def count_palindromic_subsequences(s: str) -> int:
    n = len(s)
    total = 0
    for mask in range(1, 1 << n):
        t = [s[i] for i in range(n) if mask >> i & 1]
        if t == t[::-1]:
            total += 1
    return total % MOD
`,
      time: "O(2ⁿ · n)",
      space: "O(n)",
      why: "Hopeless past about 20 letters.",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Interval DP with inclusion–exclusion.** Skip the left letter, skip the right letter, subtract the overlap, and add the wrapped ones when the ends match."],
      code: `MOD = 10**9 + 7


def count_palindromic_subsequences(s: str) -> int:
    n = len(s)
    # dp[i][j]: palindromic subsequences inside s[i..j]
    dp = [[0] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        dp[i][i] = 1
        row, below = dp[i], dp[i + 1] if i + 1 < n else None
        for j in range(i + 1, n):
            if s[i] == s[j]:
                # those without s[i] + those without s[j] (overlap cancels) + the pair on its own
                row[j] = (below[j] + row[j - 1] + 1) % MOD
            else:
                row[j] = (below[j] + row[j - 1] - (below[j - 1] if j - 1 >= i + 1 else 0)) % MOD
    return dp[0][n - 1]
`,
      time: "O(n²)",
      space: "O(n²)",
      why: "Keep everything modulo 10⁹ + 7; Python's % keeps the result non-negative after the subtraction.",
    },
  ],
  vizInput: "\"aab\"",
};

export default content;
