import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s11-longest-substring-without-repeating-characters",
  story: "Typing a password where no character may repeat: what's the longest run you can find inside a given string?",
  task: [
    "Return the length of the longest **substring** of `s` with no repeated characters.",
  ],
  examples: [
    { input: "s = \"abcabcbb\"", output: "3", why: "\"abc\" has length 3." },
    { input: "s = \"bbbbb\"", output: "1", why: "\"b\": 1." },
    { input: "s = \"pwwkew\"", output: "3", why: "\"wke\": 3. (\"pwke\" is not a substring.)" },
  ],
  constraints: ["0 ≤ len(s) ≤ 10⁵", "s may contain any characters"],
  starter: `def length_of_longest_substring(s: str) -> int:
    # Return the length of the longest substring with all-distinct characters.
    pass
`,
  judge: {
    mode: "exact",
    fn: "length_of_longest_substring",
    complexity: "O(n)",
    reference: `def length_of_longest_substring(s: str) -> int:
    last = {}
    left = best = 0
    for right, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1
        last[ch] = right
        best = max(best, right - left + 1)
    return best
`,
    tests: [
      { args: "\"abcabcbb\"", visible: true, note: "example 1" },
      { args: "\"bbbbb\"", visible: true, note: "example 2" },
      { args: "\"pwwkew\"", visible: true, note: "example 3" },
      { args: "\"\"", note: "empty" },
      { args: "\" \"", note: "a space" },
      { args: "\"abba\"", note: "an old repeat outside the window" },
      { args: "\"dvdf\"", note: "restart in the middle" },
      { args: "\"a1 b2 c3!\"", note: "mixed characters" },
      { gen: "d = ''.join(chr(0x4e00 + i) for i in range(20000))\nargs = (d + d,)", large: true, note: "40,000 characters, 20,000 different" },
      { gen: "args = (''.join(random.choice('abcdefghijklmnopqrstuvwxyz') for _ in range(10**5)),)", large: true, note: "100,000 random letters" },
    ],
  },
  hints: [
    "Checking every substring is far too slow. When you meet a repeat, what's the smallest change that fixes the window?",
    "Keep a window `[left, right]` with no repeats. When `s[right]` already appears inside it, move `left` just past that earlier position. Remember each character's last index in a dict.",
    "last = {}; left = best = 0\nfor right, ch in enumerate(s):\n    if ch in last and last[ch] >= left: left = last[ch] + 1\n    last[ch] = right\n    best = max(best, right - left + 1)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["From every start, extend until a character repeats."],
      code: `def length_of_longest_substring(s: str) -> int:
    best = 0
    for i in range(len(s)):
        seen = set()
        for j in range(i, len(s)):
            if s[j] in seen:
                break
            seen.add(s[j])
        best = max(best, len(seen))
    return best
`,
      time: "O(n · window)",
      space: "O(window)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["Sliding window with a set: on a repeat, remove characters from the left one by one until it's gone."],
      code: `def length_of_longest_substring(s: str) -> int:
    window = set()
    left = best = 0
    for ch in s:
        while ch in window:
            window.remove(s[left])
            left += 1
        window.add(ch)
        best = max(best, len(window))
    return best
`,
      time: "O(n)",
      space: "O(window)",
      why: "Each character is added and removed once.",
    },
    {
      name: "Optimal",
      idea: ["**Jump `left` with a last-seen map.** Instead of removing characters one by one, jump straight past the previous copy. The check `last[ch] >= left` ignores copies that are already outside the window (see \"abba\")."],
      code: `def length_of_longest_substring(s: str) -> int:
    last = {}
    left = best = 0
    for right, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1
        last[ch] = right
        best = max(best, right - left + 1)
    return best
`,
      time: "O(n)",
      space: "O(distinct characters)",
      why: "A single pass with direct jumps.",
    },
  ],
  vizInput: "\"abcabcbb\"",
};

export default content;
