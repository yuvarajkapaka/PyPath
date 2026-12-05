import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s10-valid-paranthesis-checker",
  story: "A smudged equation where some brackets are unreadable: each smudge could be '(', ')' or nothing. Could it be balanced?",
  task: [
    "A string has `(`, `)` and `*`. Each `*` can stand for `(`, `)` or an empty string. Return `True` if some choice makes the brackets balanced.",
  ],
  examples: [
    { input: "s = \"(*)\"", output: "True", why: "Treat * as empty." },
    { input: "s = \"(*))\"", output: "True", why: "Treat * as (." },
    { input: "s = \")*(\"", output: "False", why: "A ) comes before any (." },
  ],
  constraints: ["1 ≤ len(s) ≤ 10⁵"],
  starter: `def check_valid_string(s: str) -> bool:
    # Return True if the * characters can be chosen to balance the string.
    pass
`,
  judge: {
    mode: "exact",
    fn: "check_valid_string",
    complexity: "O(n)",
    reference: `def check_valid_string(s: str) -> bool:
    lo = hi = 0  # the range of possible open-bracket counts
    for ch in s:
        if ch == "(":
            lo += 1
            hi += 1
        elif ch == ")":
            lo -= 1
            hi -= 1
        else:
            lo -= 1
            hi += 1
        if hi < 0:
            return False
        lo = max(lo, 0)
    return lo == 0
`,
    tests: [
      { args: "\"(*)\"", visible: true, note: "example 1" },
      { args: "\"(*))\"", visible: true, note: "example 2" },
      { args: "\")*(\"", visible: true, note: "example 3" },
      { args: "\"*\"", note: "a lone star" },
      { args: "\"((\"", note: "unclosed" },
      { args: "\"(*()\"", note: "star closes" },
      { args: "\"((*)(*))((*\"", note: "too many opens" },
      { args: "\"**))\"", note: "two stars open" },
      { gen: "args = ('(' * 50000 + '*' * 50000,)", large: true, note: "100,000 characters, stars close everything" },
      { gen: "args = ('(*' * 50000 + '((',)", large: true, note: "100,000 characters, two too many" },
    ],
  },
  hints: [
    "Trying all 3ᵏ choices for k stars is hopeless. Track a **range** instead of one count.",
    "Keep `lo` and `hi`: the smallest and largest possible number of unmatched `(`. `(` raises both, `)` lowers both, `*` lowers lo and raises hi. If hi goes negative, fail; clamp lo at 0. At the end, lo must be 0.",
    "lo = hi = 0\nfor ch in s:\n    '(': lo += 1; hi += 1\n    ')': lo -= 1; hi -= 1\n    '*': lo -= 1; hi += 1\n    if hi < 0: return False\n    lo = max(lo, 0)\nreturn lo == 0",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Keep the **set** of every possible open count after each character; `*` turns each count c into c − 1, c and c + 1. Valid if 0 is possible at the end."],
      code: `def check_valid_string(s: str) -> bool:
    possible = {0}
    for ch in s:
        nxt = set()
        for c in possible:
            if ch == "(":
                nxt.add(c + 1)
            elif ch == ")":
                if c > 0:
                    nxt.add(c - 1)
            else:
                nxt.update(x for x in (c - 1, c, c + 1) if x >= 0)
        possible = nxt
        if not possible:
            return False
    return 0 in possible
`,
      time: "O(n²)",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Track the range of possible open counts.** The brute force's set is always a whole range of numbers, so two numbers, lo and hi, describe it. Clamping lo at 0 discards choices that would have gone negative."],
      code: `def check_valid_string(s: str) -> bool:
    lo = hi = 0  # the range of possible open-bracket counts
    for ch in s:
        if ch == "(":
            lo += 1
            hi += 1
        elif ch == ")":
            lo -= 1
            hi -= 1
        else:
            lo -= 1
            hi += 1
        if hi < 0:
            return False
        lo = max(lo, 0)
    return lo == 0
`,
      time: "O(n)",
      space: "O(1)",
      why: "From 3ⁿ choices to two counters.",
    },
  ],
  vizInput: "\"(*))\"",
};

export default content;
