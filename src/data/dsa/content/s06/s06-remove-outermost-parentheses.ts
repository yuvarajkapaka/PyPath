import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s06-remove-outermost-parentheses",
  story: "A stack of nested lunch boxes: take the outer box off each stack and keep everything inside.",
  task: [
    "`s` is a valid parentheses string made of one or more **primitive** parts glued together. A primitive part is a non-empty valid string that can't be split into two smaller valid ones, like `(()())` or `()`.",
    "Remove the outermost pair of brackets from **every** primitive part and return what's left.",
  ],
  examples: [
    { input: "s = \"(()())(())\"", output: "'()()()'", why: "The parts are \"(()())\" and \"(())\". Without their outer pairs: \"()()\" + \"()\"." },
    { input: "s = \"()()\"", output: "''", why: "Each part is just \"()\", so nothing is left." },
    { input: "s = \"((()))\"", output: "'(())'", why: "One part. Removing its outer pair leaves \"(())\"." },
  ],
  constraints: ["1 ≤ len(s) ≤ 10⁵", "s is a valid parentheses string"],
  starter: `def remove_outer_parentheses(s: str) -> str:
    # Drop the outer pair of every primitive part.
    pass
`,
  judge: {
    mode: "exact",
    fn: "remove_outer_parentheses",
    complexity: "O(n)",
    reference: `def remove_outer_parentheses(s: str) -> str:
    out = []
    depth = 0
    for ch in s:
        if ch == "(":
            if depth > 0:  # not the opening bracket of a part
                out.append(ch)
            depth += 1
        else:
            depth -= 1
            if depth > 0:  # not the closing bracket of a part
                out.append(ch)
    return "".join(out)
`,
    tests: [
      { args: "\"(()())(())\"", visible: true, note: "example 1" },
      { args: "\"()()\"", visible: true, note: "example 2" },
      { args: "\"((()))\"", visible: true, note: "example 3" },
      { args: "\"()\"", note: "a single pair" },
      { args: "\"(()())(())(()(()))\"", note: "three parts" },
      { args: "\"(())()\"", note: "a nested part then a flat one" },
      { args: "\"((())())\"", note: "deeper nesting" },
      { args: "\"()(())((()))\"", note: "growing depth" },
      { gen: "args = (\"()\" * 50000,)", large: true, note: "50,000 flat parts" },
      { gen: "args = (\"(\" * 50000 + \")\" * 50000,)", large: true, note: "one part 50,000 deep" },
    ],
  },
  hints: [
    "Track how deep you are. When are you looking at the first or last bracket of a part?",
    "Keep a depth counter. An opening bracket at depth 0 starts a part, and a closing bracket that brings depth back to 0 ends it. Keep every other bracket.",
    "depth = 0\nfor ch in s:\n    if ch == '(':\n        if depth > 0: keep ch\n        depth += 1\n    else:\n        depth -= 1\n        if depth > 0: keep ch",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Split `s` into primitive parts first (cut whenever the balance returns to 0), then join each part without its first and last character."],
      code: `def remove_outer_parentheses(s: str) -> str:
    parts = []
    start = 0
    balance = 0
    for i, ch in enumerate(s):
        balance += 1 if ch == "(" else -1
        if balance == 0:
            parts.append(s[start:i + 1])
            start = i + 1
    return "".join(p[1:-1] for p in parts)
`,
      time: "O(n)",
      space: "O(n)",
      why: "Easy to follow, but builds every part as a separate string.",
    },
    {
      name: "Optimal",
      idea: ["**One depth counter.** Keep a bracket unless it opens at depth 0 or closes back to depth 0."],
      code: `def remove_outer_parentheses(s: str) -> str:
    out = []
    depth = 0
    for ch in s:
        if ch == "(":
            if depth > 0:  # not the opening bracket of a part
                out.append(ch)
            depth += 1
        else:
            depth -= 1
            if depth > 0:  # not the closing bracket of a part
                out.append(ch)
    return "".join(out)
`,
      time: "O(n)",
      space: "O(n) for the answer",
      why: "One pass and no slicing.",
    },
  ],
  vizInput: "\"(()())(())\"",
};

export default content;
