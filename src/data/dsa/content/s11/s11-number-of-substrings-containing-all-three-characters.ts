import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s11-number-of-substrings-containing-all-three-characters",
  story: "A string of a, b and c beads: how many stretches contain at least one bead of each colour?",
  task: [
    "`s` contains only 'a', 'b' and 'c'. Return the number of substrings that contain **at least one** of each.",
  ],
  examples: [
    { input: "s = \"abcabc\"", output: "10", why: "10 substrings." },
    { input: "s = \"aaacb\"", output: "3", why: "\"aaacb\", \"aacb\", \"acb\": 3." },
    { input: "s = \"abc\"", output: "1", why: "Just the whole string: 1." },
  ],
  constraints: ["3 ≤ len(s) ≤ 10⁵"],
  starter: `def number_of_substrings(s: str) -> int:
    # Count substrings containing a, b and c.
    pass
`,
  judge: {
    mode: "exact",
    fn: "number_of_substrings",
    complexity: "O(n)",
    reference: `def number_of_substrings(s: str) -> int:
    last = {"a": -1, "b": -1, "c": -1}
    total = 0
    for i, ch in enumerate(s):
        last[ch] = i
        total += min(last.values()) + 1
    return total
`,
    tests: [
      { args: "\"abcabc\"", visible: true, note: "example 1" },
      { args: "\"aaacb\"", visible: true, note: "example 2" },
      { args: "\"abc\"", visible: true, note: "example 3" },
      { args: "\"aaa\"", note: "missing letters" },
      { args: "\"cba\"", note: "reversed" },
      { args: "\"abccba\"", note: "palindrome" },
      { args: "\"aabbcc\"", note: "grouped" },
      { gen: "args = ('ab' * 50000 + 'c',)", large: true, note: "100,000 characters, c only at the end" },
      { gen: "args = (''.join(random.choice('abc') for _ in range(10**5)),)", large: true, note: "100,000 random characters" },
    ],
  },
  hints: [
    "Count, for each end position, how many starts give a valid substring.",
    "If a substring ending at i is valid, starting it earlier keeps it valid. The latest valid start is `min(last a, last b, last c)`, so `min(...) + 1` substrings end at i.",
    "last = {a: -1, b: -1, c: -1}\nfor i, ch in enumerate(s):\n    last[ch] = i\n    total += min(last.values()) + 1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["From each start, extend until all three letters appear; then every longer substring also counts."],
      code: `def number_of_substrings(s: str) -> int:
    n = len(s)
    total = 0
    for i in range(n):
        seen = set()
        for j in range(i, n):
            seen.add(s[j])
            if len(seen) == 3:
                total += n - j
                break
    return total
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Count by end position.** The most recent position of each letter tells you the latest start that still contains all three; every earlier start works too."],
      code: `def number_of_substrings(s: str) -> int:
    last = {"a": -1, "b": -1, "c": -1}
    total = 0
    for i, ch in enumerate(s):
        last[ch] = i
        total += min(last.values()) + 1
    return total
`,
      time: "O(n)",
      space: "O(1)",
      why: "One pass and three numbers.",
    },
  ],
  vizInput: "\"abcabc\"",
};

export default content;
