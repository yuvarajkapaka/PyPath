import type { ConceptContent } from "../content-types.ts";

const content: ConceptContent = {
  id: "primer-s19",
  kind: "concept",
  story: { title: "Find in page", text: ["Press Ctrl+F and type a word: the browser highlights every match in a long page instantly. The obvious way is to try the word at every position, which is fine for a short word but slow when both the pattern and the text are long and nearly match everywhere.", "Smarter matchers never re-read text they've already matched. They either remember **how much of the pattern still matches** after a mismatch (KMP, Z-function) or compare **fingerprints** of windows instead of whole strings (Rabin–Karp)."] },
  idea: [
    "Naive matching tries every start and compares up to m characters: O(n·m). Three classic ideas bring it down to O(n + m).",
    "**Rabin–Karp** gives each length-m window a number (a polynomial hash mod a big prime). Sliding the window one step updates the hash in O(1): remove the outgoing character's contribution, multiply by the base, add the incoming one. Only windows whose hash equals the pattern's are compared character by character.",
    "**LPS (KMP)**: `lps[i]` is the length of the longest proper prefix of `s[:i+1]` that's also its suffix. After a mismatch you fall back to `lps[j-1]` instead of starting over. **Z-function**: `z[i]` is how far `s[i:]` matches the start of s. Both find a pattern p in t when run on `p + '#' + t`: a value equal to `len(p)` marks a match. They also answer prefix/suffix questions directly. The easier problems here are careful single passes: split words, count runs, balance brackets.",
  ],
  visual: {
    "kind": "scene",
    "title": "Building the LPS array of 'aabaaab'",
    "frames": [
      {
        "caption": "lps[i] = length of the longest proper prefix that is also a suffix of s[:i+1]. lps[0] = 0. s[1] = s[0] = 'a', so lps[1] = 1.",
        "panels": [
          {
            "kind": "row",
            "id": "s",
            "cells": [
              "'a'",
              "'a'",
              "'b'",
              "'a'",
              "'a'",
              "'a'",
              "'b'"
            ],
            "title": "s",
            "pointers": {
              "len": 0,
              "i": 1
            },
            "ok": [
              0,
              1
            ]
          },
          {
            "kind": "row",
            "id": "l",
            "cells": [
              0,
              1,
              "?",
              "?",
              "?",
              "?",
              "?"
            ],
            "title": "lps",
            "ok": [
              1
            ]
          }
        ]
      },
      {
        "caption": "s[2] = 'b' ≠ s[1] = 'a': fall back to len = lps[0] = 0. 'b' ≠ s[0] = 'a' too, so lps[2] = 0.",
        "panels": [
          {
            "kind": "row",
            "id": "s",
            "cells": [
              "'a'",
              "'a'",
              "'b'",
              "'a'",
              "'a'",
              "'a'",
              "'b'"
            ],
            "title": "s",
            "pointers": {
              "len": 0,
              "i": 2
            },
            "bad": [
              0,
              2
            ]
          },
          {
            "kind": "row",
            "id": "l",
            "cells": [
              0,
              1,
              0,
              "?",
              "?",
              "?",
              "?"
            ],
            "title": "lps",
            "bad": [
              2
            ]
          }
        ]
      },
      {
        "caption": "i = 3 and i = 4 match s[0] and s[1]: lps[3] = 1, lps[4] = 2.",
        "panels": [
          {
            "kind": "row",
            "id": "s",
            "cells": [
              "'a'",
              "'a'",
              "'b'",
              "'a'",
              "'a'",
              "'a'",
              "'b'"
            ],
            "title": "s",
            "pointers": {
              "len": 1,
              "i": 4
            },
            "ok": [
              0,
              1,
              3,
              4
            ]
          },
          {
            "kind": "row",
            "id": "l",
            "cells": [
              0,
              1,
              0,
              1,
              2,
              "?",
              "?"
            ],
            "title": "lps",
            "ok": [
              3,
              4
            ]
          }
        ]
      },
      {
        "caption": "s[5] = 'a' ≠ s[2] = 'b': fall back to len = lps[1] = 1. Now s[5] = s[1], so lps[5] = 2. Nothing is re-scanned.",
        "panels": [
          {
            "kind": "row",
            "id": "s",
            "cells": [
              "'a'",
              "'a'",
              "'b'",
              "'a'",
              "'a'",
              "'a'",
              "'b'"
            ],
            "title": "s",
            "pointers": {
              "len": 1,
              "i": 5
            },
            "ok": [
              1,
              5
            ],
            "bad": [
              2
            ]
          },
          {
            "kind": "row",
            "id": "l",
            "cells": [
              0,
              1,
              0,
              1,
              2,
              2,
              "?"
            ],
            "title": "lps",
            "ok": [
              5
            ],
            "hi": [
              1
            ]
          }
        ]
      },
      {
        "caption": "s[6] = 'b' = s[2]: lps[6] = 3. Final lps = [0, 1, 0, 1, 2, 2, 3], built in O(n).",
        "panels": [
          {
            "kind": "row",
            "id": "s",
            "cells": [
              "'a'",
              "'a'",
              "'b'",
              "'a'",
              "'a'",
              "'a'",
              "'b'"
            ],
            "title": "s",
            "pointers": {
              "len": 2,
              "i": 6
            },
            "ok": [
              0,
              1,
              2,
              4,
              5,
              6
            ]
          },
          {
            "kind": "row",
            "id": "l",
            "cells": [
              0,
              1,
              0,
              1,
              2,
              2,
              3
            ],
            "title": "lps",
            "ok": [
              0,
              1,
              2,
              3,
              4,
              5,
              6
            ]
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Naive matching is O(n·m). Rabin–Karp, KMP (LPS) and Z all run in O(n + m).",
    "Rolling hash: `h = (h - ord(out) * high) * base + ord(in)`, all mod a big prime. Always confirm a hash match by comparing the strings.",
    "LPS: on a mismatch, set `length = lps[length - 1]`; never move i backwards.",
    "To search p in t, run LPS or Z on `p + '#' + t`, where `#` is a character that occurs in neither.",
    "'Longest prefix that is also a suffix' is just the **last** LPS value.",
  ],
  mistakes: [
    { title: "Trusting a hash match", text: "Different strings can share a hash. Compare the characters when the hashes match, or the answer can be wrong." },
    { title: "Negative values in the rolling hash", text: "In Python `%` always returns a non-negative result, but in other languages remember to add the modulus back." },
    { title: "Falling back only one step", text: "In LPS, keep falling back (`while length and s[i] != s[length]`) until a match or length 0, not just once." },
    { title: "Splitting on a single space", text: "`s.split(' ')` keeps empty strings for repeated spaces. `s.split()` with no argument splits on any run of whitespace and drops the ends." },
  ],
  template: {
    title: "the LPS (prefix function)",
    code: `def lps_array(s):
    lps = [0] * len(s)
    length = 0                       # length of the current matched prefix
    for i in range(1, len(s)):
        while length and s[i] != s[length]:
            length = lps[length - 1] # fall back to a shorter border
        if s[i] == s[length]:
            length += 1
        lps[i] = length
    return lps

# find p in t: every i with lps[i] == len(p) in lps_array(p + '#' + t)
# is a match starting at i - 2 * len(p) in t
`,
    note: "The while loop looks nested, but `length` drops at most as many times as it grew, so the total work is O(n).",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `s = 'abab'
lps = [0] * len(s)
length = 0
for i in range(1, len(s)):
    while length and s[i] != s[length]:
        length = lps[length - 1]
    if s[i] == s[length]:
        length += 1
    lps[i] = length
print(lps)
`,
      options: ["[0, 0, 1, 2]", "[0, 1, 2, 3]", "[0, 0, 0, 0]", "[1, 0, 1, 2]"],
      answer: 0,
      explanation: "'ab' at the end matches 'ab' at the start, so the last value is 2.",
    },
    {
      question: "In Rabin–Karp, why compare the characters when two hashes are equal?",
      options: ["To make it faster", "Because two different strings can have the same hash", "Because hashes can be negative", "It isn't needed"],
      answer: 1,
      explanation: "A collision is rare with a big prime, but possible. The check keeps the answer correct.",
    },
    {
      question: "What is the longest happy prefix of 'level' (a proper prefix that is also a suffix)?",
      options: ["'l'", "'le'", "'lev'", "''"],
      answer: 0,
      explanation: "'le' ≠ 'el', 'lev' ≠ 'vel', 'leve' ≠ 'evel'. Only 'l' works. The last LPS value of 'level' is 1.",
    },
  ],
  guide: {
    intro: "The first three are careful single passes. The last five all rest on one of the three matchers above.",
    groups: [
      { technique: "Careful single passes", problems: [
        { id: "s19-reverse-every-word-in-a-string", tip: "`' '.join(reversed(s.split()))`. Or, without split, scan from the right collecting words." },
        { id: "s19-minimum-number-of-bracket-reversals-to-make-an-expression-balanced", tip: "Odd length → −1. Cancel matched pairs with a counter; with `a` unmatched '{' and `b` unmatched '}' left, the answer is ceil(a/2) + ceil(b/2)." },
        { id: "s19-count-and-say", tip: "Build each term from the previous one: walk runs of equal digits and write count then digit." },
      ] },
      { technique: "Pattern matching", problems: [
        { id: "s19-rabin-karp-algorithm", tip: "Rolling hash over windows of length m; on a hash match, compare the substring. Overlapping matches count." },
        { id: "s19-z-function", tip: "Keep the rightmost matching box [l, r]. Inside it, start from `min(r − i, z[i − l])`, then extend by comparing characters." },
        { id: "s19-kmp-algorithm-or-lps-array", tip: "The template exactly." },
      ] },
      { technique: "Borders (prefix = suffix)", problems: [
        { id: "s19-longest-happy-prefix", tip: "Compute LPS of s; the answer is `s[:lps[-1]]`." },
        { id: "s19-shortest-palindrome", tip: "The longest palindromic **prefix** of s is the last LPS value of `s + '#' + reversed(s)`. Put the reverse of the remaining suffix in front." },
      ] },
    ],
  },
};

export default content;
