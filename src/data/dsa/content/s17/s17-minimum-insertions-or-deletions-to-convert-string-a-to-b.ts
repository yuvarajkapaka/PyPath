import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-minimum-insertions-or-deletions-to-convert-string-a-to-b",
  story: "An editor that can only insert or delete characters: how many keystrokes turn one word into another?",
  task: [
    "Return the minimum number of single-character **insertions and deletions** to turn `a` into `b`.",
  ],
  examples: [
    { input: "a = 'heap', b = 'pea'", output: "3", why: "Delete h and p, insert p: 3." },
    { input: "a = 'abc', b = 'abc'", output: "0", why: "Same: 0." },
    { input: "a = 'geeksforgeeks', b = 'geeks'", output: "8", why: "8 deletions." },
  ],
  constraints: ["1 ≤ |a|, |b| ≤ 1000"],
  starter: `def min_operations(a: str, b: str) -> int:
    # Return the fewest insertions + deletions to turn a into b.
    pass
`,
  judge: {
    mode: "exact",
    fn: "min_operations",
    complexity: "O(|a| · |b|)",
    reference: `def min_operations(a: str, b: str) -> int:
    m = len(b)
    prev = [0] * (m + 1)
    for ca in a:
        cur = [0] * (m + 1)
        for j in range(1, m + 1):
            if ca == b[j - 1]:
                cur[j] = prev[j - 1] + 1
            else:
                cur[j] = cur[j - 1] if cur[j - 1] > prev[j] else prev[j]
        prev = cur
    return len(a) + len(b) - 2 * prev[m]  # delete what a doesn't share, insert what b needs
`,
    tests: [
      { args: "\"heap\", \"pea\"", visible: true, note: "example 1" },
      { args: "\"abc\", \"abc\"", visible: true, note: "example 2" },
      { args: "\"geeksforgeeks\", \"geeks\"", visible: true, note: "example 3" },
      { args: "\"a\", \"b\"", note: "one swap" },
      { args: "\"abc\", \"def\"", note: "nothing shared" },
      { args: "\"ab\", \"ba\"", note: "swapped" },
      { args: "\"sea\", \"eat\"", note: "sea → eat" },
      { gen: "a = ''.join(random.choice('abcd') for _ in range(1000))\nb = ''.join(random.choice('abcd') for _ in range(1000))\nargs = (a, b)", large: true, note: "two 1000-letter strings" },
      { gen: "a = ''.join(random.choice('ab') for _ in range(1000))\nb = ''.join(random.choice('ab') for _ in range(500))\nargs = (a, b)", large: true, note: "1000 vs 500 letters" },
    ],
  },
  hints: [
    "The letters you never touch form a common subsequence. Keep as many as possible.",
    "Keep the LCS. Delete the other |a| − LCS letters of a, insert the other |b| − LCS letters of b.",
    "L = lcs(a, b)\nreturn len(a) + len(b) - 2 * L",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**|a| + |b| − 2 · LCS.**"],
      code: `def min_operations(a: str, b: str) -> int:
    m = len(b)
    prev = [0] * (m + 1)
    for ca in a:
        cur = [0] * (m + 1)
        for j in range(1, m + 1):
            if ca == b[j - 1]:
                cur[j] = prev[j - 1] + 1
            else:
                cur[j] = cur[j - 1] if cur[j - 1] > prev[j] else prev[j]
        prev = cur
    return len(a) + len(b) - 2 * prev[m]  # delete what a doesn't share, insert what b needs
`,
      time: "O(n · m)",
      space: "O(m)",
      why: "LCS measures how much survives.",
    },
  ],
  vizInput: "\"heap\", \"pea\"",
};

export default content;
