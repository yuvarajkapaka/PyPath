import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s01-basic-string",
  kind: "concept",
  story: { title: "a beaded necklace", text: ["A necklace is a row of beads you can count, compare and read in order, but you can't swap a bead without re-threading the whole thing.", "Python strings are like that: a sequence of characters you can index and slice, but they're **immutable**. To 'change' a string you build a new one."] },
  idea: [
    "Strings behave like lists of characters for reading: `s[0]`, `s[-1]`, `s[2:5]`, `len(s)`, `for ch in s`.",
    "They're **immutable**: `s[0] = \"x\"` is an error. To build a string step by step, collect pieces in a list and `\"\".join(pieces)` once at the end. That's O(n); repeated `s += ch` in a loop can be O(n²).",
    "Characters are numbers underneath: `ord(\"a\")` is 97, `chr(98)` is \"b\". That turns letters into array indexes for counting.",
    "Handy tools: `.lower()`, `.isalnum()`, `.isdigit()`, `.split()`, `s[::-1]` (reverse) and `sorted(s)`.",
  ],
  visual: {
    "kind": "scene",
    "title": "Reading 'level' from both ends",
    "frames": [
      {
        "caption": "Two pointers start at the ends. s[0] and s[4] are both 'l': a match, so both move inward.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "l, r = 0, len(s) - 1\nwhile l < r:\n    if s[l] != s[r]:\n        return False\n    l, r = l + 1, r - 1\nreturn True",
            "line": 3
          },
          {
            "kind": "row",
            "id": "s",
            "cells": [
              "'l'",
              "'e'",
              "'v'",
              "'e'",
              "'l'"
            ],
            "title": "s = 'level'",
            "pointers": {
              "l": 0,
              "r": 4
            },
            "hi": [
              0,
              4
            ]
          }
        ]
      },
      {
        "caption": "s[1] and s[3] are both 'e': another match.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "l, r = 0, len(s) - 1\nwhile l < r:\n    if s[l] != s[r]:\n        return False\n    l, r = l + 1, r - 1\nreturn True",
            "line": 3
          },
          {
            "kind": "row",
            "id": "s",
            "cells": [
              "'l'",
              "'e'",
              "'v'",
              "'e'",
              "'l'"
            ],
            "title": "s = 'level'",
            "pointers": {
              "l": 1,
              "r": 3
            },
            "hi": [
              1,
              3
            ],
            "ok": [
              0,
              4
            ]
          }
        ]
      },
      {
        "caption": "Now l == r: the pointers met. The middle letter has no partner to check, so 'level' is a palindrome.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "l, r = 0, len(s) - 1\nwhile l < r:\n    if s[l] != s[r]:\n        return False\n    l, r = l + 1, r - 1\nreturn True",
            "line": 6
          },
          {
            "kind": "row",
            "id": "s",
            "cells": [
              "'l'",
              "'e'",
              "'v'",
              "'e'",
              "'l'"
            ],
            "title": "s = 'level'",
            "pointers": {
              "l": 2,
              "r": 2
            },
            "ok": [
              0,
              1,
              3,
              4
            ],
            "hi": [
              2
            ]
          },
          {
            "kind": "output",
            "id": "o",
            "title": "Result",
            "lines": [
              "True"
            ]
          }
        ]
      },
      {
        "caption": "For 'lever' the very first pair differs ('l' vs 'r'), so it returns False straight away.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "l, r = 0, len(s) - 1\nwhile l < r:\n    if s[l] != s[r]:\n        return False\n    l, r = l + 1, r - 1\nreturn True",
            "line": 4
          },
          {
            "kind": "row",
            "id": "s",
            "cells": [
              "'l'",
              "'e'",
              "'v'",
              "'e'",
              "'r'"
            ],
            "title": "s = 'lever'",
            "pointers": {
              "l": 0,
              "r": 4
            },
            "bad": [
              0,
              4
            ]
          },
          {
            "kind": "output",
            "id": "o",
            "title": "Result",
            "lines": [
              "False"
            ]
          }
        ]
      },
      {
        "caption": "At most n/2 comparisons and no reversed copy: O(n) time, O(1) extra space. A string is read just like an array.",
        "panels": [
          {
            "kind": "row",
            "id": "s",
            "cells": [
              "'l'",
              "'e'",
              "'v'",
              "'e'",
              "'l'"
            ],
            "title": "s = 'level'",
            "ok": [
              0,
              1,
              2,
              3,
              4
            ]
          },
          {
            "kind": "note",
            "id": "n",
            "text": "s == s[::-1] also works, but it builds a whole reversed copy first: O(n) extra space."
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Index, slice, loop over and measure strings just like lists.",
    "Strings are immutable: build with a list of pieces and `\"\".join(...)`.",
    "`ord`/`chr` convert between characters and numbers (`ord(ch) - ord(\"a\")` gives 0–25).",
    "Two pointers from both ends solve many string problems in O(n).",
  ],
  mistakes: [
    { title: "Trying to change a character", text: "`s[i] = \"x\"` raises a TypeError. Convert to a list, change it, then join it back." },
    { title: "Comparing case-sensitively by accident", text: "\"A\" != \"a\". Use `.lower()` on both sides when case shouldn't matter." },
  ],
  template: {
    title: "string toolkit",
    code: `s = "Hello, World"
clean = "".join(ch.lower() for ch in s if ch.isalnum())   # 'helloworld'
is_pal = clean == clean[::-1]

parts = []
for ch in clean:
    parts.append(ch.upper())
shout = "".join(parts)          # build once: O(n)

idx = ord("c") - ord("a")         # 2
`,
  },
  quiz: [
    {
      question: "What does this print?",
      code: `s = "python"
print(s[1:4], s[-1])
`,
      options: ["yth n", "pyt n", "ytho n", "yth p"],
      answer: 0,
      explanation: "s[1:4] is indexes 1, 2 and 3 (y, t, h); s[-1] is the last character.",
    },
    {
      question: "What does this print?",
      code: `print(ord("d") - ord("a"), chr(ord("a") + 25))
`,
      options: ["3 z", "4 z", "3 y", "100 z"],
      answer: 0,
      explanation: "d is 3 letters after a; a + 25 is z.",
    },
    {
      question: "What does this print?",
      code: `s = "Race car"
t = "".join(ch.lower() for ch in s if ch.isalnum())
print(t == t[::-1])
`,
      options: ["True", "False", "racecar", "Error"],
      answer: 0,
      explanation: "Cleaning gives \"racecar\", which reads the same backwards.",
    },
  ],
};

export default content;
