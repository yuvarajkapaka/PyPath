import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s11-longest-substring-with-at-most-k-distinct-characters",
  story: "A sign painter who carries only k colours of paint wants the longest stretch of a word they can paint in one go.",
  task: [
    "Return the length of the longest substring of `s` that contains **at most `k` distinct characters**.",
  ],
  examples: [
    { input: "s = \"eceba\", k = 2", output: "3", why: "\"ece\": 3." },
    { input: "s = \"aa\", k = 1", output: "2", why: "\"aa\": 2." },
    { input: "k = 0", output: "0", why: "Nothing allowed: 0." },
  ],
  constraints: ["0 ≤ len(s) ≤ 10⁵", "0 ≤ k ≤ 26", "lowercase letters"],
  starter: `def longest_k_distinct(s: str, k: int) -> int:
    # Return the longest substring length with at most k distinct characters.
    pass
`,
  judge: {
    mode: "exact",
    fn: "longest_k_distinct",
    complexity: "O(n)",
    reference: `def longest_k_distinct(s: str, k: int) -> int:
    count = {}
    left = best = 0
    for right, ch in enumerate(s):
        count[ch] = count.get(ch, 0) + 1
        while len(count) > k:
            c = s[left]
            count[c] -= 1
            if count[c] == 0:
                del count[c]
            left += 1
        best = max(best, right - left + 1)
    return best
`,
    tests: [
      { args: "\"eceba\", 2", visible: true, note: "example 1" },
      { args: "\"aa\", 1", visible: true, note: "example 2" },
      { args: "\"abc\", 0", visible: true, note: "example 3 – k = 0" },
      { args: "\"\", 2", note: "empty" },
      { args: "\"aabbcc\", 3", note: "whole string" },
      { args: "\"aabacbebebe\", 3", note: "longer string" },
      { args: "\"abcd\", 1", note: "k = 1" },
      { args: "\"aaabbb\", 26", note: "k bigger than needed" },
      { gen: "args = (''.join(random.choice('abc') for _ in range(10**5)), 3)", large: true, note: "100,000 characters, all fit" },
      { gen: "args = (''.join(random.choice('abcdefgh') for _ in range(10**5)), 4)", large: true, note: "100,000 characters, k = 4" },
    ],
  },
  hints: [
    "Same shape as Fruit Into Baskets, with k instead of 2.",
    "Count characters in the window; while the dict has more than k keys, shrink from the left.",
    "count = {}; left = best = 0\nfor right, ch in enumerate(s):\n    count[ch] += 1\n    while len(count) > k: remove s[left]; left += 1\n    best = max(best, right - left + 1)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["From each start, extend until more than k distinct characters appear."],
      code: `def longest_k_distinct(s: str, k: int) -> int:
    best = 0
    for i in range(len(s)):
        seen = set()
        for j in range(i, len(s)):
            seen.add(s[j])
            if len(seen) > k:
                break
            best = max(best, j - i + 1)
    return best
`,
      time: "O(n²)",
      space: "O(k)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Window with a count map**, shrinking while it holds more than k keys."],
      code: `def longest_k_distinct(s: str, k: int) -> int:
    count = {}
    left = best = 0
    for right, ch in enumerate(s):
        count[ch] = count.get(ch, 0) + 1
        while len(count) > k:
            c = s[left]
            count[c] -= 1
            if count[c] == 0:
                del count[c]
            left += 1
        best = max(best, right - left + 1)
    return best
`,
      time: "O(n)",
      space: "O(k)",
      why: "Linear for any k.",
    },
  ],
  vizInput: "\"eceba\", 2",
};

export default content;
