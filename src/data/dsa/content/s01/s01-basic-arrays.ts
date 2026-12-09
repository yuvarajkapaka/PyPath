import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s01-basic-arrays",
  kind: "concept",
  story: { title: "a row of numbered lockers", text: ["A school corridor has lockers numbered 0, 1, 2… side by side. To reach locker 37 you walk straight to it; you don't open lockers 0 to 36 first.", "An array (a Python list) is exactly that: items stored next to each other, each reachable by its number, its **index**."] },
  idea: [
    "Arrays store items **contiguously**, so `nums[i]` is O(1). Indexes go from `0` to `len(nums) - 1`; Python also lets `nums[-1]` mean the last item.",
    "Most array problems are a **single pass**: walk the list once, keeping a few variables up to date (a sum, a count, the best so far). That's O(n) time and O(1) extra space.",
    "In-place means changing the list you were given (e.g. swapping items) instead of building a new one. It saves memory, which interviewers often ask for.",
  ],
  visual: {
    "kind": "scene",
    "title": "One pass for the running maximum",
    "frames": [
      {
        "caption": "Start with the first item: `best = nums[0]`, which is 5.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "best = nums[0]\nfor x in nums:\n    if x > best:\n        best = x\nprint(best)",
            "line": 1
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              5,
              1,
              8,
              3,
              8
            ],
            "title": "nums",
            "pointers": {
              "i": 0
            },
            "hi": [
              0
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "best",
                "value": 5,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "i = 1: is 1 bigger than 5? No, so best stays 5.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "best = nums[0]\nfor x in nums:\n    if x > best:\n        best = x\nprint(best)",
            "line": 3
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              5,
              1,
              8,
              3,
              8
            ],
            "title": "nums",
            "pointers": {
              "i": 1
            },
            "hi": [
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
                "name": "best",
                "value": 5
              }
            ]
          }
        ]
      },
      {
        "caption": "i = 2: 8 > 5, so best becomes 8.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "best = nums[0]\nfor x in nums:\n    if x > best:\n        best = x\nprint(best)",
            "line": 4
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              5,
              1,
              8,
              3,
              8
            ],
            "title": "nums",
            "pointers": {
              "i": 2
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
                "name": "best",
                "value": 8,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "i = 3: 3 is smaller. i = 4: 8 is not *bigger* than 8, so best stays.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "best = nums[0]\nfor x in nums:\n    if x > best:\n        best = x\nprint(best)",
            "line": 3
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              5,
              1,
              8,
              3,
              8
            ],
            "title": "nums",
            "pointers": {
              "i": 4
            },
            "hi": [
              4
            ],
            "ok": [
              2
            ],
            "dim": [
              0,
              1,
              3
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "best",
                "value": 8
              }
            ]
          }
        ]
      },
      {
        "caption": "Done: 8. Each item was looked at once, so the time is O(n), and the extra space is one variable, O(1).",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "best = nums[0]\nfor x in nums:\n    if x > best:\n        best = x\nprint(best)",
            "line": 5
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              5,
              1,
              8,
              3,
              8
            ],
            "title": "nums",
            "ok": [
              2
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "best",
                "value": 8,
                "tone": "ok"
              }
            ]
          },
          {
            "kind": "output",
            "id": "o",
            "title": "Output",
            "lines": [
              "8"
            ]
          }
        ]
      }
    ]
  },
  keyPoints: [
    "`nums[i]` is O(1); valid indexes are `0 … len(nums) - 1`, and negative indexes count from the end.",
    "Many problems need just one pass with a few running variables: O(n) time, O(1) space.",
    "In-place changes the given list (swap with `a[i], a[j] = a[j], a[i]`).",
    "Slicing `nums[a:b]` makes a **copy**, which costs O(b − a).",
  ],
  mistakes: [
    { title: "Index out of range", text: "`nums[len(nums)]` is one past the end. Loops like `range(1, len(nums))` that look at `nums[i-1]` are the safe way to compare neighbours." },
    { title: "Starting the maximum at 0", text: "If every number is negative, `best = 0` gives the wrong answer. Start from `nums[0]` or `float(\"-inf\")`." },
  ],
  template: {
    title: "the single pass",
    code: `def stats(nums: list[int]) -> tuple[int, int, int]:
    total, best, odd = 0, nums[0], 0
    for x in nums:
        total += x
        best = max(best, x)
        if x % 2 != 0:
            odd += 1
    return total, best, odd
`,
  },
  quiz: [
    {
      question: "What does this print?",
      code: `nums = [4, 8, 15, 16]
print(nums[-1], nums[1])
`,
      options: ["16 8", "4 8", "16 4", "15 8"],
      answer: 0,
      explanation: "-1 is the last item, and index 1 is the second item.",
    },
    {
      question: "What does this print?",
      code: `nums = [-7, -2, -9]
best = nums[0]
for x in nums:
    best = max(best, x)
print(best)
`,
      options: ["-2", "0", "-9", "-7"],
      answer: 0,
      explanation: "Starting from nums[0] (not 0) handles all-negative lists correctly.",
    },
    {
      question: "What is the time complexity of summing a list of n numbers with one loop?",
      options: ["O(n)", "O(1)", "O(n²)", "O(log n)"],
      answer: 0,
      explanation: "Each number is added once.",
    },
  ],
};

export default content;
