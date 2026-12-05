import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-edit-distance",
  story: "A spell-checker measuring how far a typo is from a real word: each insert, delete or replace costs one.",
  task: [
    "Return the minimum number of operations (insert a character, delete a character, replace a character) to turn `a` into `b`.",
  ],
  examples: [
    { input: "a = 'horse', b = 'ros'", output: "3", why: "Replace h with r, delete r, delete e: 3." },
    { input: "a = 'intention', b = 'execution'", output: "5", why: "Two 9-letter words: 5." },
    { input: "a = '', b = 'abc'", output: "3", why: "3 insertions." },
  ],
  constraints: ["0 ≤ |a|, |b| ≤ 1000"],
  starter: `def edit_distance(a: str, b: str) -> int:
    # Return the edit distance between a and b.
    pass
`,
  judge: {
    mode: "exact",
    fn: "edit_distance",
    complexity: "O(|a| · |b|)",
    reference: `def edit_distance(a: str, b: str) -> int:
    m = len(b)
    prev = list(range(m + 1))  # turning '' into b[:j] takes j insertions
    for i, ca in enumerate(a, 1):
        cur = [i] + [0] * m
        for j in range(1, m + 1):
            if ca == b[j - 1]:
                cur[j] = prev[j - 1]
            else:
                cur[j] = 1 + min(prev[j - 1], prev[j], cur[j - 1])  # replace, delete, insert
        prev = cur
    return prev[m]
`,
    tests: [
      { args: "\"horse\", \"ros\"", visible: true, note: "example 1" },
      { args: "\"intention\", \"execution\"", visible: true, note: "example 2" },
      { args: "\"\", \"abc\"", visible: true, note: "example 3" },
      { args: "\"abc\", \"\"", note: "to empty" },
      { args: "\"\", \"\"", note: "both empty" },
      { args: "\"kitten\", \"sitting\"", note: "kitten → sitting" },
      { args: "\"abc\", \"abc\"", note: "identical" },
      { gen: "a = ''.join(random.choice('abcd') for _ in range(1000))\nb = ''.join(random.choice('abcd') for _ in range(1000))\nargs = (a, b)", large: true, note: "two 1000-letter strings" },
      { gen: "a = ''.join(random.choice('abc') for _ in range(1000))\nb = ''.join(random.choice('abc') for _ in range(100))\nargs = (a, b)", large: true, note: "1000 vs 100 letters" },
    ],
  },
  hints: [
    "Look at the last letters. If they match, no cost. Otherwise try each of the three operations.",
    "`dp[i][j]` for a[:i] → b[:j]: equal last letters → dp[i − 1][j − 1]; else 1 + min(replace: dp[i − 1][j − 1], delete: dp[i − 1][j], insert: dp[i][j − 1]). Base cases: dp[i][0] = i, dp[0][j] = j.",
    "row 0 = 0..m\nfor each i: cur[0] = i; cur[j] = prev[j-1] if match else 1 + min(prev[j-1], prev[j], cur[j-1])",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**The Levenshtein DP with two rows.** The base cases (all inserts, all deletes) matter as much as the transition."],
      code: `def edit_distance(a: str, b: str) -> int:
    m = len(b)
    prev = list(range(m + 1))  # turning '' into b[:j] takes j insertions
    for i, ca in enumerate(a, 1):
        cur = [i] + [0] * m
        for j in range(1, m + 1):
            if ca == b[j - 1]:
                cur[j] = prev[j - 1]
            else:
                cur[j] = 1 + min(prev[j - 1], prev[j], cur[j - 1])  # replace, delete, insert
        prev = cur
    return prev[m]
`,
      time: "O(n · m)",
      space: "O(m)",
      why: "One of the most used DPs in practice.",
    },
  ],
  vizInput: "\"horse\", \"ros\"",
};

export default content;
