import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s06-sum-of-beauty-of-all-substrings",
  story: "Rating how uneven each stretch of a word is, then adding up all the ratings.",
  task: [
    "The **beauty** of a string is (count of its most frequent letter) − (count of its least frequent letter), counting only letters that appear.",
    "Return the sum of the beauty of **every** substring of `s`.",
  ],
  examples: [
    { input: "s = \"aabcb\"", output: "5", why: "Only \"aab\", \"aabc\", \"aabcb\", \"abcb\" and \"bcb\" have beauty 1; the rest have 0. Total 5." },
    { input: "s = \"aabcbaa\"", output: "17", why: "Adding up all 28 substrings gives 17." },
    { input: "s = \"abc\"", output: "0", why: "Every letter appears once in each substring: all beauties are 0." },
  ],
  constraints: ["1 ≤ len(s) ≤ 300", "s holds lowercase letters"],
  starter: `def beauty_sum(s: str) -> int:
    # Add up the beauty of every substring.
    pass
`,
  judge: {
    mode: "exact",
    fn: "beauty_sum",
    complexity: "O(26 · n²)",
    reference: `def beauty_sum(s: str) -> int:
    total = 0
    for i in range(len(s)):
        freq = [0] * 26
        for j in range(i, len(s)):
            freq[ord(s[j]) - 97] += 1
            present = [f for f in freq if f]
            total += max(present) - min(present)
    return total
`,
    tests: [
      { args: "\"aabcb\"", visible: true, note: "example 1" },
      { args: "\"aabcbaa\"", visible: true, note: "example 2" },
      { args: "\"abc\"", visible: true, note: "example 3" },
      { args: "\"a\"", note: "one letter" },
      { args: "\"aaaa\"", note: "one letter repeated" },
      { args: "\"ab\"", note: "two different letters" },
      { args: "\"aab\"", note: "small" },
      { args: "\"xyzzyx\"", note: "a palindrome" },
      { args: "\"abcabcabc\"", note: "a repeating pattern" },
      { gen: "args = (\"\".join(random.choice(\"abcdefghijklmnopqrstuvwxyz\") for _ in range(300)),)", large: true, note: "300 random letters" },
      { gen: "args = (\"\".join(random.choice(\"ab\") for _ in range(300)),)", large: true, note: "300 letters from a and b" },
    ],
  },
  hints: [
    "For a fixed start, how does the letter count change as the end moves right by one?",
    "Fix the start `i`, then move the end `j` right, adding one letter to a 26-slot count each time. The beauty of `s[i..j]` is max − min over the non-zero counts.",
    "for i in range(n):\n    freq = [0] * 26\n    for j in range(i, n):\n        freq[s[j]] += 1\n        total += max(non-zero freq) - min(non-zero freq)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Build every substring and count its letters from scratch."],
      code: `def beauty_sum(s: str) -> int:
    total = 0
    n = len(s)
    for i in range(n):
        for j in range(i, n):
            counts = {}
            for ch in s[i:j + 1]:
                counts[ch] = counts.get(ch, 0) + 1
            total += max(counts.values()) - min(counts.values())
    return total
`,
      time: "O(n³)",
      space: "O(26)",
      why: "Recounts the same letters again and again.",
    },
    {
      name: "Optimal",
      idea: ["**Grow each substring one letter at a time.** For a fixed start, the counts for `s[i..j]` are the counts for `s[i..j−1]` plus one letter, so each step costs only the 26-slot max/min."],
      code: `def beauty_sum(s: str) -> int:
    total = 0
    for i in range(len(s)):
        freq = [0] * 26
        for j in range(i, len(s)):
            freq[ord(s[j]) - 97] += 1
            present = [f for f in freq if f]
            total += max(present) - min(present)
    return total
`,
      time: "O(26 · n²)",
      space: "O(26)",
      why: "Reusing the counts removes a whole factor of n.",
    },
  ],
  vizInput: "\"aabcb\"",
};

export default content;
