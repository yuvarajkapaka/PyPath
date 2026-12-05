import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-valid-anagram",
  story: "'listen' and 'silent' use exactly the same letter tiles, just rearranged.",
  task: [
    "Given two strings `s` and `t`, return `True` if `t` is an anagram of `s`: it uses the same letters, the same number of times each.",
  ],
  examples: [
    { input: "s = \"anagram\", t = \"nagaram\"", output: "True", why: "Both have three a's, one n, g, r and m." },
    { input: "s = \"rat\", t = \"car\"", output: "False", why: "t has a c instead of a t." },
    { input: "s = \"ab\", t = \"abb\"", output: "False", why: "Different lengths." },
  ],
  constraints: ["1 ≤ len(s), len(t) ≤ 10⁵", "lowercase English letters"],
  starter: `def is_anagram(s: str, t: str) -> bool:
    # Return True if t uses exactly the same letters as s.
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_anagram",
    complexity: "O(n)",
    reference: `def is_anagram(s: str, t: str) -> bool:
    if len(s) != len(t):
        return False
    counts = [0] * 26
    for ch in s:
        counts[ord(ch) - 97] += 1
    for ch in t:
        counts[ord(ch) - 97] -= 1
    return all(c == 0 for c in counts)
`,
    tests: [
      { args: "\"anagram\", \"nagaram\"", visible: true, note: "example 1" },
      { args: "\"rat\", \"car\"", visible: true, note: "example 2" },
      { args: "\"ab\", \"abb\"", visible: true, note: "example 3 – lengths differ" },
      { args: "\"a\", \"a\"", note: "one letter" },
      { args: "\"a\", \"b\"", note: "one letter each, different" },
      { args: "\"aab\", \"abb\"", note: "same letters, different counts" },
      { args: "\"listen\", \"silent\"", note: "a classic" },
      { gen: "s = \"\".join(chr(97 + random.randrange(26)) for _ in range(10**5))\nt = list(s)\nrandom.shuffle(t)\nargs = (s, \"\".join(t))", large: true, note: "100,000 letters, shuffled" },
      { gen: "s = \"\".join(chr(97 + random.randrange(26)) for _ in range(10**5))\nargs = (s, s[:-1] + (\"z\" if s[-1] != \"z\" else \"y\"))", large: true, note: "100,000 letters, one changed" },
    ],
  },
  hints: [
    "Order doesn't matter, only how many of each letter.",
    "Count the letters of `s` (a dict, `Counter`, or a list of 26), then subtract the counts of `t`. Everything should end at 0.",
    "if lengths differ: return False\ncounts = [0] * 26\nfor ch in s: counts[ch] += 1\nfor ch in t: counts[ch] -= 1\nreturn all counts are 0",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Sort both strings and compare."],
      code: `def is_anagram(s: str, t: str) -> bool:
    return sorted(s) == sorted(t)
`,
      time: "O(n log n)",
      space: "O(n) for the sorted lists",
    },
    {
      name: "Optimal",
      idea: ["**Counting.** 26 counters: add for `s`, subtract for `t`. All zero means anagram.", "`Counter(s) == Counter(t)` is the one-line version."],
      code: `def is_anagram(s: str, t: str) -> bool:
    if len(s) != len(t):
        return False
    counts = [0] * 26
    for ch in s:
        counts[ord(ch) - 97] += 1
    for ch in t:
        counts[ord(ch) - 97] -= 1
    return all(c == 0 for c in counts)
`,
      time: "O(n)",
      space: "O(1): always 26 counters",
      why: "Linear time, and the counter array is the same size whatever the input.",
    },
  ],
  vizInput: "\"rat\", \"tar\"",
};

export default content;
