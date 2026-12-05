import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-palindrome-partitioning-ii",
  story: "Cutting a ribbon of letters into pieces that each read the same both ways, with as few cuts as possible.",
  task: [
    "Return the minimum number of cuts needed to split `s` into pieces that are all palindromes.",
  ],
  examples: [
    { input: "s = 'aab'", output: "1", why: "\"aa\" | \"b\": 1." },
    { input: "s = 'a'", output: "0", why: "One letter: 0." },
    { input: "s = 'ab'", output: "1", why: "2 letters: 1." },
  ],
  constraints: ["1 ≤ |s| ≤ 1500"],
  starter: `def min_cut(s: str) -> int:
    # Return the fewest cuts so every piece is a palindrome.
    pass
`,
  judge: {
    mode: "exact",
    fn: "min_cut",
    complexity: "O(n²)",
    reference: `def min_cut(s: str) -> int:
    n = len(s)
    cuts = list(range(-1, n))  # cuts[i]: fewest cuts for s[:i]; cuts[0] = -1 so a whole palindrome needs 0
    for center in range(n):
        for lo, hi in ((center, center), (center, center + 1)):  # odd and even palindromes
            while lo >= 0 and hi < n and s[lo] == s[hi]:
                if cuts[lo] + 1 < cuts[hi + 1]:
                    cuts[hi + 1] = cuts[lo] + 1  # s[lo..hi] is a palindrome: one piece after s[:lo]
                lo -= 1
                hi += 1
    return cuts[n]
`,
    tests: [
      { args: "\"aab\"", visible: true, note: "example 1" },
      { args: "\"a\"", visible: true, note: "example 2" },
      { args: "\"ab\"", visible: true, note: "example 3" },
      { args: "\"racecar\"", note: "already a palindrome" },
      { args: "\"abcde\"", note: "every letter alone" },
      { args: "\"abacdc\"", note: "aba | cdc" },
      { args: "\"aabbaa\"", note: "even palindrome" },
      { args: "\"banana\"", note: "b | anana" },
      { gen: "args = (''.join(random.choice('ab') for _ in range(1500)),)", large: true, note: "1500 letters from two" },
      { gen: "args = ('a' * 1500,)", large: true, note: "1500 a's" },
    ],
  },
  hints: [
    "`cuts[i]` = fewest cuts for the first i letters. The last piece s[j:i] must be a palindrome: cuts[i] = min(cuts[j] + 1).",
    "Checking every s[j:i] separately costs O(n³). Instead, grow palindromes around every centre: whenever s[lo..hi] is a palindrome, update cuts[hi + 1] from cuts[lo].",
    "cuts = [-1, 0, 1, ..., n-1]\nfor each centre (odd and even): expand while s[lo] == s[hi]: cuts[hi+1] = min(cuts[hi+1], cuts[lo] + 1)",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Front partition DP, checking each piece by comparing it with its reverse."],
      code: `def min_cut(s: str) -> int:
    n = len(s)
    cuts = [0] * (n + 1)
    cuts[0] = -1
    for i in range(1, n + 1):
        cuts[i] = min(cuts[j] + 1 for j in range(i) if s[j:i] == s[j:i][::-1])
    return cuts[n]
`,
      time: "O(n³)",
      space: "O(n)",
      why: "The textbook partition DP. The palindrome checks make it cubic, though Python's fast slice comparison hides that at this size.",
    },
    {
      name: "Optimal",
      idea: ["**Expand around every centre, updating the cut counts as palindromes are found.** Each palindrome is discovered in O(1) from a smaller one."],
      code: `def min_cut(s: str) -> int:
    n = len(s)
    cuts = list(range(-1, n))  # cuts[i]: fewest cuts for s[:i]; cuts[0] = -1 so a whole palindrome needs 0
    for center in range(n):
        for lo, hi in ((center, center), (center, center + 1)):  # odd and even palindromes
            while lo >= 0 and hi < n and s[lo] == s[hi]:
                if cuts[lo] + 1 < cuts[hi + 1]:
                    cuts[hi + 1] = cuts[lo] + 1  # s[lo..hi] is a palindrome: one piece after s[:lo]
                lo -= 1
                hi += 1
    return cuts[n]
`,
      time: "O(n²)",
      space: "O(n)",
      why: "Generate the valid pieces instead of testing every candidate.",
    },
  ],
  vizInput: "\"aab\"",
};

export default content;
