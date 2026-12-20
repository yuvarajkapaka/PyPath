import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-wildcard-matching",
  story: "A file search where '?' stands for any single character and '*' for any run of characters (even none).",
  task: [
    "Return `True` if pattern `p` matches the **whole** string `s`. In `p`, `?` matches any one character and `*` matches any sequence (including empty).",
  ],
  examples: [
    { input: "s = 'aa', p = 'a'", output: "False", why: "Too short: False." },
    { input: "s = 'aa', p = '*'", output: "True", why: "A star: True." },
    { input: "s = 'cb', p = '?a'", output: "False", why: "Second letter differs: False." },
  ],
  constraints: ["0 ≤ |s|, |p| ≤ 1000"],
  starter: `def is_match(s: str, p: str) -> bool:
    # Return True if the wildcard pattern matches all of s.
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_match",
    complexity: "O(|s| · |p|)",
    reference: `def is_match(s: str, p: str) -> bool:
    n = len(s)
    prev = [True] + [False] * n  # prev[i]: the pattern so far matches s[:i]
    for pc in p:
        cur = [False] * (n + 1)
        if pc == "*":
            cur[0] = prev[0]
            for i in range(1, n + 1):
                cur[i] = prev[i] or cur[i - 1]  # * matches nothing, or one more character
        else:
            for i in range(1, n + 1):
                cur[i] = prev[i - 1] and (pc == "?" or pc == s[i - 1])
        prev = cur
    return prev[n]
`,
    tests: [
      { args: "\"aa\", \"a\"", visible: true, note: "example 1" },
      { args: "\"aa\", \"*\"", visible: true, note: "example 2" },
      { args: "\"cb\", \"?a\"", visible: true, note: "example 3" },
      { args: "\"\", \"\"", note: "both empty" },
      { args: "\"\", \"***\"", note: "stars match nothing" },
      { args: "\"adceb\", \"*a*b\"", note: "stars around letters" },
      { args: "\"acdcb\", \"a*c?b\"", note: "a near miss" },
      { args: "\"abc\", \"a?c\"", note: "a question mark" },
      { gen: "args = ('a' * 1000, '*' + 'a*' * 400 + 'b')", large: true, note: "1000 a's, a pattern needing a b" },
      { gen: "s = ''.join(random.choice('ab') for _ in range(1000))\np = ''.join(ch if random.random() < 0.6 else random.choice('?*') for ch in s)\nargs = (s, p)", large: true, note: "a random 1000-letter match" },
    ],
  },
  hints: [
    "Process the pattern character by character, tracking which prefixes of s it can match so far.",
    "`dp[j][i]` = p[:j] matches s[:i]. A letter or ? extends a match by one character; * either matches nothing (dp[j − 1][i]) or swallows one more character (dp[j][i − 1]).",
    "prev = [True, False, ...]\nfor pc in p:\n    '*': cur[i] = prev[i] or cur[i-1]\n    else: cur[i] = prev[i-1] and (pc == '?' or pc == s[i-1])\nreturn prev[n]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Backtrack: try every length for each `*`."],
      code: `def is_match(s: str, p: str) -> bool:
    stack = [(0, 0)]
    while stack:
        i, j = stack.pop()
        if j == len(p):
            if i == len(s):
                return True
            continue
        if p[j] == "*":
            for k in range(i, len(s) + 1):
                stack.append((k, j + 1))
        elif i < len(s) and (p[j] == "?" or p[j] == s[i]):
            stack.append((i + 1, j + 1))
    return False
`,
      time: "exponential",
      space: "O(|s| · |p|)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**DP over (pattern prefix, string prefix).** Each state is decided once, however many stars there are."],
      code: `def is_match(s: str, p: str) -> bool:
    n = len(s)
    prev = [True] + [False] * n  # prev[i]: the pattern so far matches s[:i]
    for pc in p:
        cur = [False] * (n + 1)
        if pc == "*":
            cur[0] = prev[0]
            for i in range(1, n + 1):
                cur[i] = prev[i] or cur[i - 1]  # * matches nothing, or one more character
        else:
            for i in range(1, n + 1):
                cur[i] = prev[i - 1] and (pc == "?" or pc == s[i - 1])
        prev = cur
    return prev[n]
`,
      time: "O(n · m)",
      space: "O(n)",
      why: "Backtracking with repeated states is a DP waiting to happen.",
    },
  ],
  vizInput: "\"adceb\", \"*a*b\"",
};

export default content;
