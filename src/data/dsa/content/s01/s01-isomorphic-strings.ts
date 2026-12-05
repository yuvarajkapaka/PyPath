import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-isomorphic-strings",
  story: "A secret code where each letter always becomes the same symbol, and no two letters share a symbol.",
  task: [
    "Given two strings `s` and `t` of the same length, return `True` if `t` can be made by replacing each character of `s` with another character.",
    "Every occurrence of a character must map to the same character, and no two different characters may map to the same one. A character may map to itself.",
  ],
  examples: [
    { input: "s = \"egg\", t = \"add\"", output: "True", why: "e→a and g→d work everywhere." },
    { input: "s = \"foo\", t = \"bar\"", output: "False", why: "o would need to become both a and r." },
    { input: "s = \"badc\", t = \"baba\"", output: "False", why: "b→b and d→b: two letters can't share a target." },
  ],
  constraints: ["1 ≤ len(s) = len(t) ≤ 10⁵", "any printable ASCII characters"],
  starter: `def is_isomorphic(s: str, t: str) -> bool:
    # Return True if there's a one-to-one letter mapping from s to t.
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_isomorphic",
    complexity: "O(n)",
    reference: `def is_isomorphic(s: str, t: str) -> bool:
    forward, backward = {}, {}
    for a, b in zip(s, t):
        if forward.get(a, b) != b or backward.get(b, a) != a:
            return False
        forward[a] = b
        backward[b] = a
    return True
`,
    tests: [
      { args: "\"egg\", \"add\"", visible: true, note: "example 1" },
      { args: "\"foo\", \"bar\"", visible: true, note: "example 2" },
      { args: "\"badc\", \"baba\"", visible: true, note: "example 3 – two letters, one target" },
      { args: "\"a\", \"a\"", note: "one letter" },
      { args: "\"ab\", \"aa\"", note: "two letters to one" },
      { args: "\"paper\", \"title\"", note: "a classic yes" },
      { args: "\"abc\", \"abc\"", note: "each maps to itself" },
      { args: "\"13\", \"42\"", note: "digits" },
      { gen: "import string\nalpha = string.ascii_letters + string.digits\nm = dict(zip(alpha, alpha[::-1]))\ns = \"\".join(random.choice(alpha) for _ in range(10**5))\nargs = (s, \"\".join(m[c] for c in s))", large: true, note: "100,000 characters, isomorphic" },
      { gen: "s = \"\".join(chr(97 + random.randrange(26)) for _ in range(10**5))\nargs = (s, s[:-1] + (\"a\" if s[-1] != \"a\" else \"b\"))", large: true, note: "100,000 characters, broken at the very end" },
    ],
  },
  hints: [
    "Track which letter each letter of `s` turns into. Is that enough?",
    "One map isn't enough: \"ab\" → \"aa\" passes a single map. Keep a second map from `t` back to `s`, and check both.",
    "fwd, back = {}, {}\nfor a, b in pairs of (s, t):\n    if fwd.get(a, b) != b or back.get(b, a) != a: return False\n    fwd[a] = b; back[b] = a\nreturn True",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For every pair of positions, check that `s[i] == s[j]` exactly when `t[i] == t[j]`."],
      code: `def is_isomorphic(s: str, t: str) -> bool:
    n = len(s)
    for i in range(n):
        for j in range(i + 1, n):
            if (s[i] == s[j]) != (t[i] == t[j]):
                return False
    return True
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["Two hash maps: `s → t` and `t → s`. Every pair must agree with what's already recorded in both directions."],
      code: `def is_isomorphic(s: str, t: str) -> bool:
    forward, backward = {}, {}
    for a, b in zip(s, t):
        if forward.get(a, b) != b or backward.get(b, a) != a:
            return False
        forward[a] = b
        backward[b] = a
    return True
`,
      time: "O(n)",
      space: "O(k) for k distinct characters",
      why: "One pass instead of comparing every pair.",
    },
  ],
  vizInput: "\"egg\", \"add\"",
};

export default content;
