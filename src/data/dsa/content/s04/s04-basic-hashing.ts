import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s04-basic-hashing",
  kind: "concept",
  story: { title: "a cloakroom", text: ["At a theatre cloakroom you hand over a coat and get a numbered ticket. Later the attendant doesn't search every hook: the number on the ticket says exactly where your coat hangs.", "A **hash map** works the same way. A hash function turns a key into a slot number, so storing and finding a value takes about the same short time however many items there are."] },
  idea: [
    "A **hash function** turns a key (a number, a string, a tuple) into a whole number, and that number picks a **bucket**. Python's `dict` and `set` do this for you: `d[key] = value`, `key in d` and `d.get(key, 0)` are all O(1) on average.",
    "Two keys can land in the same bucket (a **collision**). The table handles it and grows when it gets full, so the average stays O(1). The worst case is O(n), but with Python's built-in types you won't meet it in practice.",
    "The pattern behind this whole step is **'have I seen this before?'** Walk through the list once and keep a dictionary of what you've seen. For subarray problems, store **prefix sums**: if `prefix − k` was seen earlier, the items in between add up to k.",
    "Only **unchangeable** values can be keys: numbers, strings and tuples work; lists and dicts don't, because their hash would change when they change.",
  ],
  visual: {
    "kind": "scene",
    "title": "Have I seen its partner? Pairs adding up to 7",
    "frames": [
      {
        "caption": "Look for two numbers in [2, 5, 4, 3] that add up to 7. Start with an empty set of numbers seen so far.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "seen = set()\nfor x in nums:\n    if target - x in seen:\n        return True\n    seen.add(x)\nreturn False",
            "line": 1
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              2,
              5,
              4,
              3
            ],
            "title": "nums"
          },
          {
            "kind": "table",
            "id": "s",
            "rows": [
              {
                "k": "(empty)",
                "v": "",
                "tone": "dim"
              }
            ],
            "title": "seen",
            "head": [
              "key",
              "stored"
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "target",
                "value": 7
              }
            ]
          }
        ]
      },
      {
        "caption": "x = 2. Its partner would be 7 − 2 = 5. Is 5 in the set? No (an O(1) check). Add 2.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "seen = set()\nfor x in nums:\n    if target - x in seen:\n        return True\n    seen.add(x)\nreturn False",
            "line": 5
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              2,
              5,
              4,
              3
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
            "id": "s",
            "rows": [
              {
                "k": "2",
                "v": "✓",
                "tone": "hi"
              }
            ],
            "title": "seen",
            "head": [
              "key",
              "stored"
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "target",
                "value": 7
              },
              {
                "name": "need",
                "value": 5,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "x = 5. Its partner is 7 − 5 = 2, and 2 is in the set. Found 2 + 5 without a second loop.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "seen = set()\nfor x in nums:\n    if target - x in seen:\n        return True\n    seen.add(x)\nreturn False",
            "line": 4
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              2,
              5,
              4,
              3
            ],
            "title": "nums",
            "pointers": {
              "x": 1
            },
            "ok": [
              0,
              1
            ]
          },
          {
            "kind": "table",
            "id": "s",
            "rows": [
              {
                "k": "2",
                "v": "✓",
                "tone": "ok"
              }
            ],
            "title": "seen",
            "head": [
              "key",
              "stored"
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "target",
                "value": 7
              },
              {
                "name": "need",
                "value": 2,
                "tone": "ok"
              }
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
        "caption": "A nested loop would compare every pair: O(n²). The set answers 'seen it?' in O(1), so one pass is O(n).",
        "panels": [
          {
            "kind": "row",
            "id": "a",
            "cells": [
              2,
              5,
              4,
              3
            ],
            "title": "nums",
            "ok": [
              0,
              1
            ]
          },
          {
            "kind": "note",
            "id": "n",
            "text": "The same move powers this whole step: store what you've seen (a value, a count or a prefix sum) and look up what you need."
          }
        ]
      }
    ]
  },
  keyPoints: [
    "A hash map stores and finds a key in O(1) on average.",
    "Use `dict.get(key, 0)` or `Counter` to count without checking first.",
    "'Seen before?' + one pass replaces a nested loop.",
    "Store prefix sums: `prefix − k` seen earlier means a subarray adds up to k.",
    "Keys must be unchangeable: use a tuple, not a list.",
  ],
  mistakes: [
    { title: "Forgetting the empty prefix", text: "Start the dictionary with `{0: 1}` (or `{0: -1}` for indexes), or subarrays that start at index 0 are missed." },
    { title: "Using a list as a key", text: "`d[[1, 2]] = 3` raises TypeError. Convert it: `d[tuple(lst)] = 3`." },
    { title: "Updating the map too early", text: "Look up `prefix − k` **before** adding the current prefix, or an empty subarray can be counted when k is 0." },
  ],
  template: {
    title: "Prefix sums in a dictionary",
    code: `def count_subarrays(nums, k):
    seen = {0: 1}  # the empty prefix
    prefix = count = 0
    for x in nums:
        prefix += x
        count += seen.get(prefix - k, 0)
        seen[prefix] = seen.get(prefix, 0) + 1
    return count

print(count_subarrays([1, 2, 1, 2], 3))  # 3
`,
    note: "Swap 'count' for 'first index seen' to find the longest such subarray instead.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `from collections import Counter
c = Counter("banana")
print(c["a"], c["z"])
`,
      options: ["3 0", "3 None", "2 0", "an error"],
      answer: 0,
      explanation: "'a' appears 3 times, and a Counter returns 0 for missing keys instead of raising KeyError.",
    },
    {
      question: "Which of these can be a dictionary key?",
      options: ["(1, 2)", "[1, 2]", "{1: 2}", "{1, 2}"],
      answer: 0,
      explanation: "Tuples can't change, so they can be hashed. Lists, dicts and sets can change, so they can't.",
    },
    {
      question: "Why start the prefix-sum dictionary with {0: 1}?",
      options: ["So subarrays starting at index 0 are counted", "To avoid a KeyError", "Because sums can't be negative", "It's only needed when k is 0"],
      answer: 0,
      explanation: "A subarray from index 0 to i adds up to prefix[i], so it needs prefix − k = 0 to have been 'seen' once.",
    },
  ],
};

export default content;
