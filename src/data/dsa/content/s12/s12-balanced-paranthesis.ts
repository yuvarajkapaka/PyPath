import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s12-balanced-paranthesis",
  story: "A code editor highlights unmatched brackets. Decide whether a line's brackets all pair up properly.",
  task: [
    "`s` contains only the characters `()[]{}`. Return `True` if every opening bracket is closed by the **same type** of bracket in the **right order**.",
  ],
  examples: [
    { input: "s = \"()[]{}\"", output: "True", why: "Each pair closes in turn." },
    { input: "s = \"([)]\"", output: "False", why: "The ] arrives while ( is still open." },
    { input: "s = \"{[]}\"", output: "True", why: "Properly nested." },
  ],
  constraints: ["1 ≤ len(s) ≤ 10⁵"],
  starter: `def is_valid(s: str) -> bool:
    # Return True if the brackets are balanced and properly nested.
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_valid",
    complexity: "O(n)",
    reference: `def is_valid(s: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)
    return not stack
`,
    tests: [
      { args: "\"()[]{}\"", visible: true, note: "example 1" },
      { args: "\"([)]\"", visible: true, note: "example 2 – crossed" },
      { args: "\"{[]}\"", visible: true, note: "example 3 – nested" },
      { args: "\"(\"", note: "unclosed" },
      { args: "\")\"", note: "closes nothing" },
      { args: "\"(]\"", note: "wrong type" },
      { args: "\"((()))[{}]\"", note: "deep and wide" },
      { args: "\"][\"", note: "backwards" },
      { gen: "args = ('(' * 50000 + ')' * 50000,)", large: true, note: "100,000 characters, deeply nested" },
      { gen: "args = ('([{}])' * 16666 + '(',)", large: true, note: "100,000 characters, one left open" },
    ],
  },
  hints: [
    "The most recently opened bracket must be the first one closed. Which structure gives you 'most recent first'?",
    "Push every opening bracket. For a closing bracket, the stack's top must be its partner; pop it. At the end the stack must be empty.",
    "for ch in s:\n    closing: if not stack or stack.pop() != partner: return False\n    opening: stack.append(ch)\nreturn not stack",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Repeatedly delete adjacent pairs `()`, `[]`, `{}` until nothing changes; balanced strings vanish."],
      code: `def is_valid(s: str) -> bool:
    while True:
        shorter = s.replace("()", "").replace("[]", "").replace("{}", "")
        if shorter == s:
            return s == ""
        s = shorter
`,
      time: "O(n²)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**A stack of open brackets.** Each closing bracket must match the top; anything else is a mismatch."],
      code: `def is_valid(s: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)
    return not stack
`,
      time: "O(n)",
      space: "O(n)",
      why: "One pass; the textbook stack problem.",
    },
  ],
  vizInput: "\"{[()]}\"",
};

export default content;
