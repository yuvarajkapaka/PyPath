import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s19-kmp-algorithm-or-lps-array",
  story: "The precomputed table that lets a text search skip ahead after a mismatch instead of starting over.",
  task: [
    "Return the **LPS array** of `s`: `lps[i]` is the length of the longest **proper** prefix of `s[:i + 1]` that is also a suffix of it.",
  ],
  examples: [
    { input: "s = 'aabaaab'", output: "[0, 1, 0, 1, 2, 2, 3]", why: "7 letters: [0, 1, 0, 1, 2, 2, 3]." },
    { input: "s = 'abcd'", output: "[0, 0, 0, 0]", why: "No repeats: [0, 0, 0, 0]." },
    { input: "s = 'aaaa'", output: "[0, 1, 2, 3]", why: "All equal: [0, 1, 2, 3]." },
  ],
  constraints: ["1 ≤ |s| ≤ 10⁵"],
  starter: `def lps_array(s: str) -> list[int]:
    # Return the longest-proper-prefix-suffix array.
    pass
`,
  judge: {
    mode: "exact",
    fn: "lps_array",
    complexity: "O(n)",
    reference: `def lps_array(s: str) -> list[int]:
    lps = [0] * len(s)
    k = 0  # length of the current matched prefix
    for i in range(1, len(s)):
        while k and s[i] != s[k]:
            k = lps[k - 1]  # fall back to the next shorter border
        if s[i] == s[k]:
            k += 1
        lps[i] = k
    return lps
`,
    tests: [
      { args: "\"aabaaab\"", visible: true, note: "example 1" },
      { args: "\"abcd\"", visible: true, note: "example 2" },
      { args: "\"aaaa\"", visible: true, note: "example 3" },
      { args: "\"a\"", note: "one letter" },
      { args: "\"abab\"", note: "abab" },
      { args: "\"abacabab\"", note: "a fallback" },
      { args: "\"aabaabaaa\"", note: "several fallbacks" },
      { gen: "args = ('a' * 10**5,)", large: true, note: "100,000 a's" },
      { gen: "args = ('a' * 50000 + 'b' + 'a' * 49999,)", large: true, note: "a single b in the middle" },
    ],
  },
  hints: [
    "Comparing every prefix with every suffix is O(n²) or worse. Build each value from the previous ones.",
    "Keep k = lps[i − 1]. If s[i] == s[k], lps[i] = k + 1. Otherwise fall back to k = lps[k − 1] (the next shorter border) and try again, until k = 0.",
    "k = 0\nfor i in 1..n-1:\n    while k and s[i] != s[k]: k = lps[k-1]\n    if s[i] == s[k]: k += 1\n    lps[i] = k",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For each prefix, test every border length directly."],
      code: `def lps_array(s: str) -> list[int]:
    out = []
    for i in range(len(s)):
        best = 0
        for k in range(i, 0, -1):
            if all(s[j] == s[i + 1 - k + j] for j in range(k)):
                best = k
                break
        out.append(best)
    return out
`,
      time: "O(n³)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**KMP's prefix function.** Falling back through `lps[k − 1]` visits ever-shorter borders; k rises at most n times in total, so it falls at most n times too.", "To search for a pattern, compute the LPS of `pattern + '#' + text`; values equal to |pattern| mark matches."],
      code: `def lps_array(s: str) -> list[int]:
    lps = [0] * len(s)
    k = 0  # length of the current matched prefix
    for i in range(1, len(s)):
        while k and s[i] != s[k]:
            k = lps[k - 1]  # fall back to the next shorter border
        if s[i] == s[k]:
            k += 1
        lps[i] = k
    return lps
`,
      time: "O(n)",
      space: "O(n)",
      why: "The table at the heart of KMP.",
    },
  ],
  vizInput: "\"aabaaab\"",
};

export default content;
