import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s06-longest-palindromic-substring",
  story: "Finding the longest stretch of a DNA strand that reads the same from both ends.",
  task: [
    "Return the longest substring of `s` that is a **palindrome** (reads the same forwards and backwards). If there are several of the same length, any one is accepted.",
  ],
  examples: [
    { input: "s = \"babad\"", output: "'bab'", why: "\"bab\" is one answer; \"aba\" is also accepted." },
    { input: "s = \"cbbd\"", output: "'bb'", why: "\"bb\" is the only palindrome longer than one letter." },
    { input: "s = \"a\"", output: "'a'", why: "A single letter is a palindrome." },
  ],
  constraints: ["1 ≤ len(s) ≤ 1000", "s holds letters and digits"],
  starter: `def longest_palindrome(s: str) -> str:
    # Return the longest palindromic substring of s.
    pass
`,
  judge: {
    mode: "custom",
    fn: "longest_palindrome",
    complexity: "O(n²)",
    checker: `def check(args, result, expected):
    s = args[0]
    if not isinstance(result, str):
        return "Return a string."
    if result not in s:
        return f"{result!r} isn't a substring of s."
    if result != result[::-1]:
        return f"{result!r} isn't a palindrome."
    if len(result) != len(expected):
        return f"A longer palindrome exists (length {len(expected)}); yours has length {len(result)}."
    return True
`,
    reference: `def longest_palindrome(s: str) -> str:
    best_lo, best_hi = 0, 0  # s[best_lo:best_hi + 1]

    def expand(lo: int, hi: int) -> None:
        nonlocal best_lo, best_hi
        while lo >= 0 and hi < len(s) and s[lo] == s[hi]:
            lo -= 1
            hi += 1
        # the palindrome is s[lo + 1 : hi]
        if hi - lo - 2 > best_hi - best_lo:
            best_lo, best_hi = lo + 1, hi - 1

    for i in range(len(s)):
        expand(i, i)      # odd length, centred on s[i]
        expand(i, i + 1)  # even length, centred between s[i] and s[i + 1]
    return s[best_lo:best_hi + 1]
`,
    tests: [
      { args: "\"babad\"", visible: true, note: "example 1" },
      { args: "\"cbbd\"", visible: true, note: "example 2" },
      { args: "\"a\"", visible: true, note: "example 3" },
      { args: "\"ac\"", note: "no palindrome longer than 1" },
      { args: "\"racecar\"", note: "the whole string" },
      { args: "\"abba\"", note: "even length, whole string" },
      { args: "\"forgeeksskeegfor\"", note: "a long even palindrome inside" },
      { args: "\"aaaa\"", note: "all the same" },
      { args: "\"abacdfgdcaba\"", note: "two short palindromes" },
      { gen: "args = (\"a\" * 1000,)", large: true, note: "1,000 equal letters" },
      { gen: "args = (\"\".join(random.choice(\"ab\") for _ in range(1000)),)", large: true, note: "1,000 random a/b letters" },
      { gen: "h = \"\".join(random.choice(\"xyz\") for _ in range(400))\nargs = (\"\".join(random.choice(\"ab\") for _ in range(100)) + h + h[::-1] + \"q\" * 100,)", large: true, note: "an 800-letter palindrome hidden inside" },
    ],
  },
  hints: [
    "Every palindrome has a centre. How many centres are there?",
    "There are 2n − 1 centres: each letter (odd lengths) and each gap between two letters (even lengths). From each centre, expand outwards while both ends match.",
    "for i in range(n):\n    expand(i, i)      # odd\n    expand(i, i + 1)  # even\n# expand: while ends match, lo -= 1, hi += 1; keep the longest",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Check every substring, longest first, and return the first palindrome found."],
      code: `def longest_palindrome(s: str) -> str:
    n = len(s)
    for length in range(n, 0, -1):
        for i in range(n - length + 1):
            t = s[i:i + length]
            if t == t[::-1]:
                return t
    return ""
`,
      time: "O(n³)",
      space: "O(n)",
      why: "Can check about n³ / 6 characters in the worst case.",
    },
    {
      name: "Better",
      idea: ["**DP table.** `pal[i][j]` is True when `s[i] == s[j]` and `pal[i + 1][j − 1]` is True. Fill it by increasing length."],
      code: `def longest_palindrome(s: str) -> str:
    n = len(s)
    pal = [[False] * n for _ in range(n)]
    lo, hi = 0, 0
    for i in range(n - 1, -1, -1):
        for j in range(i, n):
            if s[i] == s[j] and (j - i < 2 or pal[i + 1][j - 1]):
                pal[i][j] = True
                if j - i > hi - lo:
                    lo, hi = i, j
    return s[lo:hi + 1]
`,
      time: "O(n²)",
      space: "O(n²)",
      why: "Quadratic time, but a million-cell table.",
    },
    {
      name: "Optimal",
      idea: ["**Expand around each centre.** 2n − 1 centres, each expanded while the ends match."],
      code: `def longest_palindrome(s: str) -> str:
    best_lo, best_hi = 0, 0  # s[best_lo:best_hi + 1]

    def expand(lo: int, hi: int) -> None:
        nonlocal best_lo, best_hi
        while lo >= 0 and hi < len(s) and s[lo] == s[hi]:
            lo -= 1
            hi += 1
        # the palindrome is s[lo + 1 : hi]
        if hi - lo - 2 > best_hi - best_lo:
            best_lo, best_hi = lo + 1, hi - 1

    for i in range(len(s)):
        expand(i, i)      # odd length, centred on s[i]
        expand(i, i + 1)  # even length, centred between s[i] and s[i + 1]
    return s[best_lo:best_hi + 1]
`,
      time: "O(n²)",
      space: "O(1)",
      why: "Same time as the table with no extra memory. (Manacher's algorithm reaches O(n), but it's rarely expected.)",
    },
  ],
  vizInput: "\"babad\"",
};

export default content;
