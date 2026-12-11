import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s06-string-to-integer-atoi",
  story: "A form field where people type their age with spaces, signs and stray letters, and the app still has to read a number.",
  task: [
    "Turn the string `s` into a 32-bit signed integer, step by step:",
    "1. Skip leading spaces. 2. Read an optional `+` or `-` sign. 3. Read digits until the first non-digit (or the end). No digits means the result is 0. 4. Clamp the result to the range [−2³¹, 2³¹ − 1].",
  ],
  examples: [
    { input: "s = \"   -042\"", output: "-42", why: "Skip the spaces, read the minus sign, then the digits 042: −42." },
    { input: "s = \"1337c0d3\"", output: "1337", why: "Reading stops at 'c', so the result is 1337." },
    { input: "s = \"words and 987\"", output: "0", why: "The first non-space character isn't a sign or digit, so the result is 0." },
  ],
  constraints: ["0 ≤ len(s) ≤ 200", "s holds English letters, digits, spaces, '+', '-' and '.'"],
  starter: `def my_atoi(s: str) -> int:
    # Read an integer from s, following the four steps.
    pass
`,
  judge: {
    mode: "exact",
    fn: "my_atoi",
    complexity: "O(n)",
    reference: `def my_atoi(s: str) -> int:
    INT_MAX, INT_MIN = 2**31 - 1, -(2**31)
    i, n = 0, len(s)
    while i < n and s[i] == " ":
        i += 1
    sign = 1
    if i < n and s[i] in "+-":
        sign = -1 if s[i] == "-" else 1
        i += 1
    num = 0
    while i < n and s[i].isdigit():
        num = num * 10 + int(s[i])
        if sign * num > INT_MAX:
            return INT_MAX
        if sign * num < INT_MIN:
            return INT_MIN
        i += 1
    return sign * num
`,
    tests: [
      { args: "\"   -042\"", visible: true, note: "example 1" },
      { args: "\"1337c0d3\"", visible: true, note: "example 2" },
      { args: "\"words and 987\"", visible: true, note: "example 3" },
      { args: "\"42\"", note: "plain number" },
      { args: "\"\"", note: "empty string" },
      { args: "\"   \"", note: "only spaces" },
      { args: "\"+-12\"", note: "two signs: 0" },
      { args: "\"-91283472332\"", note: "clamped to the minimum" },
      { args: "\"2147483648\"", note: "one above the maximum" },
      { args: "\"2147483647\"", note: "exactly the maximum" },
      { args: "\"  +0 123\"", note: "stops at the inner space" },
      { args: "\"3.14159\"", note: "stops at the dot" },
      { args: "\"-\"", note: "a sign and nothing else" },
      { args: "\"00000000000000000000000000000012\"", note: "many leading zeros" },
    ],
  },
  hints: [
    "Do the four steps in order with one index moving through the string.",
    "Skip spaces, read at most one sign, then build the number digit by digit (`num = num * 10 + digit`). Clamp as soon as it leaves the 32-bit range.",
    "skip spaces\nread sign\nwhile s[i] is a digit:\n    num = num * 10 + digit\n    if out of range: return the limit\nreturn sign * num",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Collect the sign and digit characters into a new string, then convert it with `int()` and clamp at the end."],
      code: `def my_atoi(s: str) -> int:
    t = s.lstrip(" ")
    sign = ""
    if t and t[0] in "+-":
        sign, t = t[0], t[1:]
    digits = ""
    for ch in t:
        if not ch.isdigit():
            break
        digits += ch
    if not digits:
        return 0
    return max(-(2**31), min(2**31 - 1, int(sign + digits)))
`,
      time: "O(n)",
      space: "O(n)",
      why: "Fine in Python, where int() never overflows. In C++ or Java the number must be checked while it's built.",
    },
    {
      name: "Optimal",
      idea: ["**One index, four steps, clamp early.** Building the number digit by digit and stopping the moment it leaves the range works in any language."],
      code: `def my_atoi(s: str) -> int:
    INT_MAX, INT_MIN = 2**31 - 1, -(2**31)
    i, n = 0, len(s)
    while i < n and s[i] == " ":
        i += 1
    sign = 1
    if i < n and s[i] in "+-":
        sign = -1 if s[i] == "-" else 1
        i += 1
    num = 0
    while i < n and s[i].isdigit():
        num = num * 10 + int(s[i])
        if sign * num > INT_MAX:
            return INT_MAX
        if sign * num < INT_MIN:
            return INT_MIN
        i += 1
    return sign * num
`,
      time: "O(n)",
      space: "O(1)",
      why: "What interviewers want to see: careful handling of every edge case.",
    },
  ],
  vizInput: "\"   -042\"",
};

export default content;
