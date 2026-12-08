import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s15-heaps-theory-video",
  kind: "concept",
  story: { title: "a hospital waiting room", text: ["In an emergency room, patients aren't seen in arrival order: the most urgent goes next. New patients keep arriving, and each time the nurse must quickly know who is most urgent now.", "A **heap** (priority queue) answers 'what's the smallest (or largest) right now?' in O(1), and adds or removes an item in O(log n)."] },
  idea: [
    "A **min-heap** is a complete binary tree where every parent is ≤ its children, so the minimum is at the root. (A max-heap flips this.)",
    "It's stored in a plain list with no pointers: the children of index i are at `2i + 1` and `2i + 2`, and the parent of i is at `(i − 1) // 2`.",
    "**Push:** append at the end, then **sift up** (swap with the parent while smaller). **Pop:** move the last item to the root, then **sift down** (swap with the smaller child while bigger). Both O(log n).",
    "**Building** a heap from n items bottom-up (sift down from the last parent to the root) takes only O(n).",
    "Python's `heapq` module is a min-heap on a list: `heappush`, `heappop`, `heapify`, and `nlargest`/`nsmallest`. For a max-heap, store negated values.",
  ],
  visual: {
    "kind": "scene",
    "title": "Pushing 1 into the min-heap [2, 5, 3, 8]",
    "frames": [
      {
        "caption": "Append 1 at the end (index 4). Its parent is index (4 − 1) // 2 = 1, value 5.",
        "panels": [
          {
            "kind": "tree",
            "id": "t",
            "nodes": [
              2,
              5,
              3,
              8,
              1
            ],
            "title": "heap",
            "hi": [
              4
            ],
            "bad": [
              1
            ]
          },
          {
            "kind": "row",
            "id": "r",
            "cells": [
              2,
              5,
              3,
              8,
              1
            ],
            "title": "the list",
            "hi": [
              4
            ],
            "bad": [
              1
            ]
          }
        ]
      },
      {
        "caption": "1 < 5: swap. Now at index 1; its parent is index 0 (value 2).",
        "panels": [
          {
            "kind": "tree",
            "id": "t",
            "nodes": [
              2,
              1,
              3,
              8,
              5
            ],
            "title": "heap",
            "hi": [
              1
            ],
            "bad": [
              0
            ]
          },
          {
            "kind": "row",
            "id": "r",
            "cells": [
              2,
              1,
              3,
              8,
              5
            ],
            "title": "the list",
            "hi": [
              1
            ],
            "bad": [
              0
            ]
          }
        ]
      },
      {
        "caption": "1 < 2: swap. 1 is the new root: the minimum.",
        "panels": [
          {
            "kind": "tree",
            "id": "t",
            "nodes": [
              1,
              2,
              3,
              8,
              5
            ],
            "title": "heap",
            "ok": [
              0
            ]
          },
          {
            "kind": "row",
            "id": "r",
            "cells": [
              1,
              2,
              3,
              8,
              5
            ],
            "title": "the list",
            "ok": [
              0
            ]
          }
        ]
      },
      {
        "caption": "Every parent ≤ its children again. Only 2 swaps for 5 items: a push climbs at most the tree's height, O(log n).",
        "panels": [
          {
            "kind": "tree",
            "id": "t",
            "nodes": [
              1,
              2,
              3,
              8,
              5
            ],
            "title": "heap",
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
            "text": "Parent of i: (i − 1) // 2. Children of i: 2i + 1 and 2i + 2."
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Min-heap: parent ≤ children; the minimum sits at index 0.",
    "Children of i: 2i + 1, 2i + 2; parent: (i − 1) // 2.",
    "Push = append + sift up; pop = move last to root + sift down: O(log n).",
    "Building a heap bottom-up is O(n).",
    "`heapq` is a min-heap; negate values for a max-heap.",
  ],
  mistakes: [
    { title: "Expecting a heap to be sorted", text: "Only the root is guaranteed to be the minimum. `[1, 5, 2, 8, 6]` is a valid heap but not sorted." },
    { title: "Sifting down to the wrong child", text: "When sifting down in a min-heap, swap with the **smaller** child, or the heap rule breaks." },
    { title: "Sorting instead of using a heap", text: "Re-sorting after every insert is O(n log n) per operation; a heap does it in O(log n)." },
  ],
  template: {
    title: "heapq in practice",
    code: `import heapq

heap = []
for x in [5, 1, 8, 3]:
    heapq.heappush(heap, x)
print(heap[0])              # 1, the minimum
print(heapq.heappop(heap))  # 1
print(heapq.heappop(heap))  # 3

max_heap = [-x for x in [5, 1, 8]]
heapq.heapify(max_heap)     # O(n)
print(-max_heap[0])         # 8
`,
    note: "Push tuples like (priority, item) to order by priority.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `import heapq
h = []
for x in [7, 2, 9, 4]:
    heapq.heappush(h, x)
heapq.heappop(h)
print(h[0])
`,
      options: ["4", "2", "7", "9"],
      answer: 0,
      explanation: "The minimum 2 is popped, so the next smallest, 4, is at the root.",
    },
    {
      question: "In a heap stored in a list, where are the children of index 3?",
      options: ["Indexes 7 and 8", "Indexes 6 and 7", "Indexes 4 and 5", "Index 1"],
      answer: 0,
      explanation: "2 · 3 + 1 = 7 and 2 · 3 + 2 = 8.",
    },
    {
      question: "How long does building a heap from n items bottom-up take?",
      options: ["O(n)", "O(n log n)", "O(log n)", "O(n²)"],
      answer: 0,
      explanation: "Most nodes are near the bottom and sift down only a little; the total work adds up to O(n).",
    },
  ],
};

export default content;
