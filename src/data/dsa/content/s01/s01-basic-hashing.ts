import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s01-basic-hashing",
  kind: "concept",
  story: { title: "the cloakroom ticket", text: ["At a theatre cloakroom you hand over your coat and get ticket 57. When you come back, the attendant doesn't search every hanger; they walk straight to hook 57.", "Hashing works the same way: a **hash function** turns a key (a number, a word) into a slot number, so storing and finding it takes one step."] },
  idea: [
    "Counting how often each value appears is the classic hashing job. Scanning the list once per value is O(n²); **one pass with a dict** is O(n).",
    "For small, known ranges (like lowercase letters), a plain list works as the hash table: `count[ord(ch) - ord('a')] += 1`. That's an array-based hash.",
    "Python's `dict` and `set` are hash tables. Lookups are O(1) on average. In the rare worst case (many keys landing in the same slot) they slow down, but you can rely on O(1) here.",
  ],
  visual: {
    "kind": "scene",
    "title": "Counting [2, 7, 2, 5, 2] with a dict",
    "frames": [
      {
        "caption": "Read 2: it isn't a key yet, so `counts[2] = 1`.",
        "panels": [
          {
            "kind": "row",
            "id": "a",
            "cells": [
              2,
              7,
              2,
              5,
              2
            ],
            "title": "nums",
            "pointers": {
              "x": 0
            },
            "hi": [
              0
            ]
          },
          {
            "kind": "table",
            "id": "c",
            "rows": [
              {
                "k": 2,
                "v": 1,
                "tone": "ok"
              }
            ],
            "title": "counts",
            "head": [
              "key",
              "count"
            ]
          }
        ]
      },
      {
        "caption": "Read 7: a new key, count 1.",
        "panels": [
          {
            "kind": "row",
            "id": "a",
            "cells": [
              2,
              7,
              2,
              5,
              2
            ],
            "title": "nums",
            "pointers": {
              "x": 1
            },
            "hi": [
              1
            ],
            "dim": [
              0
            ]
          },
          {
            "kind": "table",
            "id": "c",
            "rows": [
              {
                "k": 2,
                "v": 1
              },
              {
                "k": 7,
                "v": 1,
                "tone": "ok"
              }
            ],
            "title": "counts",
            "head": [
              "key",
              "count"
            ]
          }
        ]
      },
      {
        "caption": "Read 2 again: jump straight to key 2 and add 1. No searching.",
        "panels": [
          {
            "kind": "row",
            "id": "a",
            "cells": [
              2,
              7,
              2,
              5,
              2
            ],
            "title": "nums",
            "pointers": {
              "x": 2
            },
            "hi": [
              2
            ],
            "dim": [
              0,
              1
            ]
          },
          {
            "kind": "table",
            "id": "c",
            "rows": [
              {
                "k": 2,
                "v": 2,
                "tone": "hi"
              },
              {
                "k": 7,
                "v": 1
              }
            ],
            "title": "counts",
            "head": [
              "key",
              "count"
            ]
          }
        ]
      },
      {
        "caption": "Final: `{2: 3, 7: 1, 5: 1}`, built in one pass. Any count is now an O(1) lookup.",
        "panels": [
          {
            "kind": "row",
            "id": "a",
            "cells": [
              2,
              7,
              2,
              5,
              2
            ],
            "title": "nums",
            "ok": [
              0,
              1,
              2,
              3,
              4
            ]
          },
          {
            "kind": "table",
            "id": "c",
            "rows": [
              {
                "k": 2,
                "v": 3,
                "tone": "ok"
              },
              {
                "k": 7,
                "v": 1
              },
              {
                "k": 5,
                "v": 1
              }
            ],
            "title": "counts",
            "head": [
              "key",
              "count"
            ]
          }
        ]
      }
    ]
  },
  keyPoints: [
    "**Precompute** counts in one pass, then answer each question in O(1).",
    "A dict counts anything; a list of size 26 (or 10, or 128) counts small known ranges.",
    "`collections.Counter(nums)` builds the count dict in one line.",
    "Hash lookups are O(1) on average, which turns many O(n²) solutions into O(n).",
  ],
  mistakes: [
    { title: "Calling `.count()` inside a loop", text: "`nums.count(x)` scans the whole list every time: O(n²) overall. Count once with a dict instead." },
    { title: "Forgetting missing keys", text: "`d[x] += 1` raises a KeyError the first time. Use `d.get(x, 0) + 1`, `defaultdict(int)` or `Counter`." },
  ],
  template: {
    title: "count, then query",
    code: `def build_counts(nums: list[int]) -> dict[int, int]:
    counts = {}
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
    return counts

counts = build_counts([2, 7, 2, 5, 2])
print(counts.get(2, 0), counts.get(9, 0))   # 3 0

letters = [0] * 26
for ch in "hello":
    letters[ord(ch) - ord("a")] += 1
`,
  },
  quiz: [
    {
      question: "What does this print?",
      code: `counts = {}
for x in [4, 1, 4, 4, 1]:
    counts[x] = counts.get(x, 0) + 1
print(counts[4], counts[1])
`,
      options: ["3 2", "2 3", "1 1", "5 5"],
      answer: 0,
      explanation: "4 appears three times and 1 twice.",
    },
    {
      question: "What does this print?",
      code: `letters = [0] * 26
for ch in "banana":
    letters[ord(ch) - ord("a")] += 1
print(letters[0], letters[1])
`,
      options: ["3 1", "1 3", "2 1", "3 2"],
      answer: 0,
      explanation: "Index 0 counts 'a' (three of them), index 1 counts 'b' (one).",
    },
    {
      question: "Why is counting with a dict better than calling nums.count(x) for every x?",
      options: ["It's O(n) instead of O(n²)", "It uses less memory", "It sorts the numbers", "count() is wrong"],
      answer: 0,
      explanation: "One pass fills the dict; .count() rescans the list for every element.",
    },
  ],
};

export default content;
