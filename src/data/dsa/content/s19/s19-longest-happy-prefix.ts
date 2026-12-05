import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s19-longest-happy-prefix",
  story: "The longest piece of a word that appears both at its start and at its end (but isn't the whole word).",
  task: [
    "Return the longest **proper prefix** of `s` that is also a suffix (a 'happy prefix'), or `\"\"` if none exists.",
  ],
  examples: [
    { input: "s = 'level'", output: "'l'", why: "5 letters: \"l\"." },
    { input: "s = 'ababab'", output: "'abab'", why: "Overlapping is fine: \"abab\"." },
    { input: "s = 'abc'", output: "''", why: "No repeat: \"\"." },
  ],
  constraints: ["1 ≤ |s| ≤ 10⁵"],
  starter: `def longest_prefix(s: str) -> str:
    # Return the longest proper prefix that is also a suffix.
    pass
`,
  judge: {
    mode: "exact",
    fn: "longest_prefix",
    complexity: "O(n)",
    reference: `def _lps(s: str) -> list[int]:
    lps = [0] * len(s)
    k = 0  # length of the current matched prefix
    for i in range(1, len(s)):
        while k and s[i] != s[k]:
            k = lps[k - 1]  # fall back to the next shorter border
        if s[i] == s[k]:
            k += 1
        lps[i] = k
    return lps


def longest_prefix(s: str) -> str:
    return s[:_lps(s)[-1]]  # the last LPS value is exactly this length
`,
    tests: [
      { args: "\"level\"", visible: true, note: "example 1" },
      { args: "\"ababab\"", visible: true, note: "example 2" },
      { args: "\"abc\"", visible: true, note: "example 3" },
      { args: "\"a\"", note: "one letter" },
      { args: "\"aa\"", note: "two equal letters" },
      { args: "\"abcab\"", note: "ab" },
      { args: "\"aabaabaa\"", note: "aabaa" },
      { gen: "args = ('a' * 10**5,)", large: true, note: "100,000 a's" },
      { gen: "args = ('ab' * 50000,)", large: true, note: "100,000 letters, period 2" },
    ],
  },
  hints: [
    "This is exactly what the LPS array measures, for the whole string.",
    "Compute the LPS array; its last value k is the answer's length. Return s[:k].",
    "return s[:lps(s)[-1]]",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Try lengths from longest to shortest, comparing slices."],
      code: `def longest_prefix(s: str) -> str:
    for k in range(len(s) - 1, 0, -1):
        if s[:k] == s[-k:]:
            return s[:k]
    return ""
`,
      time: "O(n²)",
      space: "O(n)",
      why: "Short, but quadratic in the worst case.",
    },
    {
      name: "Optimal",
      idea: ["**The last LPS value.**"],
      code: `def _lps(s: str) -> list[int]:
    lps = [0] * len(s)
    k = 0  # length of the current matched prefix
    for i in range(1, len(s)):
        while k and s[i] != s[k]:
            k = lps[k - 1]  # fall back to the next shorter border
        if s[i] == s[k]:
            k += 1
        lps[i] = k
    return lps


def longest_prefix(s: str) -> str:
    return s[:_lps(s)[-1]]  # the last LPS value is exactly this length
`,
      time: "O(n)",
      space: "O(n)",
      why: "KMP's table answers it directly.",
    },
  ],
  vizInput: "\"ababab\"",
};

export default content;
