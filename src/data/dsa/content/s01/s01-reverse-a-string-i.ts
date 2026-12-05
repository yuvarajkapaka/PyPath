import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-reverse-a-string-i",
  story: "Unstacking plates: the last plate you put on is the first one you take off.",
  task: [
    "Given a string `s`, return it reversed. Try writing it recursively.",
    "Inputs stay small enough (at most 500 deep) for a recursive solution to work.",
  ],
  examples: [
    { input: "s = \"hello\"", output: "'olleh'", why: "olleh." },
    { input: "s = \"\"", output: "''", why: "An empty string reversed is empty." },
    { input: "s = \"ab\"", output: "'ba'", why: "ba." },
  ],
  constraints: ["0 ≤ len(s) ≤ 500"],
  starter: `def reverse_text(s: str) -> str:
    # Return s reversed. Try recursion.
    pass
`,
  judge: {
    mode: "exact",
    fn: "reverse_text",
    complexity: "O(n)",
    reference: `def reverse_text(s: str) -> str:
    chars = list(s)

    def swap(left: int, right: int) -> None:
        if left >= right:
            return
        chars[left], chars[right] = chars[right], chars[left]
        swap(left + 1, right - 1)

    swap(0, len(chars) - 1)
    return "".join(chars)
`,
    tests: [
      { args: "\"hello\"", visible: true, note: "example 1" },
      { args: "\"\"", visible: true, note: "example 2 – empty" },
      { args: "\"ab\"", visible: true, note: "example 3" },
      { args: "\"x\"", note: "one character" },
      { args: "\"racecar\"", note: "a palindrome" },
      { args: "\"Hello, World!\"", note: "punctuation and capitals" },
      { args: "\"a b c\"", note: "spaces" },
      { args: "\"xyz\" * 166 + \"q\"", note: "the largest input (499 characters)" },
    ],
  },
  hints: [
    "The reverse of a string is: reverse of everything after the first character, then the first character.",
    "Slicing version: `reverse_text(s[1:]) + s[0]`, base case empty string. Or swap the two ends of a list and recurse on the middle.",
    "def reverse_text(s):\n    if s == \"\": return \"\"\n    return reverse_text(s[1:]) + s[0]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Recurse on the rest of the string and put the first character at the end.", "Simple, but each slice and each `+` builds a new string: O(n²) characters copied in total."],
      code: `def reverse_text(s: str) -> str:
    if s == "":
        return s
    return reverse_text(s[1:]) + s[0]
`,
      time: "O(n²) from copying",
      space: "O(n²) total copying, O(n) stack",
    },
    {
      name: "Optimal",
      idea: ["Turn the string into a list once, then recursively swap the two ends and move inward, like the two-pointer reverse.", "Join the list back into a string at the end. (Day to day, `s[::-1]` is the Python way.)"],
      code: `def reverse_text(s: str) -> str:
    chars = list(s)

    def swap(left: int, right: int) -> None:
        if left >= right:
            return
        chars[left], chars[right] = chars[right], chars[left]
        swap(left + 1, right - 1)

    swap(0, len(chars) - 1)
    return "".join(chars)
`,
      time: "O(n)",
      space: "O(n) for the list and the stack",
      why: "Swapping in a list avoids building a new string at every level.",
    },
  ],
  vizInput: "\"hello\"",
};

export default content;
