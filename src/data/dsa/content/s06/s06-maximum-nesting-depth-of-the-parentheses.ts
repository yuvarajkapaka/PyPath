import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s06-maximum-nesting-depth-of-the-parentheses",
  story: "A calculator shows how many brackets deep the most tucked-away number in a formula sits.",
  task: [
    "`s` is a valid expression made of digits, `+ - * /` and brackets. Return the **nesting depth**: the most brackets open at the same time.",
  ],
  examples: [
    { input: "s = \"(1+(2*3)+((8)/4))+1\"", output: "3", why: "The 8 sits inside 3 open brackets." },
    { input: "s = \"1+(2*3)/(2-1)\"", output: "1", why: "Never more than 1 bracket open." },
    { input: "s = \"7\"", output: "0", why: "No brackets: depth 0." },
  ],
  constraints: ["1 ≤ len(s) ≤ 10⁵", "the brackets in s are balanced"],
  starter: `def max_depth(s: str) -> int:
    # Return the most brackets open at once.
    pass
`,
  judge: {
    mode: "exact",
    fn: "max_depth",
    complexity: "O(n)",
    reference: `def max_depth(s: str) -> int:
    depth = best = 0
    for ch in s:
        if ch == "(":
            depth += 1
            best = max(best, depth)
        elif ch == ")":
            depth -= 1
    return best
`,
    tests: [
      { args: "\"(1+(2*3)+((8)/4))+1\"", visible: true, note: "example 1" },
      { args: "\"1+(2*3)/(2-1)\"", visible: true, note: "example 2" },
      { args: "\"7\"", visible: true, note: "example 3 – no brackets" },
      { args: "\"()\"", note: "empty brackets" },
      { args: "\"((((5))))\"", note: "four deep" },
      { args: "\"(1)+((2))+(((3)))\"", note: "depth grows left to right" },
      { args: "\"(((1)))+(2)\"", note: "deepest part first" },
      { args: "\"8*((1*(5+6))*(8/6))\"", note: "mixed operators" },
      { gen: "args = (\"(\" * 50000 + \"1\" + \")\" * 50000,)", large: true, note: "50,000 deep" },
      { gen: "args = (\"(1)+\" * 25000 + \"2\",)", large: true, note: "25,000 shallow groups" },
    ],
  },
  hints: [
    "Read left to right. What changes at each bracket?",
    "Keep a counter: +1 at `(`, −1 at `)`. The answer is the largest value it ever reaches.",
    "depth = best = 0\nfor ch in s:\n    if ch == '(': depth += 1; best = max(best, depth)\n    elif ch == ')': depth -= 1\nreturn best",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Use a real stack: push on `(`, pop on `)`, and record the stack's biggest size."],
      code: `def max_depth(s: str) -> int:
    stack = []
    best = 0
    for ch in s:
        if ch == "(":
            stack.append(ch)
            best = max(best, len(stack))
        elif ch == ")":
            stack.pop()
    return best
`,
      time: "O(n)",
      space: "O(n)",
      why: "The stack only ever holds '(' characters, so its size is all that matters.",
    },
    {
      name: "Optimal",
      idea: ["**A counter instead of a stack.** The stack's size is just a number, so keep the number."],
      code: `def max_depth(s: str) -> int:
    depth = best = 0
    for ch in s:
        if ch == "(":
            depth += 1
            best = max(best, depth)
        elif ch == ")":
            depth -= 1
    return best
`,
      time: "O(n)",
      space: "O(1)",
      why: "Same idea, constant space.",
    },
  ],
  vizInput: "\"(1+(2*3)+((8)/4))+1\"",
};

export default content;
