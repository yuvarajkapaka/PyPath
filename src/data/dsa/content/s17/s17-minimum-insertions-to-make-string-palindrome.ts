import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s17-minimum-insertions-to-make-string-palindrome",
  story: "A sign-maker wants to turn a word into a palindrome by adding as few letters as possible.",
  task: [
    "Return the minimum number of characters to **insert** (anywhere) into `s` to make it a palindrome.",
  ],
  examples: [
    { input: "s = 'zzazz'", output: "0", why: "Already a palindrome: 0." },
    { input: "s = 'mbadm'", output: "2", why: "\"mbdadbm\": 2." },
    { input: "s = 'leetcode'", output: "5", why: "8 letters: 5." },
  ],
  constraints: ["1 ≤ |s| ≤ 1000"],
  starter: `def min_insertions(s: str) -> int:
    # Return the fewest insertions to make s a palindrome.
    pass
`,
  judge: {
    mode: "exact",
    fn: "min_insertions",
    complexity: "O(n²)",
    reference: `def min_insertions(s: str) -> int:
    a, b = s, s[::-1]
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
    return len(s) - prev[m]  # keep the longest palindromic subsequence, mirror the rest
`,
    tests: [
      { args: "\"zzazz\"", visible: true, note: "example 1" },
      { args: "\"mbadm\"", visible: true, note: "example 2" },
      { args: "\"leetcode\"", visible: true, note: "example 3" },
      { args: "\"a\"", note: "one letter" },
      { args: "\"ab\"", note: "two letters" },
      { args: "\"abcd\"", note: "no repeats" },
      { args: "\"aab\"", note: "one insertion" },
      { gen: "args = (''.join(random.choice('abc') for _ in range(1000)),)", large: true, note: "1000 letters" },
      { gen: "args = (''.join(random.choice('abcdefghij') for _ in range(1000)),)", large: true, note: "1000 letters from ten" },
    ],
  },
  hints: [
    "Which letters can stay where they are, needing no partner inserted?",
    "The longest palindromic subsequence can stay; every other letter needs a mirror inserted. Answer: n − LPS(s).",
    "return len(s) - lcs(s, s[::-1])",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**n − longest palindromic subsequence.**"],
      code: `def min_insertions(s: str) -> int:
    a, b = s, s[::-1]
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
    return len(s) - prev[m]  # keep the longest palindromic subsequence, mirror the rest
`,
      time: "O(n²)",
      space: "O(n)",
      why: "Minimum changes = total − what you can keep.",
    },
  ],
  vizInput: "\"mbadm\"",
};

export default content;
