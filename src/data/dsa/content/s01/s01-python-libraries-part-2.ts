import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s01-python-libraries-part-2",
  kind: "concept",
  story: { title: "the hospital front desk", text: ["A walk-in clinic serves people in arrival order: a queue. The emergency room serves the most urgent case first: a priority queue. The records office finds a file instantly because the drawers are sorted.", "Python has a ready-made tool for each: `deque` for queues, `heapq` for priority queues, and `bisect` for searching sorted lists."] },
  idea: [
    "**collections.deque**: a double-ended queue. `append`/`appendleft`/`pop`/`popleft` are all O(1), unlike `list.pop(0)`, which is O(n). Use it for BFS and sliding windows.",
    "**collections.Counter** and **defaultdict**: counting and grouping without `if key in d` checks. `Counter(s).most_common(2)` gives the two most frequent items.",
    "**heapq**: turns a list into a **min-heap**. `heappush` and `heappop` are O(log n) and always give back the smallest item. For a max-heap, push negated values.",
    "**bisect**: binary search on a sorted list. `bisect_left(a, x)` finds where `x` would go, in O(log n).",
  ],
  visual: {
    "kind": "scene",
    "title": "A min-heap always hands you the smallest",
    "frames": [
      {
        "caption": "A plain list [7, 2, 9, 4], drawn as a tree: index i has children 2i + 1 and 2i + 2.",
        "panels": [
          {
            "kind": "tree",
            "id": "t",
            "nodes": [
              7,
              2,
              9,
              4
            ],
            "title": "as a tree"
          },
          {
            "kind": "row",
            "id": "r",
            "cells": [
              7,
              2,
              9,
              4
            ],
            "title": "h",
            "keys": [
              7,
              2,
              9,
              4
            ]
          }
        ]
      },
      {
        "caption": "`heapify` rearranges it in O(n) so every parent is ≤ its children. The smallest, 2, is now at index 0.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "import heapq\nheapq.heapify(h)\nheapq.heappop(h)\nheapq.heappush(h, 1)",
            "line": 2
          },
          {
            "kind": "tree",
            "id": "t",
            "nodes": [
              2,
              4,
              9,
              7
            ],
            "title": "as a tree",
            "ok": [
              0
            ]
          },
          {
            "kind": "row",
            "id": "r",
            "cells": [
              2,
              4,
              9,
              7
            ],
            "title": "h",
            "keys": [
              2,
              4,
              9,
              7
            ],
            "ok": [
              0
            ],
            "pointers": {
              "h[0]": 0
            }
          }
        ]
      },
      {
        "caption": "`heappop` returns 2. The last item jumps to the top and sinks to its place: O(log n). Now 4 is on top.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "import heapq\nheapq.heapify(h)\nheapq.heappop(h)\nheapq.heappush(h, 1)",
            "line": 3
          },
          {
            "kind": "tree",
            "id": "t",
            "nodes": [
              4,
              7,
              9
            ],
            "title": "as a tree",
            "hi": [
              0
            ]
          },
          {
            "kind": "row",
            "id": "r",
            "cells": [
              4,
              7,
              9
            ],
            "title": "h",
            "keys": [
              4,
              7,
              9
            ],
            "hi": [
              0
            ],
            "pointers": {
              "h[0]": 0
            }
          },
          {
            "kind": "output",
            "id": "o",
            "title": "popped",
            "lines": [
              "2"
            ]
          }
        ]
      },
      {
        "caption": "`heappush(h, 1)` adds 1 at the end, the next free spot in the tree…",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "import heapq\nheapq.heapify(h)\nheapq.heappop(h)\nheapq.heappush(h, 1)",
            "line": 4
          },
          {
            "kind": "tree",
            "id": "t",
            "nodes": [
              4,
              7,
              9,
              1
            ],
            "title": "as a tree",
            "hi": [
              3
            ]
          },
          {
            "kind": "row",
            "id": "r",
            "cells": [
              4,
              7,
              9,
              1
            ],
            "title": "h",
            "keys": [
              4,
              7,
              9,
              1
            ],
            "hi": [
              3
            ]
          }
        ]
      },
      {
        "caption": "…then it bubbles up past 7 and past 4, to the top. O(log n) again, and the smallest is always at h[0].",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "import heapq\nheapq.heapify(h)\nheapq.heappop(h)\nheapq.heappush(h, 1)",
            "line": 4
          },
          {
            "kind": "tree",
            "id": "t",
            "nodes": [
              1,
              4,
              9,
              7
            ],
            "title": "as a tree",
            "ok": [
              0
            ]
          },
          {
            "kind": "row",
            "id": "r",
            "cells": [
              1,
              4,
              9,
              7
            ],
            "title": "h",
            "keys": [
              1,
              4,
              9,
              7
            ],
            "ok": [
              0
            ],
            "pointers": {
              "h[0]": 0
            }
          }
        ]
      }
    ]
  },
  keyPoints: [
    "`deque`: O(1) at both ends. Never use `list.pop(0)` as a queue.",
    "`Counter` counts; `defaultdict(list)` groups; both skip the 'is the key there yet?' check.",
    "`heapq` is a min-heap on a plain list: `heappush`, `heappop` and `heap[0]` for a peek. Negate values for a max-heap.",
    "`bisect_left`/`bisect_right` binary-search a **sorted** list in O(log n).",
  ],
  mistakes: [
    { title: "Expecting a heap to be sorted", text: "Only `heap[0]` is guaranteed to be the smallest. The rest is in heap order, not sorted order." },
    { title: "Bisecting an unsorted list", text: "`bisect` assumes the list is sorted. On unsorted data it returns nonsense without any error." },
  ],
  template: {
    title: "queue, counter, heap, bisect",
    code: `from collections import deque, Counter, defaultdict
import heapq, bisect

q = deque([1, 2]); q.append(3); first = q.popleft()   # 1
Counter("mississippi").most_common(1)                  # [('i', 4)]
groups = defaultdict(list); groups[len("hi")].append("hi")

heap = []
for x in [5, 1, 8]: heapq.heappush(heap, x)
smallest = heapq.heappop(heap)                         # 1

pos = bisect.bisect_left([10, 20, 30], 25)             # 2
`,
  },
  quiz: [
    {
      question: "What does this print?",
      code: `from collections import deque
q = deque([1, 2, 3])
q.append(4)
q.popleft()
print(q[0], len(q))
`,
      options: ["2 3", "1 4", "2 4", "4 3"],
      answer: 0,
      explanation: "popleft removes 1 from the front, so 2 is first and 3 items remain.",
    },
    {
      question: "What does this print?",
      code: `import heapq
h = [6, 2, 8, 4]
heapq.heapify(h)
heapq.heappop(h)
print(h[0])
`,
      options: ["4", "2", "6", "8"],
      answer: 0,
      explanation: "The first pop removes 2, the smallest; the next smallest, 4, moves to the top.",
    },
    {
      question: "What does this print?",
      code: `import bisect
print(bisect.bisect_left([1, 3, 3, 7], 3))
`,
      options: ["1", "2", "3", "0"],
      answer: 0,
      explanation: "bisect_left returns the first position where 3 could go: before the existing 3s, at index 1.",
    },
  ],
};

export default content;
