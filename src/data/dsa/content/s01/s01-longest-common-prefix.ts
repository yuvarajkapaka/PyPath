import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-longest-common-prefix",
  story: "Autocomplete: you've typed nothing yet, but every saved contact starts with the same letters. Fill those in.",
  task: [
    "Given a list of strings `strs`, return the longest string that is a prefix of **all** of them.",
    "If they share no prefix, return `\"\"`.",
  ],
  examples: [
    { input: "strs = [\"flower\", \"flow\", \"flight\"]", output: "'fl'", why: "All start with \"fl\"." },
    { input: "strs = [\"dog\", \"racecar\", \"car\"]", output: "''", why: "The first letters already differ." },
    { input: "strs = [\"solo\"]", output: "'solo'", why: "With one string, the whole string is the prefix." },
  ],
  constraints: ["1 ≤ len(strs) ≤ 10⁴", "0 ≤ len(strs[i]) ≤ 1000"],
  starter: `def longest_common_prefix(strs: list[str]) -> str:
    # Return the longest prefix shared by every string.
    pass
`,
  judge: {
    mode: "exact",
    fn: "longest_common_prefix",
    complexity: "O(total characters)",
    reference: `def longest_common_prefix(strs: list[str]) -> str:
    lo, hi = min(strs), max(strs)
    i = 0
    while i < len(lo) and lo[i] == hi[i]:
        i += 1
    return lo[:i]
`,
    tests: [
      { args: "[\"flower\", \"flow\", \"flight\"]", visible: true, note: "example 1" },
      { args: "[\"dog\", \"racecar\", \"car\"]", visible: true, note: "example 2 – nothing shared" },
      { args: "[\"solo\"]", visible: true, note: "example 3 – one string" },
      { args: "[\"\", \"abc\"]", note: "an empty string" },
      { args: "[\"abc\", \"abc\", \"abc\"]", note: "all the same" },
      { args: "[\"abcde\", \"abc\"]", note: "one is a prefix of the other" },
      { args: "[\"a\", \"b\"]", note: "different single letters" },
      { args: "[\"prefix\", \"pre\", \"prelude\", \"premium\"]", note: "four strings" },
      { gen: "args = ([\"x\" * 1000] * 10**4,)", large: true, note: "10,000 identical strings of length 1000" },
      { gen: "base = \"q\" * 999\nargs = ([base + chr(97 + random.randrange(26)) for _ in range(10**4)],)", large: true, note: "10,000 strings differing only at the end" },
    ],
  },
  hints: [
    "Compare the strings column by column: first letters, then second letters…",
    "Column by column works (stop at the first mismatch or the first string that runs out). Shortcut: the prefix shared by the alphabetically smallest and largest strings is shared by all of them.",
    "lo, hi = min(strs), max(strs)\ni = 0\nwhile i < len(lo) and lo[i] == hi[i]:\n    i += 1\nreturn lo[:i]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Sort the strings. The common prefix of the first and last (alphabetically) is the common prefix of all of them."],
      code: `def longest_common_prefix(strs: list[str]) -> str:
    strs = sorted(strs)
    first, last = strs[0], strs[-1]
    i = 0
    while i < min(len(first), len(last)) and first[i] == last[i]:
        i += 1
    return first[:i]
`,
      time: "O(S log n) for the sort (S = total characters)",
      space: "O(n) for the sorted copy",
    },
    {
      name: "Better",
      idea: ["**Vertical scan.** Check position 0 in every string, then position 1, and stop at the first mismatch.", "It never reads past the answer's length plus one, in any string."],
      code: `def longest_common_prefix(strs: list[str]) -> str:
    first = strs[0]
    for i, ch in enumerate(first):
        for s in strs[1:]:
            if i >= len(s) or s[i] != ch:
                return first[:i]
    return first
`,
      time: "O(S) in the worst case, usually much less",
      space: "O(1)",
      why: "No sorting. But it's a Python-level loop over every character, so on big inputs it can be slower than the sort, which runs in C.",
    },
    {
      name: "Optimal",
      idea: ["Sorting was only used to find the first and last strings alphabetically. `min` and `max` find them in one pass each.", "Whatever prefix those two extremes share, every string between them shares too. So compare just those two."],
      code: `def longest_common_prefix(strs: list[str]) -> str:
    lo, hi = min(strs), max(strs)
    i = 0
    while i < len(lo) and lo[i] == hi[i]:
        i += 1
    return lo[:i]
`,
      time: "O(S): `min` and `max` each read the strings once (in fast built-in code)",
      space: "O(1)",
      why: "Keeps the sort's insight but drops the sort.",
    },
  ],
  vizInput: "[\"flower\", \"flow\", \"flight\"]",
};

export default content;
