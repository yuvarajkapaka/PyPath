import type { ConceptContent } from "../content-types.ts";

const content: ConceptContent = {
  id: "primer-s06",
  kind: "concept",
  story: { title: "Reading a receipt", text: ["A shop's till prints a receipt as one long line of characters. To make sense of it you scan from left to right: brackets group items, symbols stand for numbers, and stretches of text belong together.", "Most string problems are this same scan. What changes is what you **remember** as you go: a counter, a running number, or a window of letters."] },
  idea: [
    "**Scan with a counter.** For brackets, keep a depth that goes up at `(` and down at `)`. The depth tells you where a group starts and ends, and how deep you are, with no stack needed.",
    "**Convert as you read.** To turn text into a number, build it digit by digit: `num = num * 10 + digit`. For Roman numerals, look one symbol ahead to decide whether to add or subtract.",
    "**Work with substrings.** A string of length n has about n² / 2 substrings. Grow them from each start so counts can be reused, use a **sliding window** when a condition only gets worse as the window grows, or **expand from a centre** for palindromes.",
    "Python strings can't be changed in place. Collect the pieces of an answer in a list and `''.join()` them once at the end; adding to a string inside a loop copies it every time.",
  ],
  visual: {
    "kind": "scene",
    "title": "Removing the outer brackets of \"(()())(())\"",
    "frames": [
      {
        "caption": "Walk left to right with a depth counter. This '(' arrives at depth 0, so it opens a new part: skip it.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "depth = 0\nfor ch in s:\n    if ch == \"(\":\n        if depth > 0: keep(ch)\n        depth += 1\n    else:\n        depth -= 1\n        if depth > 0: keep(ch)",
            "line": 4
          },
          {
            "kind": "row",
            "id": "s",
            "cells": [
              "(",
              "(",
              ")",
              "(",
              ")",
              ")",
              "(",
              "(",
              ")",
              ")"
            ],
            "title": "s",
            "pointers": {
              "i": 0
            },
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
                "name": "depth",
                "value": 1,
                "tone": "hi"
              }
            ]
          },
          {
            "kind": "output",
            "id": "o",
            "title": "kept",
            "lines": [
              ""
            ]
          }
        ]
      },
      {
        "caption": "Inside the part, depth moves between 1 and 2. Every bracket here is kept.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "depth = 0\nfor ch in s:\n    if ch == \"(\":\n        if depth > 0: keep(ch)\n        depth += 1\n    else:\n        depth -= 1\n        if depth > 0: keep(ch)",
            "line": 4
          },
          {
            "kind": "row",
            "id": "s",
            "cells": [
              "(",
              "(",
              ")",
              "(",
              ")",
              ")",
              "(",
              "(",
              ")",
              ")"
            ],
            "title": "s",
            "pointers": {
              "i": 4
            },
            "dim": [
              0
            ],
            "ok": [
              1,
              2,
              3,
              4
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "depth",
                "value": 1
              }
            ]
          },
          {
            "kind": "output",
            "id": "o",
            "title": "kept",
            "lines": [
              "()()"
            ]
          }
        ]
      },
      {
        "caption": "This ')' brings depth back to 0: it closes the part, so skip it too.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "depth = 0\nfor ch in s:\n    if ch == \"(\":\n        if depth > 0: keep(ch)\n        depth += 1\n    else:\n        depth -= 1\n        if depth > 0: keep(ch)",
            "line": 8
          },
          {
            "kind": "row",
            "id": "s",
            "cells": [
              "(",
              "(",
              ")",
              "(",
              ")",
              ")",
              "(",
              "(",
              ")",
              ")"
            ],
            "title": "s",
            "pointers": {
              "i": 5
            },
            "dim": [
              0,
              5
            ],
            "ok": [
              1,
              2,
              3,
              4
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "depth",
                "value": 0,
                "tone": "hi"
              }
            ]
          },
          {
            "kind": "output",
            "id": "o",
            "title": "kept",
            "lines": [
              "()()"
            ]
          }
        ]
      },
      {
        "caption": "The second part works the same way. Result: \"()()()\". One counter replaced a whole stack, and the scan is O(n).",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "depth = 0\nfor ch in s:\n    if ch == \"(\":\n        if depth > 0: keep(ch)\n        depth += 1\n    else:\n        depth -= 1\n        if depth > 0: keep(ch)",
            "line": 8
          },
          {
            "kind": "row",
            "id": "s",
            "cells": [
              "(",
              "(",
              ")",
              "(",
              ")",
              ")",
              "(",
              "(",
              ")",
              ")"
            ],
            "title": "s",
            "dim": [
              0,
              5,
              6,
              9
            ],
            "ok": [
              1,
              2,
              3,
              4,
              7,
              8
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "depth",
                "value": 0,
                "tone": "ok"
              }
            ]
          },
          {
            "kind": "output",
            "id": "o",
            "title": "kept",
            "lines": [
              "()()()"
            ]
          }
        ]
      }
    ]
  },
  keyPoints: [
    "A depth counter replaces a stack whenever there's only one kind of bracket.",
    "Build numbers digit by digit and check the range as you go.",
    "Look one item ahead when its meaning depends on its neighbour (IV vs VI).",
    "exactly(k) = atMost(k) − atMost(k − 1) turns an awkward count into two sliding windows.",
    "Every palindrome grows outwards from a centre: n letters and n − 1 gaps.",
  ],
  mistakes: [
    { title: "Adding to a string in a loop", text: "`out += ch` copies the whole string each time, so a loop becomes O(n²). Append to a list and join once." },
    { title: "Forgetting even-length palindromes", text: "Expanding only from letters finds 'aba' but misses 'abba'. Also expand from every gap between two letters." },
    { title: "Clamping too late", text: "In languages with fixed-size integers the number overflows before you clamp it. Check the range while building it." },
  ],
  template: {
    title: "Scan with a counter",
    code: `def scan(s: str) -> int:
    depth = best = 0
    for ch in s:
        if ch == "(":
            depth += 1
            best = max(best, depth)
        elif ch == ")":
            depth -= 1
    return best

print(scan("(a(b)(c(d)))"))  # 3
`,
    note: "Swap what you remember (depth, a number, letter counts) and the same loop solves most of this step.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `depth = best = 0
for ch in "(()(()))":
    depth += 1 if ch == "(" else -1
    best = max(best, depth)
print(best)
`,
      options: ["3", "2", "4", "1"],
      answer: 0,
      explanation: "The depth goes 1, 2, 1, 2, 3, 2, 1, 0, so the most at once is 3.",
    },
    {
      question: "How many centres does expand-around-centre try for a string of length n?",
      options: ["2n − 1", "n", "n²", "n / 2"],
      answer: 0,
      explanation: "n letters (odd-length palindromes) plus n − 1 gaps (even-length ones).",
    },
    {
      question: "Substrings with exactly 3 distinct letters equal…",
      options: ["atMost(3) − atMost(2)", "atMost(3) + atMost(2)", "atMost(3) − atMost(1)", "atMost(4) − atMost(3)"],
      answer: 0,
      explanation: "Everything with at most 3, minus everything with at most 2, leaves exactly 3.",
    },
  ],
  guide: {
    intro: "Every problem in this step is one left-to-right scan. Pick what to remember as you go.",
    groups: [
      { technique: "Bracket depth", problems: [
        { id: "s06-remove-outermost-parentheses", tip: "Keep a bracket unless it opens at depth 0 or closes back to depth 0." },
        { id: "s06-maximum-nesting-depth-of-the-parentheses", tip: "The answer is the highest value the depth counter reaches." },
      ] },
      { technique: "Text to numbers", problems: [
        { id: "s06-roman-to-integer", tip: "Subtract a symbol when the next one is bigger; otherwise add it." },
        { id: "s06-string-to-integer-atoi", tip: "Spaces, then a sign, then digits; clamp to 32 bits as you build the number." },
      ] },
      { technique: "Substrings", problems: [
        { id: "s06-count-number-of-substrings", tip: "Two sliding windows: atMost(k) − atMost(k − 1)." },
        { id: "s06-longest-palindromic-substring", tip: "Expand from all 2n − 1 centres and keep the longest." },
        { id: "s06-sum-of-beauty-of-all-substrings", tip: "Fix the start, grow the end, and keep a 26-slot count." },
      ] },
    ],
  },
};

export default content;
