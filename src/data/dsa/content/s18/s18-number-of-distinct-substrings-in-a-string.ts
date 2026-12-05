import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s18-number-of-distinct-substrings-in-a-string",
  story: "How many different stretches of letters (any start, any length) appear in a word?",
  task: [
    "Return the number of **distinct non-empty substrings** of `s`.",
  ],
  examples: [
    { input: "s = 'abab'", output: "7", why: "a, b, ab, ba, aba, bab, abab: 7." },
    { input: "s = 'aaa'", output: "3", why: "a, aa, aaa: 3." },
    { input: "s = 'abc'", output: "6", why: "All different: 6." },
  ],
  constraints: ["1 ≤ |s| ≤ 400"],
  starter: `def count_distinct_substrings(s: str) -> int:
    # Return the number of distinct non-empty substrings.
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_distinct_substrings",
    complexity: "O(n²)",
    reference: `def count_distinct_substrings(s: str) -> int:
    root = {}
    count = 0
    for i in range(len(s)):  # insert every suffix; each new node is a new distinct substring
        node = root
        for ch in s[i:]:
            if ch not in node:
                node[ch] = {}
                count += 1
            node = node[ch]
    return count
`,
    tests: [
      { args: "\"abab\"", visible: true, note: "example 1" },
      { args: "\"aaa\"", visible: true, note: "example 2" },
      { args: "\"abc\"", visible: true, note: "example 3" },
      { args: "\"a\"", note: "one letter" },
      { args: "\"ab\"", note: "two letters" },
      { args: "\"abcabc\"", note: "a repeated block" },
      { args: "\"mississippi\"", note: "mississippi" },
      { gen: "args = (''.join(random.choice('ab') for _ in range(400)),)", large: true, note: "400 letters from two" },
      { gen: "args = (''.join(random.choice('abcdefghijklmnopqrstuvwxyz') for _ in range(400)),)", large: true, note: "400 random letters" },
    ],
  },
  hints: [
    "Every substring is a prefix of some suffix.",
    "Insert every suffix of s into a trie. Each node created corresponds to exactly one new distinct substring; count them.",
    "for each start i: walk s[i:] into the trie, counting nodes you create\nreturn count",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Put every substring into a set."],
      code: `def count_distinct_substrings(s: str) -> int:
    return len({s[i:j] for i in range(len(s)) for j in range(i + 1, len(s) + 1)})
`,
      time: "O(n³)",
      space: "O(n³)",
      why: "Fine for short strings; stores every substring's characters.",
    },
    {
      name: "Optimal",
      idea: ["**Trie of all suffixes.** The number of trie nodes equals the number of distinct substrings."],
      code: `def count_distinct_substrings(s: str) -> int:
    root = {}
    count = 0
    for i in range(len(s)):  # insert every suffix; each new node is a new distinct substring
        node = root
        for ch in s[i:]:
            if ch not in node:
                node[ch] = {}
                count += 1
            node = node[ch]
    return count
`,
      time: "O(n²)",
      space: "O(n²)",
      why: "Tries count shared prefixes once. (Suffix automata do this in O(n).)",
    },
  ],
  vizInput: "\"abab\"",
};

export default content;
