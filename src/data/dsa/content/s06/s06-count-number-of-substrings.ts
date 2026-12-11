import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s06-count-number-of-substrings",
  story: "A word game: how many stretches of letters use exactly k different letters?",
  task: [
    "Given a lowercase string `s` and an integer `k`, return the number of substrings that contain **exactly** `k` distinct characters.",
  ],
  examples: [
    { input: "s = \"aba\", k = 2", output: "3", why: "\"ab\", \"ba\" and \"aba\" each use 2 distinct letters." },
    { input: "s = \"abaaca\", k = 1", output: "7", why: "The substrings using 1 letter: a, b, a, a, aa, c, a: 7 in all." },
    { input: "s = \"aa\", k = 2", output: "0", why: "No substring has 2 different letters." },
  ],
  constraints: ["1 ≤ len(s) ≤ 10⁵", "1 ≤ k ≤ 26"],
  starter: `def count_substrings(s: str, k: int) -> int:
    # Count substrings with exactly k distinct characters.
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_substrings",
    complexity: "O(n)",
    reference: `def count_substrings(s: str, k: int) -> int:
    def at_most(m: int) -> int:
        # substrings with at most m distinct characters
        if m == 0:
            return 0
        count = {}
        left = total = 0
        for right, ch in enumerate(s):
            count[ch] = count.get(ch, 0) + 1
            while len(count) > m:
                c = s[left]
                count[c] -= 1
                if count[c] == 0:
                    del count[c]
                left += 1
            total += right - left + 1  # every substring ending at right that starts at left or later
        return total

    return at_most(k) - at_most(k - 1)
`,
    tests: [
      { args: "\"aba\", 2", visible: true, note: "example 1" },
      { args: "\"abaaca\", 1", visible: true, note: "example 2" },
      { args: "\"aa\", 2", visible: true, note: "example 3" },
      { args: "\"abc\", 3", note: "the whole string" },
      { args: "\"abc\", 4", note: "k bigger than the alphabet used" },
      { args: "\"a\", 1", note: "one letter" },
      { args: "\"aabab\", 2", note: "two letters" },
      { args: "\"abcabc\", 2", note: "repeating pattern" },
      { args: "\"zzzzz\", 1", note: "all the same" },
      { gen: "args = (\"\".join(random.choice(\"abc\") for _ in range(10**5)), 2)", large: true, note: "100,000 letters, k = 2" },
      { gen: "args = (\"\".join(random.choice(\"abcdefghijklmnopqrstuvwxyz\") for _ in range(10**5)), 10)", large: true, note: "100,000 letters, k = 10" },
    ],
  },
  hints: [
    "Counting 'exactly k' directly with a window is awkward. Is 'at most k' easier?",
    "With a sliding window, count substrings with **at most** k distinct letters: for each right end, every start from `left` to `right` works, so add `right − left + 1`. Then exactly(k) = atMost(k) − atMost(k − 1).",
    "def at_most(m):\n    for right in range(n):\n        add s[right]\n        while distinct > m: remove s[left]; left += 1\n        total += right - left + 1\nreturn at_most(k) - at_most(k - 1)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every start, extend the end one letter at a time, keep a set of letters, and count when the set has exactly k."],
      code: `def count_substrings(s: str, k: int) -> int:
    total = 0
    for i in range(len(s)):
        seen = set()
        for j in range(i, len(s)):
            seen.add(s[j])
            if len(seen) == k:
                total += 1
            elif len(seen) > k:
                break
    return total
`,
      time: "O(n²)",
      space: "O(1)",
      why: "Too slow when long stretches stay at k distinct letters.",
    },
    {
      name: "Optimal",
      idea: ["**atMost(k) − atMost(k − 1).** Each 'at most' count is one sliding window, because shrinking from the left always fixes a window with too many letters."],
      code: `def count_substrings(s: str, k: int) -> int:
    def at_most(m: int) -> int:
        # substrings with at most m distinct characters
        if m == 0:
            return 0
        count = {}
        left = total = 0
        for right, ch in enumerate(s):
            count[ch] = count.get(ch, 0) + 1
            while len(count) > m:
                c = s[left]
                count[c] -= 1
                if count[c] == 0:
                    del count[c]
                left += 1
            total += right - left + 1  # every substring ending at right that starts at left or later
        return total

    return at_most(k) - at_most(k - 1)
`,
      time: "O(n)",
      space: "O(1)",
      why: "A trick worth remembering: 'exactly k' = 'at most k' − 'at most k − 1'.",
    },
  ],
  vizInput: "\"abaaca\", 1",
};

export default content;
