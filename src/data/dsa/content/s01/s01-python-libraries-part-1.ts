import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s01-python-libraries-part-1",
  kind: "concept",
  story: { title: "a well-stocked toolbox", text: ["A carpenter could cut every board with a pocket knife, but a saw does it in seconds, and more reliably. Knowing which tool exists is half the skill.", "Python's standard containers are your saw, drill and level. C++ has the STL and Java has Collections; Python has these built in, ready to use."] },
  idea: [
    "**list**: an ordered, resizable array. Indexing, appending and popping from the end are O(1). Inserting or removing at the front is O(n), because everything shifts.",
    "**dict**: maps keys to values, with O(1) average lookup, insert and delete. Great for counts and 'have I seen this?' with extra data.",
    "**set**: unique items with O(1) average membership test. `x in my_set` is instant; `x in my_list` scans the whole list.",
    "**tuple**: an immutable list. Being hashable, it can be a dict key or a set item, e.g. a grid cell `(row, col)`.",
  ],
  visual: {
    "kind": "scene",
    "title": "Is 42 in the collection?",
    "frames": [
      {
        "caption": "`42 in nums` on a list checks one item at a time. First 7: not it.",
        "panels": [
          {
            "kind": "row",
            "id": "a",
            "cells": [
              7,
              17,
              3,
              42,
              12
            ],
            "title": "list",
            "pointers": {
              "i": 0
            },
            "bad": [
              0
            ]
          }
        ]
      },
      {
        "caption": "17, 3: still not it. The list has no idea where 42 might be, so it keeps scanning.",
        "panels": [
          {
            "kind": "row",
            "id": "a",
            "cells": [
              7,
              17,
              3,
              42,
              12
            ],
            "title": "list",
            "pointers": {
              "i": 2
            },
            "bad": [
              0,
              1,
              2
            ]
          }
        ]
      },
      {
        "caption": "Found after 4 checks. A list of a million items could need a million checks: O(n).",
        "panels": [
          {
            "kind": "row",
            "id": "a",
            "cells": [
              7,
              17,
              3,
              42,
              12
            ],
            "title": "list",
            "pointers": {
              "i": 3
            },
            "ok": [
              3
            ],
            "dim": [
              0,
              1,
              2
            ]
          },
          {
            "kind": "output",
            "id": "o",
            "title": "42 in list",
            "lines": [
              "True  (4 checks)"
            ]
          }
        ]
      },
      {
        "caption": "A set stores each item in a bucket chosen by its hash. hash(42) points straight at bucket 2: one step.",
        "panels": [
          {
            "kind": "flow",
            "id": "h",
            "steps": [
              {
                "label": "42"
              },
              {
                "label": "hash % 8",
                "sub": "= 2",
                "tone": "hi"
              },
              {
                "label": "bucket 2",
                "tone": "ok"
              }
            ],
            "title": "set lookup"
          },
          {
            "kind": "row",
            "id": "b",
            "cells": [
              "·",
              17,
              42,
              3,
              12,
              "·",
              "·",
              7
            ],
            "title": "set buckets",
            "ok": [
              2
            ],
            "pointers": {
              "42": 2
            }
          }
        ]
      },
      {
        "caption": "So pick the container by what you'll ask it. Many 'is it in there?' questions → use a set or dict.",
        "panels": [
          {
            "kind": "table",
            "id": "t",
            "rows": [
              {
                "k": "x in list",
                "v": "O(n)",
                "tone": "bad"
              },
              {
                "k": "x in set",
                "v": "O(1) on average",
                "tone": "ok"
              },
              {
                "k": "d[key] in dict",
                "v": "O(1) on average",
                "tone": "ok"
              }
            ],
            "title": "cost of one lookup",
            "head": [
              "operation",
              "time"
            ]
          }
        ]
      }
    ]
  },
  keyPoints: [
    "`list`: O(1) index, append and pop from the end; O(n) insert/remove at the front and `x in list`.",
    "`dict`: O(1) average get/set/delete by key. `d.get(k, 0)` reads with a default.",
    "`set`: O(1) average add/remove/`in`. Use it to remove duplicates and to ask 'seen before?'.",
    "Only immutable (hashable) values can be dict keys or set items: use tuples, not lists.",
  ],
  mistakes: [
    { title: "Checking membership in a list inside a loop", text: "`if x in seen_list` inside a loop is O(n²). Make `seen` a set." },
    { title: "Using a list as a dict key", text: "Lists can change, so they aren't hashable. Convert to a tuple first: `key = tuple(nums)`." },
  ],
  template: {
    title: "the everyday containers",
    code: `nums = [5, 3, 5, 1]
nums.append(9)            # O(1)
last = nums.pop()         # O(1)

counts = {}
for x in nums:
    counts[x] = counts.get(x, 0) + 1   # {5: 2, 3: 1, 1: 1}

unique = set(nums)        # {1, 3, 5}
print(3 in unique)        # True, O(1)

cell = (2, 4)             # hashable: usable as a key
visited = {cell}
`,
  },
  quiz: [
    {
      question: "Which check is O(1) on average?",
      options: ["x in a_list", "x in a_set", "a_list.index(x)", "a_list.count(x)"],
      answer: 1,
      explanation: "Sets (and dict keys) use hashing, so membership doesn't depend on size. The list operations all scan.",
    },
    {
      question: "What does this print?",
      code: `nums = [3, 1, 3, 2, 1]
print(len(set(nums)))
`,
      options: ["3", "5", "2", "1"],
      answer: 0,
      explanation: "A set keeps one copy of each value: {1, 2, 3}.",
    },
    {
      question: "What does this print?",
      code: `d = {}
for ch in "abca":
    d[ch] = d.get(ch, 0) + 1
print(d["a"], d.get("z", 0))
`,
      options: ["2 0", "1 0", "2 None", "Error"],
      answer: 0,
      explanation: "'a' appears twice. get with a default returns 0 for the missing key 'z' instead of raising an error.",
    },
  ],
};

export default content;
