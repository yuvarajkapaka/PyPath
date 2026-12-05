import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s07-generate-parentheses",
  story: "A code editor's autocomplete wants every way to close n open brackets correctly.",
  task: [
    "Given `n`, return every string of `n` pairs of **balanced** parentheses, in any order.",
  ],
  examples: [
    { input: "n = 3", output: "['((()))', '(()())', '(())()', '()(())', '()()()']", why: "((())), (()()), (())(), ()(()), ()()()." },
    { input: "n = 1", output: "['()']", why: "Just ()." },
    { input: "n = 2", output: "['(())', '()()']", why: "(()) and ()()." },
  ],
  constraints: ["1 ≤ n ≤ 9"],
  starter: `def generate_parentheses(n: int) -> list[str]:
    # Return all balanced strings with n pairs of brackets.
    pass
`,
  judge: {
    mode: "unordered",
    fn: "generate_parentheses",
    complexity: "O(4ⁿ / √n)",
    reference: `def generate_parentheses(n: int) -> list[str]:
    out = []

    def build(s: str, opened: int, closed: int) -> None:
        if len(s) == 2 * n:
            out.append(s)
            return
        if opened < n:
            build(s + "(", opened + 1, closed)
        if closed < opened:
            build(s + ")", opened, closed + 1)

    build("", 0, 0)
    return out
`,
    tests: [
      { args: "3", visible: true, note: "example 1" },
      { args: "1", visible: true, note: "example 2" },
      { args: "2", visible: true, note: "example 3" },
      { args: "4", note: "n = 4: 14 strings" },
      { args: "5", note: "n = 5: 42 strings" },
      { args: "6", note: "n = 6" },
      { args: "7", note: "n = 7" },
      { args: "8", note: "n = 8: 1430 strings" },
      { args: "9", large: true, note: "n = 9: 4862 strings" },
    ],
  },
  hints: [
    "Build the string one character at a time. When may you add `(`? When may you add `)`?",
    "Add `(` while you've used fewer than n. Add `)` only while there are more opens than closes, so the string never goes 'negative'.",
    "build(s, opened, closed):\n    if len(s) == 2n: save s\n    if opened < n: build(s + '(', opened + 1, closed)\n    if closed < opened: build(s + ')', opened, closed + 1)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Generate all 2^(2n) strings of brackets and keep the balanced ones."],
      code: `from itertools import product


def generate_parentheses(n: int) -> list[str]:
    out = []
    for chars in product("()", repeat=2 * n):
        depth = 0
        for ch in chars:
            depth += 1 if ch == "(" else -1
            if depth < 0:
                break
        if depth == 0:
            out.append("".join(chars))
    return out
`,
      time: "O(2^(2n) · n)",
      space: "O(n) besides the answer",
      why: "Works for small n, but most of the 4ⁿ strings are thrown away.",
    },
    {
      name: "Optimal",
      idea: ["**Backtracking with two counters.** Only valid prefixes are ever built, so no work is wasted on strings that will be thrown away.", "The number of answers is the n-th Catalan number, which grows like 4ⁿ / n^1.5."],
      code: `def generate_parentheses(n: int) -> list[str]:
    out = []

    def build(s: str, opened: int, closed: int) -> None:
        if len(s) == 2 * n:
            out.append(s)
            return
        if opened < n:
            build(s + "(", opened + 1, closed)
        if closed < opened:
            build(s + ")", opened, closed + 1)

    build("", 0, 0)
    return out
`,
      time: "O(4ⁿ / √n)",
      space: "O(n) recursion depth",
      why: "Every branch ends in an answer.",
    },
  ],
  vizInput: "2",
};

export default content;
