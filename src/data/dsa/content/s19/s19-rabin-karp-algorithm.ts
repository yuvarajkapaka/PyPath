import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s19-rabin-karp-algorithm",
  story: "Finding every place a phrase appears in a long book, by comparing fingerprints instead of whole phrases.",
  task: [
    "Return every starting index where `pattern` occurs in `text` (occurrences may overlap), in increasing order.",
  ],
  examples: [
    { input: "text = 'geeksforgeeks', pattern = 'geek'", output: "[0, 8]", why: "Two matches: [0, 8]." },
    { input: "text = 'aaaa', pattern = 'aa'", output: "[0, 1, 2]", why: "Overlapping: [0, 1, 2]." },
    { input: "text = 'abc', pattern = 'd'", output: "[]", why: "No match: []." },
  ],
  constraints: ["1 ≤ |pattern| ≤ |text| ≤ 10⁵"],
  starter: `def search_pattern(text: str, pattern: str) -> list[int]:
    # Return all start indices of pattern in text.
    pass
`,
  judge: {
    mode: "exact",
    fn: "search_pattern",
    complexity: "O(n + m) expected",
    reference: `def search_pattern(text: str, pattern: str) -> list[int]:
    n, m = len(text), len(pattern)
    BASE, MOD = 257, (1 << 61) - 1
    high = pow(BASE, m - 1, MOD)  # weight of the leading character in a window
    hp = ht = 0
    for i in range(m):
        hp = (hp * BASE + ord(pattern[i])) % MOD
        ht = (ht * BASE + ord(text[i])) % MOD
    out = []
    for i in range(n - m + 1):
        if ht == hp and text[i:i + m] == pattern:  # confirm, in case two windows share a hash
            out.append(i)
        if i + m < n:  # roll: drop text[i], add text[i + m]
            ht = ((ht - ord(text[i]) * high) * BASE + ord(text[i + m])) % MOD
    return out
`,
    tests: [
      { args: "\"geeksforgeeks\", \"geek\"", visible: true, note: "example 1" },
      { args: "\"aaaa\", \"aa\"", visible: true, note: "example 2 – overlapping" },
      { args: "\"abc\", \"d\"", visible: true, note: "example 3" },
      { args: "\"abc\", \"abc\"", note: "the whole text" },
      { args: "\"ab\", \"b\"", note: "at the end" },
      { args: "\"abababab\", \"abab\"", note: "periodic" },
      { args: "\"xyz\", \"yz\"", note: "a suffix" },
      { gen: "args = ('a' * 10**5, 'a' * 3000 + 'b')", large: true, note: "100,000 a's, a pattern that almost matches" },
      { gen: "t = ''.join(random.choice('ab') for _ in range(100000))\nargs = (t, t[500:2500])", large: true, note: "a random 2000-letter piece of the text" },
    ],
  },
  hints: [
    "Comparing the pattern at every position letter by letter is O(n · m). Can you compare a single number per position?",
    "Give each string a polynomial **hash**. Slide a window over the text, updating its hash in O(1): remove the outgoing character's contribution, multiply by the base, add the incoming one. Only when hashes match, confirm with a real comparison.",
    "hp = hash(pattern); ht = hash(text[:m])\nfor each i: if ht == hp and text[i:i+m] == pattern: record i\nroll ht to the next window",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Compare the pattern at every position, character by character."],
      code: `def search_pattern(text: str, pattern: str) -> list[int]:
    n, m = len(text), len(pattern)
    out = []
    for i in range(n - m + 1):
        j = 0
        while j < m and text[i + j] == pattern[j]:
            j += 1
        if j == m:
            out.append(i)
    return out
`,
      time: "O(n · m)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Rolling hash (Rabin–Karp).** Each window's hash comes from the previous one in O(1); a large prime modulus makes false matches very rare, and they're double-checked anyway."],
      code: `def search_pattern(text: str, pattern: str) -> list[int]:
    n, m = len(text), len(pattern)
    BASE, MOD = 257, (1 << 61) - 1
    high = pow(BASE, m - 1, MOD)  # weight of the leading character in a window
    hp = ht = 0
    for i in range(m):
        hp = (hp * BASE + ord(pattern[i])) % MOD
        ht = (ht * BASE + ord(text[i])) % MOD
    out = []
    for i in range(n - m + 1):
        if ht == hp and text[i:i + m] == pattern:  # confirm, in case two windows share a hash
            out.append(i)
        if i + m < n:  # roll: drop text[i], add text[i + m]
            ht = ((ht - ord(text[i]) * high) * BASE + ord(text[i + m])) % MOD
    return out
`,
      time: "O(n + m) expected",
      space: "O(1)",
      why: "Hashing turns string comparison into number comparison.",
    },
  ],
  vizInput: "\"geeksforgeeks\", \"geek\"",
};

export default content;
