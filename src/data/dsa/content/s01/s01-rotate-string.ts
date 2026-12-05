import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-rotate-string",
  story: "A rotating sign shows 'OPEN' — after a few turns, could it be showing 'ENOP'?",
  task: [
    "Given strings `s` and `goal`, return `True` if `s` can become `goal` after some number of shifts.",
    "A shift moves the first character of `s` to the end: `\"abcde\"` → `\"bcdea\"`.",
  ],
  examples: [
    { input: "s = \"abcde\", goal = \"cdeab\"", output: "True", why: "Two shifts: bcdea, then cdeab." },
    { input: "s = \"abcde\", goal = \"abced\"", output: "False", why: "No rotation swaps the last two letters." },
    { input: "s = \"aa\", goal = \"a\"", output: "False", why: "Different lengths can never match." },
  ],
  constraints: ["1 ≤ len(s), len(goal) ≤ 5 × 10⁵", "lowercase English letters"],
  starter: `def rotate_string(s: str, goal: str) -> bool:
    # Return True if some rotation of s equals goal.
    pass
`,
  judge: {
    mode: "exact",
    fn: "rotate_string",
    complexity: "O(n)",
    reference: `def rotate_string(s: str, goal: str) -> bool:
    return len(s) == len(goal) and goal in s + s
`,
    tests: [
      { args: "\"abcde\", \"cdeab\"", visible: true, note: "example 1" },
      { args: "\"abcde\", \"abced\"", visible: true, note: "example 2" },
      { args: "\"aa\", \"a\"", visible: true, note: "example 3 – lengths differ" },
      { args: "\"a\", \"a\"", note: "one letter" },
      { args: "\"abc\", \"abc\"", note: "zero shifts" },
      { args: "\"abab\", \"baba\"", note: "repeating letters" },
      { args: "\"abc\", \"acb\"", note: "same letters, wrong order" },
      { args: "\"abcde\", \"eabcd\"", note: "four shifts" },
      { gen: "s = \"\".join(chr(97 + random.randrange(26)) for _ in range(10**5))\nk = 54321\nargs = (s, s[k:] + s[:k])", large: true, note: "100,000 letters, rotated" },
      { gen: "args = (\"a\" * (5 * 10**5 - 1) + \"b\", \"a\" * 5 * 10**5)", large: true, note: "500,000 letters that never match" },
    ],
  },
  hints: [
    "Write out every rotation of \"abc\": abc, bca, cab. Now look at \"abcabc\".",
    "Every rotation of `s` appears inside `s + s`. Check the lengths match, then check `goal in s + s`.",
    "return len(s) == len(goal) and goal is a substring of s + s",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Build every rotation `s[k:] + s[:k]` and compare it with `goal`."],
      code: `def rotate_string(s: str, goal: str) -> bool:
    if len(s) != len(goal):
        return False
    for k in range(len(s)):
        if s[k:] + s[:k] == goal:
            return True
    return False
`,
      time: "O(n²): n rotations, each built and compared in O(n)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Doubling trick:** `s + s` contains every rotation of `s` as a substring. Check the lengths, then search `goal in s + s`.", "Python's substring search is fast in practice; a guaranteed O(n) bound needs KMP, which you'll meet in Step 19."],
      code: `def rotate_string(s: str, goal: str) -> bool:
    return len(s) == len(goal) and goal in s + s
`,
      time: "O(n) in practice",
      space: "O(n) for `s + s`",
      why: "One substring search replaces n rotations.",
    },
  ],
  vizInput: "\"abcde\", \"cdeab\"",
};

export default content;
