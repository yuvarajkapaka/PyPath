import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s19-shortest-palindrome",
  story: "Adding as few letters as possible to the front of a word to make it a palindrome.",
  task: [
    "You may only add characters **in front of** `s`. Return the shortest palindrome you can make this way.",
  ],
  examples: [
    { input: "s = 'aacecaaa'", output: "'aaacecaaa'", why: "Add one a: \"aaacecaaa\"." },
    { input: "s = 'abcd'", output: "'dcbabcd'", why: "4 letters: \"dcbabcd\"." },
    { input: "s = 'aba'", output: "'aba'", why: "Already a palindrome: \"aba\"." },
  ],
  constraints: ["0 ≤ |s| ≤ 5 × 10⁴"],
  starter: `def shortest_palindrome(s: str) -> str:
    # Return the shortest palindrome made by adding letters in front.
    pass
`,
  judge: {
    mode: "exact",
    fn: "shortest_palindrome",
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


def shortest_palindrome(s: str) -> str:
    # the longest palindromic prefix of s = the longest prefix of s that is a suffix of reversed(s)
    k = _lps(s + "#" + s[::-1])[-1] if s else 0
    return s[k:][::-1] + s
`,
    tests: [
      { args: "\"aacecaaa\"", visible: true, note: "example 1" },
      { args: "\"abcd\"", visible: true, note: "example 2" },
      { args: "\"aba\"", visible: true, note: "example 3" },
      { args: "\"\"", note: "empty" },
      { args: "\"a\"", note: "one letter" },
      { args: "\"ab\"", note: "two letters" },
      { args: "\"aabba\"", note: "a short palindromic prefix" },
      { gen: "args = ('a' * 25000 + 'b' + 'a' * 24999,)", large: true, note: "50,000 letters, almost a palindrome" },
      { gen: "args = (''.join(random.choice('ab') for _ in range(50000)),)", large: true, note: "50,000 random letters" },
    ],
  },
  hints: [
    "Whatever you add in front mirrors the part of s after its longest **palindromic prefix**. So find that prefix.",
    "The longest palindromic prefix of s is the longest prefix of s that is also a suffix of reversed(s). Compute the LPS array of `s + '#' + reversed(s)`; its last value is that length.",
    "k = lps(s + '#' + s[::-1])[-1]\nreturn s[k:][::-1] + s",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Try prefix lengths from longest to shortest, checking each for being a palindrome."],
      code: `def shortest_palindrome(s: str) -> str:
    for k in range(len(s), -1, -1):
        if s[:k] == s[:k][::-1]:
            return s[k:][::-1] + s
    return s
`,
      time: "O(n²)",
      space: "O(n)",
      why: "Simple; slicing is fast in Python but still quadratic.",
    },
    {
      name: "Optimal",
      idea: ["**KMP on `s + '#' + reverse(s)`.** The separator stops a match from running past the middle."],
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


def shortest_palindrome(s: str) -> str:
    # the longest palindromic prefix of s = the longest prefix of s that is a suffix of reversed(s)
    k = _lps(s + "#" + s[::-1])[-1] if s else 0
    return s[k:][::-1] + s
`,
      time: "O(n)",
      space: "O(n)",
      why: "A palindrome question turned into a prefix-suffix question.",
    },
  ],
  vizInput: "\"aacecaaa\"",
};

export default content;
