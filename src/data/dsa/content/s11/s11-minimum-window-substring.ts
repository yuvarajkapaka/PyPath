import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s11-minimum-window-substring",
  story: "A scavenger hunt: find the shortest stretch of a long street that has every item on your list (with repeats) in its shops.",
  task: [
    "Return the **shortest substring** of `s` containing every character of `t`, counting duplicates. If there are several of that length, return the one that starts first. Return `\"\"` if there is none.",
  ],
  examples: [
    { input: "s = \"ADOBECODEBANC\", t = \"ABC\"", output: "'BANC'", why: "\"BANC\"." },
    { input: "s = \"a\", t = \"a\"", output: "'a'", why: "\"a\"." },
    { input: "s = \"a\", t = \"aa\"", output: "''", why: "Only one a: \"\"." },
  ],
  constraints: ["1 ≤ len(s), len(t) ≤ 10⁵", "letters"],
  starter: `def min_window(s: str, t: str) -> str:
    # Return the shortest substring of s that contains all of t (with counts).
    pass
`,
  judge: {
    mode: "exact",
    fn: "min_window",
    complexity: "O(len(s) + len(t))",
    reference: `def min_window(s: str, t: str) -> str:
    from collections import Counter

    need = Counter(t)
    missing = len(t)
    left = 0
    best_len, best_start = float("inf"), 0
    for right, ch in enumerate(s):
        if need[ch] > 0:
            missing -= 1
        need[ch] -= 1
        if missing == 0:
            while need[s[left]] < 0:
                need[s[left]] += 1
                left += 1
            if right - left + 1 < best_len:
                best_len, best_start = right - left + 1, left
            need[s[left]] += 1
            missing += 1
            left += 1
    return "" if best_len == float("inf") else s[best_start:best_start + best_len]
`,
    tests: [
      { args: "\"ADOBECODEBANC\", \"ABC\"", visible: true, note: "example 1" },
      { args: "\"a\", \"a\"", visible: true, note: "example 2" },
      { args: "\"a\", \"aa\"", visible: true, note: "example 3 – not enough" },
      { args: "\"ab\", \"b\"", note: "a single character" },
      { args: "\"abc\", \"d\"", note: "missing letter" },
      { args: "\"aaflslflsldkalskaaa\", \"aaa\"", note: "repeated letters" },
      { args: "\"abcabc\", \"abc\"", note: "a tie: the first wins" },
      { args: "\"bba\", \"ab\"", note: "at the end" },
      { gen: "args = ('a' * 99999 + 'b', 'ab')", large: true, note: "100,000 characters, answer at the end" },
      { gen: "args = (''.join(random.choice('abcdefghij') for _ in range(10**5)), 'abcdefghijabc')", large: true, note: "100,000 random letters" },
    ],
  },
  hints: [
    "Expand a window until it covers `t`, then shrink it from the left as far as it stays covering. That's one candidate; keep going.",
    "Track `need[c]` (how many more of c the window still needs; it can go negative for extras) and `missing` (total still needed). When `missing` hits 0, drop extra characters from the left, record, then give up the left character to look for the next window.",
    "need = Counter(t); missing = len(t)\nfor right, ch in enumerate(s):\n    if need[ch] > 0: missing -= 1\n    need[ch] -= 1\n    if missing == 0:\n        while need[s[left]] < 0: need[s[left]] += 1; left += 1\n        record the window if shorter\n        need[s[left]] += 1; missing += 1; left += 1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["From each start, extend until the window covers t; keep the shortest."],
      code: `def min_window(s: str, t: str) -> str:
    from collections import Counter

    best = ""
    for i in range(len(s)):
        need = Counter(t)
        missing = len(t)
        for j in range(i, len(s)):
            if need[s[j]] > 0:
                missing -= 1
            need[s[j]] -= 1
            if missing == 0:
                if not best or j - i + 1 < len(best):
                    best = s[i:j + 1]
                break
    return best
`,
      time: "O(n²)",
      space: "O(alphabet)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Expand to cover, shrink to minimise.** The counter `missing` tells in O(1) whether the window covers t. Each character enters and leaves the window once.", "Recording only strictly shorter windows keeps the first one among equals."],
      code: `def min_window(s: str, t: str) -> str:
    from collections import Counter

    need = Counter(t)
    missing = len(t)
    left = 0
    best_len, best_start = float("inf"), 0
    for right, ch in enumerate(s):
        if need[ch] > 0:
            missing -= 1
        need[ch] -= 1
        if missing == 0:
            while need[s[left]] < 0:
                need[s[left]] += 1
                left += 1
            if right - left + 1 < best_len:
                best_len, best_start = right - left + 1, left
            need[s[left]] += 1
            missing += 1
            left += 1
    return "" if best_len == float("inf") else s[best_start:best_start + best_len]
`,
      time: "O(len(s) + len(t))",
      space: "O(alphabet)",
      why: "The hardest classic sliding-window problem, in one pass.",
    },
  ],
  vizInput: "\"ADOBECODEBANC\", \"ABC\"",
};

export default content;
