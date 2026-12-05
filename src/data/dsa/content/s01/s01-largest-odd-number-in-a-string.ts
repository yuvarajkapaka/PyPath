import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-largest-odd-number-in-a-string",
  story: "A long serial number is printed on a receipt; you can tear off its end. What's the biggest odd number you can keep?",
  task: [
    "Given a string `num` of digits (with no leading zeros), return the largest-valued **odd** number that is a non-empty substring of `num`.",
    "Return it as a string, or `\"\"` if there is no odd number.",
  ],
  examples: [
    { input: "num = \"52\"", output: "'5'", why: "\"5\" is the only odd substring." },
    { input: "num = \"4206\"", output: "''", why: "Every digit is even, so no odd number exists." },
    { input: "num = \"35427\"", output: "'35427'", why: "It already ends in 7, so the whole string is odd." },
  ],
  constraints: ["1 ≤ len(num) ≤ 10⁶", "num has only digits and no leading zeros"],
  starter: `def largest_odd_number(num: str) -> str:
    # Return the largest odd number that is a substring of num.
    pass
`,
  judge: {
    mode: "exact",
    fn: "largest_odd_number",
    complexity: "O(n)",
    reference: `def largest_odd_number(num: str) -> str:
    for i in range(len(num) - 1, -1, -1):
        if num[i] in "13579":
            return num[: i + 1]
    return ""
`,
    tests: [
      { args: "\"52\"", visible: true, note: "example 1" },
      { args: "\"4206\"", visible: true, note: "example 2 – no odd digit" },
      { args: "\"35427\"", visible: true, note: "example 3 – already odd" },
      { args: "\"7\"", note: "one odd digit" },
      { args: "\"8\"", note: "one even digit" },
      { args: "\"10\"", note: "the odd digit is first" },
      { args: "\"123456\"", note: "the last odd digit is in the middle" },
      { args: "\"9000000\"", note: "odd only at the start" },
      { gen: "args = (\"1\" + \"2\" * (10**6 - 1),)", large: true, note: "a million digits, odd only at the start" },
      { gen: "args = (\"8\" * (10**6 - 1) + \"3\",)", large: true, note: "a million digits, odd at the end" },
    ],
  },
  hints: [
    "A number is odd exactly when its last digit is odd. Which substring is the largest?",
    "Longer numbers (with no leading zeros) are bigger. So keep as much of the front as possible: cut right after the **last** odd digit.",
    "for i from len(num)-1 down to 0:\n    if num[i] is odd: return num[:i+1]\nreturn \"\"",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every substring, keep the odd ones, and track the largest by value."],
      code: `def largest_odd_number(num: str) -> str:
    best = ""
    for i in range(len(num)):
        for j in range(i + 1, len(num) + 1):
            part = num[i:j]
            if part[-1] in "13579" and (best == "" or int(part) > int(best)):
                best = part
    return best
`,
      time: "O(n³) (n² substrings, each converted in O(n))",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["Oddness depends only on the last digit, and a longer prefix is always bigger. So the answer is the prefix ending at the last odd digit.", "Scan from the right; the first odd digit you meet decides the answer."],
      code: `def largest_odd_number(num: str) -> str:
    for i in range(len(num) - 1, -1, -1):
        if num[i] in "13579":
            return num[: i + 1]
    return ""
`,
      time: "O(n)",
      space: "O(1) extra (the answer is a slice)",
      why: "One observation removes all the searching.",
    },
  ],
  vizInput: "\"35427\"",
};

export default content;
