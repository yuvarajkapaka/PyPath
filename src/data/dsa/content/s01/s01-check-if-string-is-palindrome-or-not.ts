import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-check-if-string-is-palindrome-or-not",
  story: "Shop signs like 'Was it a car or a cat I saw?' read the same both ways once you ignore spaces and punctuation.",
  task: [
    "Given a string `s`, return `True` if it is a palindrome **after** turning capitals into lowercase and removing everything that isn't a letter or digit.",
    "An empty result counts as a palindrome. Inputs stay small enough (at most 500 deep) for a recursive solution to work.",
  ],
  examples: [
    { input: "s = \"A man, a plan, a canal: Panama\"", output: "True", why: "Cleaned: \"amanaplanacanalpanama\", which reads the same both ways." },
    { input: "s = \"race a car\"", output: "False", why: "\"raceacar\" backwards is \"racaecar\"." },
    { input: "s = \" \"", output: "True", why: "Nothing is left after cleaning, so it counts as a palindrome." },
  ],
  constraints: ["1 ≤ len(s) ≤ 500", "printable ASCII characters"],
  starter: `def is_clean_palindrome(s: str) -> bool:
    # Ignore case and non-alphanumeric characters, then check for a palindrome.
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_clean_palindrome",
    complexity: "O(n)",
    reference: `def is_clean_palindrome(s: str) -> bool:
    left, right = 0, len(s) - 1
    while left < right:
        if not s[left].isalnum():
            left += 1
        elif not s[right].isalnum():
            right -= 1
        elif s[left].lower() != s[right].lower():
            return False
        else:
            left += 1
            right -= 1
    return True
`,
    tests: [
      { args: "\"A man, a plan, a canal: Panama\"", visible: true, note: "example 1" },
      { args: "\"race a car\"", visible: true, note: "example 2" },
      { args: "\" \"", visible: true, note: "example 3 – nothing left after cleaning" },
      { args: "\"a\"", note: "one letter" },
      { args: "\"0P\"", note: "a digit and a letter" },
      { args: "\"No lemon, no melon\"", note: "a palindrome with spaces" },
      { args: "\".,!?\"", note: "only punctuation" },
      { args: "\"ab_a\"", note: "an underscore isn't alphanumeric" },
      { args: "\"Abba\" * 100", note: "400 characters" },
      { args: "\"a\" * 249 + \"b\" + \"a\" * 250", note: "500 characters, off-centre mismatch" },
    ],
  },
  hints: [
    "First decide which characters count, then it's an ordinary palindrome check.",
    "Two pointers that **skip** non-alphanumeric characters (`ch.isalnum()`), and compare with `.lower()`.",
    "left, right = 0, len(s) - 1\nwhile left < right:\n    skip non-alphanumerics on either side\n    if lower(s[left]) != lower(s[right]): return False\n    move both inward\nreturn True",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Build the cleaned lowercase string, then compare it with its reverse."],
      code: `def is_clean_palindrome(s: str) -> bool:
    clean = "".join(ch.lower() for ch in s if ch.isalnum())
    return clean == clean[::-1]
`,
      time: "O(n)",
      space: "O(n) for the cleaned copy",
    },
    {
      name: "Better",
      idea: ["The recursive version: clean first, then check the two ends and recurse on the inside."],
      code: `def is_clean_palindrome(s: str) -> bool:
    clean = "".join(ch.lower() for ch in s if ch.isalnum())

    def check(left: int, right: int) -> bool:
        if left >= right:
            return True
        if clean[left] != clean[right]:
            return False
        return check(left + 1, right - 1)

    return check(0, len(clean) - 1)
`,
      time: "O(n)",
      space: "O(n) for the copy and the stack",
      why: "Practises recursion with two moving indexes.",
    },
    {
      name: "Optimal",
      idea: ["Two pointers on the original string, skipping characters that don't count. No cleaned copy."],
      code: `def is_clean_palindrome(s: str) -> bool:
    left, right = 0, len(s) - 1
    while left < right:
        if not s[left].isalnum():
            left += 1
        elif not s[right].isalnum():
            right -= 1
        elif s[left].lower() != s[right].lower():
            return False
        else:
            left += 1
            right -= 1
    return True
`,
      time: "O(n)",
      space: "O(1)",
      why: "No extra string and no stack. It also stops at the first mismatch.",
    },
  ],
  vizInput: "\"Ab,a\"",
};

export default content;
