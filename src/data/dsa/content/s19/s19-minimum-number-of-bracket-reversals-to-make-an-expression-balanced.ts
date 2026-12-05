import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s19-minimum-number-of-bracket-reversals-to-make-an-expression-balanced",
  story: "A string of curly braces typed with some facing the wrong way. Flip as few as possible so they balance.",
  task: [
    "`s` contains only `{` and `}`. One reversal flips a single bracket. Return the minimum reversals to make it balanced, or `-1` if impossible.",
  ],
  examples: [
    { input: "s = '}{{}}{{{'", output: "3", why: "3 flips." },
    { input: "s = '{{}{{{}{{}}{{'", output: "-1", why: "Odd length: -1." },
    { input: "s = '{{}}'", output: "0", why: "Already balanced: 0." },
  ],
  constraints: ["1 ≤ |s| ≤ 10⁵"],
  starter: `def count_reversals(s: str) -> int:
    # Return the fewest flips to balance the braces, or -1.
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_reversals",
    complexity: "O(n)",
    reference: `def count_reversals(s: str) -> int:
    if len(s) % 2:
        return -1
    open_, close = 0, 0  # unmatched '{' and unmatched '}'
    for ch in s:
        if ch == "{":
            open_ += 1
        elif open_:
            open_ -= 1
        else:
            close += 1
    # '}}' needs 1 flip, '{{' needs 1, '}{' needs 2: ceil for each side
    return (open_ + 1) // 2 + (close + 1) // 2
`,
    tests: [
      { args: "\"}{{}}{{{\"", visible: true, note: "example 1" },
      { args: "\"{{}{{{}{{}}{{\"", visible: true, note: "example 2 – odd" },
      { args: "\"{{}}\"", visible: true, note: "example 3" },
      { args: "\"}{\"", note: "both wrong" },
      { args: "\"}}\"", note: "two closers" },
      { args: "\"{{{{\"", note: "four openers" },
      { args: "\"}}}{{{\"", note: "three and three" },
      { gen: "args = (''.join(random.choice('{}') for _ in range(100000)),)", large: true, note: "100,000 random braces" },
      { gen: "args = ('}' * 50000 + '{' * 50000,)", large: true, note: "all backwards" },
    ],
  },
  hints: [
    "Remove every pair that already matches. What kind of string is left?",
    "What remains looks like `}}}…{{{…`: c closers then o openers. Pairs of the same kind need one flip; a leftover `}{` needs two. Answer: ceil(c / 2) + ceil(o / 2); odd length is impossible.",
    "if odd: -1\nscan: match '{' with '}' where possible; count unmatched opens o and closes c\nreturn ceil(o/2) + ceil(c/2)",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Cancel matched pairs with a counter, then count the leftovers.** The leftover shape is always `}…}{…{`."],
      code: `def count_reversals(s: str) -> int:
    if len(s) % 2:
        return -1
    open_, close = 0, 0  # unmatched '{' and unmatched '}'
    for ch in s:
        if ch == "{":
            open_ += 1
        elif open_:
            open_ -= 1
        else:
            close += 1
    # '}}' needs 1 flip, '{{' needs 1, '}{' needs 2: ceil for each side
    return (open_ + 1) // 2 + (close + 1) // 2
`,
      time: "O(n)",
      space: "O(1)",
      why: "Reduce to a canonical form, then the answer is a formula.",
    },
  ],
  vizInput: "\"}{{}}{{{\"",
};

export default content;
