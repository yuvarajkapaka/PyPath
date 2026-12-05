import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-palindrome-check",
  story: "Words like 'level' and 'racecar' are the same read forwards or backwards.",
  task: [
    "Given a string `s`, return `True` if it reads exactly the same backwards, otherwise `False`.",
    "Compare characters exactly: capitals and spaces count.",
  ],
  examples: [
    { input: "s = \"racecar\"", output: "True", why: "Reversed, it's still racecar." },
    { input: "s = \"abca\"", output: "False", why: "Reversed is acba." },
    { input: "s = \"Aa\"", output: "False", why: "Capital A and small a are different characters." },
  ],
  constraints: ["0 ≤ len(s) ≤ 10⁶"],
  starter: `def is_palindrome(s: str) -> bool:
    # Return True if s equals itself reversed.
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_palindrome",
    complexity: "O(n)",
    reference: `def is_palindrome(s: str) -> bool:
    left, right = 0, len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    return True
`,
    tests: [
      { args: "\"racecar\"", visible: true, note: "example 1" },
      { args: "\"abca\"", visible: true, note: "example 2" },
      { args: "\"Aa\"", visible: true, note: "example 3 – case matters" },
      { args: "\"\"", note: "empty string" },
      { args: "\"z\"", note: "one character" },
      { args: "\"abba\"", note: "even length" },
      { args: "\"ab ba\"", note: "a space in the middle" },
      { args: "\"abcdba\"", note: "fails in the middle" },
      { gen: "h = \"\".join(chr(97 + random.randrange(26)) for _ in range(5 * 10**5))\nargs = (h + h[::-1],)", large: true, note: "a million-character palindrome" },
    ],
  },
  hints: [
    "Compare the first and last characters, then move inward.",
    "Two pointers. Any mismatch means `False`; if they meet, it's `True`.",
    "left, right = 0, len(s) - 1\nwhile left < right:\n    if s[left] != s[right]: return False\n    left += 1; right -= 1\nreturn True",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Compare the string with its reverse `s[::-1]`."],
      code: `def is_palindrome(s: str) -> bool:
    return s == s[::-1]
`,
      time: "O(n)",
      space: "O(n) for the reversed copy",
    },
    {
      name: "Optimal",
      idea: ["Two pointers compare from both ends and stop at the first mismatch."],
      code: `def is_palindrome(s: str) -> bool:
    left, right = 0, len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    return True
`,
      time: "O(n), and it stops early on a mismatch",
      space: "O(1)",
      why: "No copy. (In Python the one-liner is often faster in practice, because slicing runs in C. Both are fine here.)",
    },
  ],
  vizInput: "\"racecar\"",
};

export default content;
