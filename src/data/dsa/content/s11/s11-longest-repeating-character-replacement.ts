import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s11-longest-repeating-character-replacement",
  story: "Repainting at most k letters of a banner so that the longest possible run shows a single letter.",
  task: [
    "`s` has uppercase letters. You may change at most `k` characters to any other uppercase letter. Return the length of the longest substring that can be made of one repeated letter.",
  ],
  examples: [
    { input: "s = \"ABAB\", k = 2", output: "4", why: "Change both A's (or both B's): 4." },
    { input: "s = \"AABABBA\", k = 1", output: "4", why: "Change the middle A of \"BABB\": 4." },
    { input: "k = 0", output: "1", why: "1." },
  ],
  constraints: ["1 ≤ len(s) ≤ 10⁵", "0 ≤ k ≤ len(s)", "uppercase letters"],
  starter: `def character_replacement(s: str, k: int) -> int:
    # Return the longest one-letter run possible after at most k changes.
    pass
`,
  judge: {
    mode: "exact",
    fn: "character_replacement",
    complexity: "O(n)",
    reference: `def character_replacement(s: str, k: int) -> int:
    count = {}
    left = best = top = 0
    for right, ch in enumerate(s):
        count[ch] = count.get(ch, 0) + 1
        top = max(top, count[ch])
        while (right - left + 1) - top > k:
            count[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
`,
    tests: [
      { args: "\"ABAB\", 2", visible: true, note: "example 1" },
      { args: "\"AABABBA\", 1", visible: true, note: "example 2" },
      { args: "\"ABC\", 0", visible: true, note: "example 3" },
      { args: "\"A\", 0", note: "one letter" },
      { args: "\"AAAA\", 2", note: "already uniform" },
      { args: "\"ABCDE\", 4", note: "change everything but one" },
      { args: "\"BAAAB\", 1", note: "the best is in the middle" },
      { args: "\"ABBBCCCCD\", 2", note: "two runs to choose from" },
      { gen: "args = (''.join(random.choice('AB') for _ in range(10**5)), 30000)", large: true, note: "100,000 letters, k = 30,000" },
      { gen: "args = (''.join(random.choice('ABCDEFGHIJKLMNOPQRSTUVWXYZ') for _ in range(10**5)), 50)", large: true, note: "100,000 letters, k = 50" },
    ],
  },
  hints: [
    "A window can be made uniform if `window length − count of its most frequent letter ≤ k`.",
    "Slide a window keeping letter counts and `top`, the highest count seen. Shrink while `length − top > k`. You never need to decrease `top`: a smaller top can't produce a longer answer than one already recorded.",
    "count = {}; left = best = top = 0\nfor right, ch in enumerate(s):\n    count[ch] += 1; top = max(top, count[ch])\n    while (right - left + 1) - top > k: count[s[left]] -= 1; left += 1\n    best = max(best, right - left + 1)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["From each start, extend while `length − most frequent count ≤ k`."],
      code: `def character_replacement(s: str, k: int) -> int:
    best = 0
    for i in range(len(s)):
        count = {}
        top = 0
        for j in range(i, len(s)):
            count[s[j]] = count.get(s[j], 0) + 1
            top = max(top, count[s[j]])
            if (j - i + 1) - top > k:
                break
            best = max(best, j - i + 1)
    return best
`,
      time: "O(n²)",
      space: "O(26)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Window with the best count so far.** The answer only improves when `top` improves, so a stale (too high) `top` never causes a wrong answer: it just keeps the window from shrinking below the best length found."],
      code: `def character_replacement(s: str, k: int) -> int:
    count = {}
    left = best = top = 0
    for right, ch in enumerate(s):
        count[ch] = count.get(ch, 0) + 1
        top = max(top, count[ch])
        while (right - left + 1) - top > k:
            count[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
`,
      time: "O(n)",
      space: "O(26)",
      why: "One pass; each letter enters and leaves once.",
    },
  ],
  vizInput: "\"AABABBA\", 1",
};

export default content;
