import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s19-hashing-in-strings-theory",
  kind: "concept",
  story: { title: "fingerprints at a library", text: ["Checking whether two long books are identical letter by letter takes ages. A librarian could instead compare a short 'fingerprint' number for each book, and only read both books if the fingerprints match.", "**String hashing** gives every substring such a fingerprint, and a rolling hash updates it in O(1) when the window moves by one letter."] },
  idea: [
    "A **polynomial hash** treats a string as a number in base B: `hash(s) = s[0]·B^(m−1) + s[1]·B^(m−2) + … + s[m−1]`, taken modulo a large prime P (like 10⁹ + 7) so it stays small. Letters become numbers, for example `ord(ch) − 96`.",
    "**Rolling** the window one step right: remove the first letter's part, shift, add the new letter: `h = (h − s[i]·B^(m−1)) · B + s[i + m]` (mod P). Each new window's hash costs O(1).",
    "With **prefix hashes** `pre[i]` (hash of s[:i]), the hash of any substring s[l:r] is `pre[r] − pre[l]·B^(r−l)` (mod P), also O(1). That turns 'are these two substrings equal?' into a number comparison.",
    "Different strings can share a hash (a **collision**). Rabin-Karp checks the real characters when hashes match. Using two different (B, P) pairs makes collisions astronomically unlikely.",
  ],
  visual: {
    "kind": "scene",
    "title": "Rolling a hash over \"abcda\" (a = 1, base 10)",
    "frames": [
      {
        "caption": "Turn letters into digits (a = 1, b = 2, …) and read the first window \"abc\" as a base-10 number: 123.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "h = 0\nfor ch in s[:3]:\n    h = h * 10 + val(ch)\nfor i in range(3, len(s)):\n    h = (h - val(s[i - 3]) * 100) * 10 + val(s[i])",
            "line": 3
          },
          {
            "kind": "row",
            "id": "s",
            "cells": [
              "'a'",
              "'b'",
              "'c'",
              "'d'",
              "'a'"
            ],
            "title": "s",
            "pointers": {
              "l": 0,
              "r": 2
            },
            "hi": [
              0,
              1,
              2
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "h",
                "value": 123,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "Slide right: drop 'a' (123 − 1·100 = 23), shift (230), add 'd' (4): 234. O(1) work, not 3 letters re-read.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "h = 0\nfor ch in s[:3]:\n    h = h * 10 + val(ch)\nfor i in range(3, len(s)):\n    h = (h - val(s[i - 3]) * 100) * 10 + val(s[i])",
            "line": 5
          },
          {
            "kind": "row",
            "id": "s",
            "cells": [
              "'a'",
              "'b'",
              "'c'",
              "'d'",
              "'a'"
            ],
            "title": "s",
            "pointers": {
              "l": 1,
              "r": 3
            },
            "hi": [
              1,
              2,
              3
            ],
            "dim": [
              0
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "h",
                "value": 234,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "Slide again: drop 'b' (234 − 200 = 34), shift (340), add 'a' (1): 341.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "h = 0\nfor ch in s[:3]:\n    h = h * 10 + val(ch)\nfor i in range(3, len(s)):\n    h = (h - val(s[i - 3]) * 100) * 10 + val(s[i])",
            "line": 5
          },
          {
            "kind": "row",
            "id": "s",
            "cells": [
              "'a'",
              "'b'",
              "'c'",
              "'d'",
              "'a'"
            ],
            "title": "s",
            "pointers": {
              "l": 2,
              "r": 4
            },
            "hi": [
              2,
              3,
              4
            ],
            "dim": [
              0,
              1
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "h",
                "value": 341,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "To find \"bcd\", compare its hash 234 with each window's hash. Only equal hashes need a real character check.",
        "panels": [
          {
            "kind": "row",
            "id": "s",
            "cells": [
              "'a'",
              "'b'",
              "'c'",
              "'d'",
              "'a'"
            ],
            "title": "s",
            "ok": [
              1,
              2,
              3
            ]
          },
          {
            "kind": "table",
            "id": "t",
            "rows": [
              {
                "k": "abc",
                "v": "123"
              },
              {
                "k": "bcd",
                "v": "234",
                "tone": "ok"
              },
              {
                "k": "cda",
                "v": "341"
              }
            ],
            "title": "window hashes",
            "head": [
              "window",
              "hash"
            ]
          },
          {
            "kind": "output",
            "id": "o",
            "title": "Output",
            "lines": [
              "\"bcd\" found at index 1"
            ]
          }
        ]
      },
      {
        "caption": "Real code uses a bigger base (like 131) and takes everything mod a large prime, so the numbers stay small.",
        "panels": [
          {
            "kind": "note",
            "id": "n",
            "text": "Different strings can share a hash (a collision). Check the characters on a match, or keep two hashes with different bases."
          }
        ]
      }
    ]
  },
  keyPoints: [
    "A polynomial hash reads a string as a base-B number mod a big prime.",
    "Rolling the window updates the hash in O(1).",
    "Prefix hashes give any substring's hash in O(1).",
    "Equal hashes usually mean equal strings: confirm, or use two hashes.",
    "Rabin-Karp finds a pattern in O(n + m) on average.",
  ],
  mistakes: [
    { title: "Letters worth 0", text: "If 'a' maps to 0, then \"a\", \"aa\" and \"aaa\" all hash to 0. Map letters from 1." },
    { title: "Negative values after subtracting", text: "In some languages `(h − x) % P` can be negative. Python's % is always non-negative, but add P first in C++ or Java." },
    { title: "Trusting one small hash", text: "A small modulus or base collides easily. Use a large prime, a base bigger than the alphabet, and check matches (or a second hash)." },
  ],
  template: {
    title: "Rabin-Karp with a rolling hash",
    code: `def find_all(text, pat, B=131, P=10**9 + 7):
    n, m = len(text), len(pat)
    if m > n:
        return []
    top = pow(B, m - 1, P)
    hp = ht = 0
    for i in range(m):
        hp = (hp * B + ord(pat[i])) % P
        ht = (ht * B + ord(text[i])) % P
    out = []
    for i in range(n - m + 1):
        if ht == hp and text[i:i + m] == pat:  # confirm on a hash match
            out.append(i)
        if i + m < n:
            ht = ((ht - ord(text[i]) * top) * B + ord(text[i + m])) % P
    return out

print(find_all("abracadabra", "abra"))  # [0, 7]
`,
    note: "`pow(B, m − 1, P)` is the weight of the letter that leaves the window.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `B, P = 10, 1000
h = 0
for ch in "bca":
    h = (h * B + (ord(ch) - 96)) % P
print(h)
`,
      options: ["231", "123", "321", "6"],
      answer: 0,
      explanation: "b = 2, c = 3, a = 1, read as a base-10 number: 231.",
    },
    {
      question: "With prefix hashes, how long does it take to get the hash of any substring?",
      options: ["O(1)", "O(length of the substring)", "O(n)", "O(log n)"],
      answer: 0,
      explanation: "pre[r] − pre[l]·B^(r − l), with the powers of B precomputed.",
    },
    {
      question: "Two different substrings have the same hash. What is that called?",
      options: ["A collision", "An overflow", "A rolling error", "A prefix match"],
      answer: 0,
      explanation: "Different inputs, same hash. Check the characters, or compare a second hash too.",
    },
  ],
};

export default content;
