import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s11-theory",
  kind: "concept",
  story: { title: "a window on a train", text: ["Looking out of a train window, you see a stretch of the landscape. As the train moves, one thing slides into view on the right and one slides out on the left; you never have to look at the whole country again.", "A sliding window does the same with a list or string: it keeps a summary of a stretch `[left, right]` and updates it as the ends move, instead of recomputing every subarray from scratch."] },
  idea: [
    "Many problems ask about **contiguous** pieces (subarrays or substrings): the longest one with some property, the shortest one, or how many there are. Checking every piece is O(n²) or worse.",
    "**Fixed-size window:** move both ends together. Add the new item on the right, remove the old item on the left: O(1) per step.",
    "**Variable-size window:** grow `right` one step at a time; while the window breaks the rule, shrink from `left`. Each index enters and leaves at most once, so the whole scan is O(n).",
    "It works when the rule is **monotonic**: if a window is valid, every smaller window inside it is valid too (like 'at most k zeros' or 'no repeated letters'). Negative numbers often break this for sums.",
    "**Counting 'exactly K'** is usually `at_most(K) − at_most(K − 1)`, where `at_most` adds `right − left + 1` (the number of valid windows ending at `right`) at each step.",
  ],
  visual: {
    "kind": "scene",
    "title": "Longest stretch with at most one 0",
    "frames": [
      {
        "caption": "Grow the window to the right: [1, 0, 1, 1] holds one 0, so it's valid. Length 4.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "l = zeros = best = 0\nfor r in range(len(a)):\n    zeros += a[r] == 0\n    while zeros > 1:\n        zeros -= a[l] == 0\n        l += 1\n    best = max(best, r - l + 1)",
            "line": 7
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              1,
              0,
              1,
              1,
              0,
              1
            ],
            "title": "a",
            "pointers": {
              "l": 0,
              "r": 3
            },
            "hi": [
              0,
              1,
              2,
              3
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "zeros",
                "value": 1
              },
              {
                "name": "best",
                "value": 4,
                "tone": "ok"
              }
            ]
          }
        ]
      },
      {
        "caption": "r = 4 adds a second 0. Now the window breaks the rule.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "l = zeros = best = 0\nfor r in range(len(a)):\n    zeros += a[r] == 0\n    while zeros > 1:\n        zeros -= a[l] == 0\n        l += 1\n    best = max(best, r - l + 1)",
            "line": 4
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              1,
              0,
              1,
              1,
              0,
              1
            ],
            "title": "a",
            "pointers": {
              "l": 0,
              "r": 4
            },
            "hi": [
              0,
              2,
              3
            ],
            "bad": [
              1,
              4
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "zeros",
                "value": 2,
                "tone": "bad"
              },
              {
                "name": "best",
                "value": 4
              }
            ]
          }
        ]
      },
      {
        "caption": "Shrink from the left until it's valid again: drop 1, then drop the first 0. l = 2, zeros = 1.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "l = zeros = best = 0\nfor r in range(len(a)):\n    zeros += a[r] == 0\n    while zeros > 1:\n        zeros -= a[l] == 0\n        l += 1\n    best = max(best, r - l + 1)",
            "line": 6
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              1,
              0,
              1,
              1,
              0,
              1
            ],
            "title": "a",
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
                "name": "zeros",
                "value": 1,
                "tone": "hi"
              },
              {
                "name": "best",
                "value": 4
              }
            ]
          }
        ]
      },
      {
        "caption": "Grow again: [1, 1, 0, 1] has length 4. The best stays 4.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "l = zeros = best = 0\nfor r in range(len(a)):\n    zeros += a[r] == 0\n    while zeros > 1:\n        zeros -= a[l] == 0\n        l += 1\n    best = max(best, r - l + 1)",
            "line": 7
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              1,
              0,
              1,
              1,
              0,
              1
            ],
            "title": "a",
            "pointers": {
              "l": 2,
              "r": 5
            },
            "hi": [
              2,
              3,
              4,
              5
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
                "name": "zeros",
                "value": 1
              },
              {
                "name": "best",
                "value": 4,
                "tone": "ok"
              }
            ]
          }
        ]
      },
      {
        "caption": "Each index enters the window once and leaves at most once, so it's O(n), not the O(n²) of trying every subarray.",
        "panels": [
          {
            "kind": "row",
            "id": "a",
            "cells": [
              1,
              0,
              1,
              1,
              0,
              1
            ],
            "title": "a",
            "ok": [
              0,
              1,
              2,
              3
            ]
          },
          {
            "kind": "note",
            "id": "n",
            "text": "Grow with r, shrink with l only while the window is broken.",
            "tone": "ok"
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Use it for contiguous subarrays and substrings.",
    "Fixed window: add the new item, drop the old one.",
    "Variable window: expand right; `while` invalid, shrink left; then record the answer.",
    "O(n) because each index moves into and out of the window once.",
    "Exactly K = at most K − at most (K − 1).",
  ],
  mistakes: [
    { title: "Using `if` instead of `while` to shrink", text: "One step left may not be enough to fix the window. Shrink until it's valid again." },
    { title: "Windows with negative numbers", text: "With negatives, shrinking can make a sum bigger, so the window logic breaks. Use prefix sums with a hash map instead (Step 4)." },
    { title: "Off-by-one window length", text: "The window `[left, right]` holds `right - left + 1` items." },
  ],
  template: {
    title: "variable-size window",
    code: `def longest_valid(items):
    left = 0
    best = 0
    state = {}                    # whatever describes the window
    for right, x in enumerate(items):
        add x to state
        while window is invalid:
            remove items[left] from state
            left += 1
        best = max(best, right - left + 1)
    return best
`,
    note: "For 'shortest valid window', record the answer *inside* the while loop instead, while the window is still valid.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `nums = [1, 3, 2, 5, 4]
k = 2
best = cur = sum(nums[:k])
for i in range(k, len(nums)):
    cur += nums[i] - nums[i - k]
    best = max(best, cur)
print(best)
`,
      options: ["9", "7", "5", "15"],
      answer: 0,
      explanation: "The window sums are 4, 5, 7 and 9; the largest is 9.",
    },
    {
      question: "Why is a variable-size sliding window O(n) even though it has a loop inside a loop?",
      options: ["`left` only ever moves forward, so it moves at most n times in total", "The inner loop runs at most once", "Python optimises nested loops", "It isn't; it's O(n²)"],
      answer: 0,
      explanation: "Both pointers only move right, so together they make at most 2n moves.",
    },
    {
      question: "How do you count subarrays with exactly K odd numbers using a window?",
      options: ["at_most(K) − at_most(K − 1)", "at_most(K) + at_most(K − 1)", "at_most(K) // 2", "You can't"],
      answer: 0,
      explanation: "Windows with at most K odds, minus those with at most K − 1, leaves exactly K.",
    },
  ],
};

export default content;
