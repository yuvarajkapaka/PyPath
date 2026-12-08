import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s01-dry-runs-edge-cases-and-debugging",
  kind: "concept",
  story: { title: "the pilot's checklist", text: ["Before take-off, pilots walk through a checklist even though they've flown a thousand times. Most flights are routine, but the checklist catches the rare problem before it matters.", "A dry run is your checklist: you play the computer, line by line, with a pen and a small example. Edge cases are the rare conditions: empty input, one item, negative numbers, the biggest value."] },
  idea: [
    "A **dry run** means tracing your code by hand: keep a little table of variables and update it line by line. It finds bugs before you run anything.",
    "**Edge cases** are inputs at the boundaries: empty lists, a single element, all-equal values, zero, negatives, the largest allowed input. Most hidden tests in this track are edge cases.",
    "**Debugging** is detective work: reproduce the bug with the smallest input you can, then find the first line where reality differs from what you expected. Visualize mode is a dry run done for you.",
  ],
  visual: {
    "kind": "scene",
    "title": "Dry run: count_odd([3, 8, 5])",
    "frames": [
      {
        "caption": "count = 0. x = 3: odd, so count = 1.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "def count_odd(nums):\n    count = 0\n    for x in nums:\n        if x % 2 != 0:\n            count += 1\n    return count",
            "line": 5
          },
          {
            "kind": "row",
            "id": "r",
            "cells": [
              3,
              8,
              5
            ],
            "title": "nums",
            "pointers": {
              "x": 0
            },
            "ok": [
              0
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "count",
                "value": 1,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "x = 8: even, count stays 1.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "def count_odd(nums):\n    count = 0\n    for x in nums:\n        if x % 2 != 0:\n            count += 1\n    return count",
            "line": 4
          },
          {
            "kind": "row",
            "id": "r",
            "cells": [
              3,
              8,
              5
            ],
            "title": "nums",
            "pointers": {
              "x": 1
            },
            "bad": [
              1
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
                "name": "count",
                "value": 1
              }
            ]
          }
        ]
      },
      {
        "caption": "x = 5: odd, count = 2.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "def count_odd(nums):\n    count = 0\n    for x in nums:\n        if x % 2 != 0:\n            count += 1\n    return count",
            "line": 5
          },
          {
            "kind": "row",
            "id": "r",
            "cells": [
              3,
              8,
              5
            ],
            "title": "nums",
            "pointers": {
              "x": 2
            },
            "ok": [
              2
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
                "name": "count",
                "value": 2,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "Return 2. Now the edge cases: `[]` should give 0, and `[-3]` should give 1 (-3 % 2 is 1 in Python).",
        "panels": [
          {
            "kind": "table",
            "id": "t",
            "rows": [
              {
                "k": "[3, 8, 5]",
                "v": "2 ✓",
                "tone": "ok"
              },
              {
                "k": "[]",
                "v": "0 ✓",
                "tone": "ok"
              },
              {
                "k": "[-3]",
                "v": "1 ✓",
                "tone": "ok"
              }
            ],
            "title": "checks",
            "head": [
              "input",
              "result"
            ]
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Dry-run with a variable table: one row per step, one column per variable.",
    "Always check: **empty**, **one element**, **duplicates**, **negatives/zero**, the **largest** input.",
    "Shrink a failing input to the smallest one that still fails.",
    "Find the first line where a variable's value isn't what you expected. The bug is at or just before it.",
  ],
  mistakes: [
    { title: "Changing code at random", text: "Guess-and-check wastes time. Trace the failing input and find the exact line that goes wrong." },
    { title: "Off-by-one errors", text: "`range(1, n)` stops at n − 1. Check the first and last loop values in every dry run." },
  ],
  template: {
    title: "an edge-case checklist",
    code: `tests = [
    [],            # empty
    [7],           # one element
    [2, 2, 2],     # all equal
    [-5, 0, 5],    # negatives and zero
    list(range(10**5)),  # big
]
for t in tests:
    print(t[:5], solve(t))
`,
  },
  quiz: [
    {
      question: "What is a dry run?",
      options: ["Running code with no input", "Tracing code by hand, tracking each variable", "Running code twice", "Deleting code to see what breaks"],
      answer: 1,
      explanation: "You act as the computer, step by step, with a variable table.",
    },
    {
      question: "Which of these is an edge case for 'find the maximum of a list'?",
      options: ["[3, 9, 4]", "[1, 2, 3, 4, 5]", "[] (an empty list)", "[10, 20]"],
      answer: 2,
      explanation: "An empty list has no maximum. Your code must decide what to do instead of crashing.",
    },
    {
      question: "What does this print?",
      code: `total = 0
for i in range(1, 5):
    total += i
print(total)
`,
      options: ["10", "15", "4", "5"],
      answer: 0,
      explanation: "range(1, 5) is 1, 2, 3, 4 (it stops before 5), so the total is 10. A classic off-by-one check.",
    },
  ],
};

export default content;
