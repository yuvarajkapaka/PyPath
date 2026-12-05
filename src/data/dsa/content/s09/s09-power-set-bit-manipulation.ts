import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s09-power-set-bit-manipulation",
  story: "A word game: list every non-empty set of letters you can keep from a word, in order, as a dictionary would.",
  task: [
    "Given a string `s`, return all its **non-empty subsequences** (keep or drop each character, keeping their order), sorted in lexicographic order. Equal strings coming from different positions are all kept.",
  ],
  examples: [
    { input: "s = \"abc\"", output: "['a', 'ab', 'abc', 'ac', 'b', 'bc', 'c']", why: "a, ab, abc, ac, b, bc, c." },
    { input: "s = \"aa\"", output: "['a', 'a', 'aa']", why: "a, a, aa: the two single a's both count." },
    { input: "s = \"z\"", output: "['z']", why: "Just z." },
  ],
  constraints: ["1 ≤ len(s) ≤ 16"],
  starter: `def all_subsequences(s: str) -> list[str]:
    # Return all 2^n - 1 non-empty subsequences, sorted.
    pass
`,
  judge: {
    mode: "exact",
    fn: "all_subsequences",
    complexity: "O(n · 2ⁿ)",
    reference: `def all_subsequences(s: str) -> list[str]:
    n = len(s)
    out = []
    for mask in range(1, 1 << n):
        out.append("".join(s[i] for i in range(n) if mask >> i & 1))
    return sorted(out)
`,
    tests: [
      { args: "\"abc\"", visible: true, note: "example 1" },
      { args: "\"aa\"", visible: true, note: "example 2 – repeated letter" },
      { args: "\"z\"", visible: true, note: "example 3" },
      { args: "\"ba\"", note: "unsorted letters" },
      { args: "\"abcd\"", note: "four letters" },
      { args: "\"aab\"", note: "a repeat and another" },
      { args: "\"dcba\"", note: "reverse order" },
      { args: "\"abcdefghijklmnop\"", large: true, note: "16 letters: 65,535 strings" },
    ],
  },
  hints: [
    "Each subsequence is a keep/drop choice for every letter: n bits.",
    "Loop `mask` from 1 to 2ⁿ − 1; bit i of `mask` says whether `s[i]` is kept. Collect the strings and sort them.",
    "out = []\nfor mask in 1 .. 2**n - 1:\n    out.append(''.join(s[i] for i in range(n) if mask >> i & 1))\nreturn sorted(out)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["**Recursive.** Take-or-skip recursion over the letters, then sort."],
      code: `def all_subsequences(s: str) -> list[str]:
    out = []

    def go(i: int, cur: str) -> None:
        if i == len(s):
            if cur:
                out.append(cur)
            return
        go(i + 1, cur + s[i])
        go(i + 1, cur)

    go(0, "")
    return sorted(out)
`,
      time: "O(n · 2ⁿ log 2ⁿ)",
      space: "O(n) depth",
      why: "The same tree as in Step 7.",
    },
    {
      name: "Optimal",
      idea: ["**Bitmask enumeration.** Every number from 1 to 2ⁿ − 1 is one subsequence; no recursion needed."],
      code: `def all_subsequences(s: str) -> list[str]:
    n = len(s)
    out = []
    for mask in range(1, 1 << n):
        out.append("".join(s[i] for i in range(n) if mask >> i & 1))
    return sorted(out)
`,
      time: "O(n · 2ⁿ) plus the sort",
      space: "O(1) besides the answer",
      why: "A neat use of bits as a set of choices.",
    },
  ],
  vizInput: "\"abc\"",
};

export default content;
