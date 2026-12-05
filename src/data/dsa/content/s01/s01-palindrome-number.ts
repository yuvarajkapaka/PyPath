import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-palindrome-number",
  story: "A car number plate like 12321 reads the same from the front and from the back mirror.",
  task: [
    "Given an integer `x`, return `True` if it reads the same forwards and backwards, otherwise `False`.",
    "Negative numbers are never palindromes (`-121` backwards is `121-`).",
  ],
  examples: [
    { input: "x = 121", output: "True", why: "121 backwards is 121." },
    { input: "x = -121", output: "False", why: "The minus sign would end up at the back." },
    { input: "x = 10", output: "False", why: "Backwards it's 01, which isn't 10." },
  ],
  constraints: ["-2³¹ ≤ x ≤ 2³¹ - 1"],
  starter: `def is_palindrome_number(x: int) -> bool:
    # Return True if x reads the same both ways.
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_palindrome_number",
    complexity: "O(log x)",
    reference: `def is_palindrome_number(x: int) -> bool:
    if x < 0 or (x % 10 == 0 and x != 0):
        return False
    half = 0
    while x > half:
        half = half * 10 + x % 10
        x //= 10
    return x == half or x == half // 10
`,
    tests: [
      { args: "121", visible: true, note: "example 1" },
      { args: "-121", visible: true, note: "example 2 – negative" },
      { args: "10", visible: true, note: "example 3 – trailing zero" },
      { args: "0", note: "zero" },
      { args: "7", note: "one digit" },
      { args: "1221", note: "even length" },
      { args: "12321", note: "odd length" },
      { args: "123", note: "not a palindrome" },
      { args: "1000021", note: "same ends, different middle" },
      { args: "2147447412", note: "a 10-digit palindrome" },
      { args: "2**31 - 1", note: "the largest input" },
    ],
  },
  hints: [
    "Can you reverse the number with the digit loop and compare? What about negatives?",
    "Reversing the whole number works. Neater: reverse only the back half and stop when it reaches the front half.",
    "if x < 0 or (x ends in 0 and x != 0): return False\nhalf = 0\nwhile x > half:\n    half = half*10 + x%10; x //= 10\nreturn x == half or x == half // 10",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Compare the number's text with its reverse."],
      code: `def is_palindrome_number(x: int) -> bool:
    s = str(x)
    return s == s[::-1]
`,
      time: "O(log x)",
      space: "O(log x) for the strings",
    },
    {
      name: "Better",
      idea: ["Reverse the whole number with the digit loop and compare it with the original."],
      code: `def is_palindrome_number(x: int) -> bool:
    if x < 0:
        return False
    original, rev = x, 0
    while x > 0:
        rev = rev * 10 + x % 10
        x //= 10
    return rev == original
`,
      time: "O(log x)",
      space: "O(1)",
      why: "No strings. But it reverses every digit, and in fixed-size languages the full reverse can overflow.",
    },
    {
      name: "Optimal",
      idea: ["Reverse only the back half. When the reversed half becomes at least as big as what's left, you've reached the middle.", "For odd lengths the middle digit sits at the end of `half`, so drop it with `half // 10`. Numbers ending in 0 (except 0) are ruled out first."],
      code: `def is_palindrome_number(x: int) -> bool:
    if x < 0 or (x % 10 == 0 and x != 0):
        return False
    half = 0
    while x > half:
        half = half * 10 + x % 10
        x //= 10
    return x == half or x == half // 10
`,
      time: "O(log x): half the digits",
      space: "O(1)",
      why: "Half the work of the full reverse, and the reversed half can never overflow.",
    },
  ],
  vizInput: "12321",
};

export default content;
