import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s07-learn-all-patterns-of-subsequences-theory",
  kind: "concept",
  story: { title: "packing for a trip", text: ["You have five things on the bed and a small bag. For each item you decide: take it or leave it. Every possible bag is one path of yes/no choices.", "A **subsequence** is exactly that: keep or skip each item, keeping the order. Recursion explores all those choices, and three small changes to the same code answer three different questions."] },
  idea: [
    "The base pattern is **pick / not pick**. At index i, call yourself once with `nums[i]` added to the path and once without it. When i reaches the end, the path is one subsequence. There are 2ⁿ of them.",
    "**Pattern 1: all answers.** At the end, record the path if it meets the condition (for example, its sum is k). Every branch is explored.",
    "**Pattern 2: any one answer.** Make the function return True or False. Return True as soon as a branch finds a match and **stop**: don't call the second branch if the first one succeeded.",
    "**Pattern 3: count the answers.** Return 1 for a match and 0 otherwise, and return `left + right` from each call. No path needs to be stored at all.",
    "When items can't be negative, cut a branch as soon as its sum passes k. That **pruning** keeps the same answers while skipping work.",
  ],
  visual: {
    "kind": "scene",
    "title": "Counting subsequences of [1, 2, 1] that add up to 2",
    "frames": [
      {
        "caption": "At index 0 choose: pick 1 or skip it. Each call handles one index and trusts the calls below it.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "def count(i, total):\n    if i == len(nums):\n        return 1 if total == k else 0\n    pick = count(i + 1, total + nums[i])\n    skip = count(i + 1, total)\n    return pick + skip",
            "line": 4
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              1,
              2,
              1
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
            "kind": "stack",
            "id": "st",
            "title": "Call stack",
            "items": [
              {
                "label": "count(0, 0)",
                "detail": "pick 1?",
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "Pick 1, then pick 2: the total is already 3, and the last 1 makes 4 or keeps 3. Neither leaf is 2, so this branch returns 0.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "def count(i, total):\n    if i == len(nums):\n        return 1 if total == k else 0\n    pick = count(i + 1, total + nums[i])\n    skip = count(i + 1, total)\n    return pick + skip",
            "line": 3
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              1,
              2,
              1
            ],
            "title": "nums",
            "pointers": {
              "i": 2
            },
            "hi": [
              0,
              1
            ],
            "bad": [
              2
            ]
          },
          {
            "kind": "stack",
            "id": "st",
            "title": "Call stack",
            "items": [
              {
                "label": "count(0, 0)"
              },
              {
                "label": "count(1, 1)",
                "detail": "picked 1"
              },
              {
                "label": "count(2, 3)",
                "detail": "picked 2",
                "tone": "bad"
              }
            ]
          }
        ]
      },
      {
        "caption": "Pick 1, skip 2, pick the last 1: total 2 at the end. That leaf returns 1.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "def count(i, total):\n    if i == len(nums):\n        return 1 if total == k else 0\n    pick = count(i + 1, total + nums[i])\n    skip = count(i + 1, total)\n    return pick + skip",
            "line": 3
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              1,
              2,
              1
            ],
            "title": "nums",
            "ok": [
              0,
              2
            ],
            "dim": [
              1
            ]
          },
          {
            "kind": "stack",
            "id": "st",
            "title": "Call stack",
            "items": [
              {
                "label": "count(0, 0)"
              },
              {
                "label": "count(1, 1)",
                "detail": "picked 1"
              },
              {
                "label": "count(2, 1)",
                "detail": "skipped 2"
              },
              {
                "label": "count(3, 2)",
                "detail": "returns 1",
                "tone": "ok"
              }
            ]
          }
        ]
      },
      {
        "caption": "Skip 1, pick 2, skip 1 is the other match. The answers add up on the way back: 1 + 1 = 2.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "def count(i, total):\n    if i == len(nums):\n        return 1 if total == k else 0\n    pick = count(i + 1, total + nums[i])\n    skip = count(i + 1, total)\n    return pick + skip",
            "line": 6
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              1,
              2,
              1
            ],
            "title": "nums",
            "ok": [
              1
            ],
            "dim": [
              0,
              2
            ]
          },
          {
            "kind": "output",
            "id": "o",
            "title": "Leaves that hit 2",
            "lines": [
              "[1, 1]  → 1",
              "[2]     → 1",
              "total   → 2"
            ]
          }
        ]
      },
      {
        "caption": "Same tree, three questions: record the path at a matching leaf (all answers), return True and stop (any answer), or return 1/0 and add (count).",
        "panels": [
          {
            "kind": "flow",
            "id": "f",
            "steps": [
              {
                "label": "All",
                "sub": "append the path",
                "tone": "hi"
              },
              {
                "label": "Any",
                "sub": "return True early",
                "tone": "hi"
              },
              {
                "label": "Count",
                "sub": "return 1 or 0, add",
                "tone": "hi"
              }
            ],
            "title": "Change only the leaf and the return"
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Pick / not pick explores all 2ⁿ subsequences.",
    "All answers: record at the leaf.",
    "Any one answer: return True and stop early.",
    "Count answers: return 1 or 0 and add the two branches.",
    "Prune a branch as soon as it can't succeed.",
  ],
  mistakes: [
    { title: "Forgetting to undo the pick", text: "If you append to a shared path, pop it before the 'not pick' call, or the skipped branch still holds the item." },
    { title: "Not stopping in 'any one'", text: "`return left or right` with both calls made first still explores everything. Check the first call and return early." },
    { title: "Storing paths just to count them", text: "For counting, return numbers. Building a list of 2ⁿ paths wastes time and memory." },
  ],
  template: {
    title: "The three patterns",
    code: `def all_with_sum(nums, k):
    out, path = [], []

    def go(i, total):
        if i == len(nums):
            if total == k:
                out.append(path[:])
            return
        path.append(nums[i])  # pick
        go(i + 1, total + nums[i])
        path.pop()            # undo, then skip
        go(i + 1, total)

    go(0, 0)
    return out


def any_with_sum(nums, k, i=0, total=0):
    if i == len(nums):
        return total == k
    if any_with_sum(nums, k, i + 1, total + nums[i]):
        return True  # stop: one is enough
    return any_with_sum(nums, k, i + 1, total)


def count_with_sum(nums, k, i=0, total=0):
    if i == len(nums):
        return 1 if total == k else 0
    return count_with_sum(nums, k, i + 1, total + nums[i]) + count_with_sum(nums, k, i + 1, total)


print(all_with_sum([1, 2, 1], 2))    # [[1, 1], [2]]
print(any_with_sum([1, 2, 1], 2))    # True
print(count_with_sum([1, 2, 1], 2))  # 2
`,
    note: "Only the leaf and the return value change between the three.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `def count(nums, k, i=0, total=0):
    if i == len(nums):
        return 1 if total == k else 0
    return count(nums, k, i + 1, total + nums[i]) + count(nums, k, i + 1, total)

print(count([1, 1, 1], 2))
`,
      options: ["3", "2", "1", "8"],
      answer: 0,
      explanation: "Any two of the three 1s add up to 2, and there are 3 ways to choose two of them.",
    },
    {
      question: "How many subsequences does a list of 5 items have (counting the empty one)?",
      options: ["32", "25", "10", "120"],
      answer: 0,
      explanation: "Two choices per item: 2⁵ = 32.",
    },
    {
      question: "In the 'any one answer' pattern, what makes it faster than the 'all answers' one?",
      options: ["It returns as soon as one branch succeeds", "It skips the base case", "It sorts the list first", "It uses a loop instead of recursion"],
      answer: 0,
      explanation: "Once a match is found, the remaining branches are never called.",
    },
  ],
};

export default content;
