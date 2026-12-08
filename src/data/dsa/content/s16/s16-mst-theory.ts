import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s16-mst-theory",
  kind: "concept",
  story: { title: "wiring villages for the least cable", text: ["A power company must connect every village. Laying cable between some pairs is cheap, others expensive. They don't need every road covered, just one way to reach everyone, as cheaply as possible.", "That cheapest connecting set of cables is a **minimum spanning tree** (MST)."] },
  idea: [
    "A **spanning tree** of a connected graph with n nodes uses exactly **n − 1 edges**, reaches every node and has no cycle. The **minimum** spanning tree has the smallest total weight.",
    "**Kruskal's algorithm**: sort edges by weight and take each edge unless it would close a cycle. A **disjoint set** (union–find) tells you in almost O(1) whether two nodes are already connected.",
    "**Prim's algorithm**: grow one tree from a start node, always adding the cheapest edge that reaches a new node, using a min-heap.",
    "Both are greedy, and both are correct for the same reason: the cheapest edge crossing any split of the nodes into two groups is always safe to take.",
    "A **disjoint set union** (DSU) keeps a parent pointer per node. `find` walks to the root (with **path compression**), and `union` links the smaller tree under the larger (**union by size**). Together they make each operation nearly constant time.",
  ],
  visual: {
    "kind": "scene",
    "title": "Kruskal on 4 edges",
    "frames": [
      {
        "caption": "Sort the edges by weight. Cheapest is A-B: A and B are in different sets, so take it.",
        "panels": [
          {
            "kind": "graph",
            "id": "g",
            "nodes": [
              {
                "id": "A",
                "x": 8,
                "y": 15,
                "tone": "hi"
              },
              {
                "id": "B",
                "x": 60,
                "y": 15,
                "tone": "hi"
              },
              {
                "id": "C",
                "x": 34,
                "y": 85
              },
              {
                "id": "D",
                "x": 92,
                "y": 85
              }
            ],
            "edges": [
              {
                "a": "A",
                "b": "B",
                "w": 1,
                "tone": "ok"
              },
              {
                "a": "B",
                "b": "C",
                "w": 2
              },
              {
                "a": "A",
                "b": "C",
                "w": 3
              },
              {
                "a": "C",
                "b": "D",
                "w": 4
              }
            ],
            "title": "graph"
          },
          {
            "kind": "row",
            "id": "e",
            "cells": [
              "A-B 1",
              "B-C 2",
              "A-C 3",
              "C-D 4"
            ],
            "title": "edges, cheapest first",
            "indexes": false,
            "ok": [
              0
            ]
          }
        ]
      },
      {
        "caption": "B-C: C is new, take it. Now {A, B, C} is one set.",
        "panels": [
          {
            "kind": "graph",
            "id": "g",
            "nodes": [
              {
                "id": "A",
                "x": 8,
                "y": 15,
                "tone": "hi"
              },
              {
                "id": "B",
                "x": 60,
                "y": 15,
                "tone": "hi"
              },
              {
                "id": "C",
                "x": 34,
                "y": 85,
                "tone": "hi"
              },
              {
                "id": "D",
                "x": 92,
                "y": 85
              }
            ],
            "edges": [
              {
                "a": "A",
                "b": "B",
                "w": 1,
                "tone": "ok"
              },
              {
                "a": "B",
                "b": "C",
                "w": 2,
                "tone": "ok"
              },
              {
                "a": "A",
                "b": "C",
                "w": 3
              },
              {
                "a": "C",
                "b": "D",
                "w": 4
              }
            ],
            "title": "graph"
          },
          {
            "kind": "row",
            "id": "e",
            "cells": [
              "A-B 1",
              "B-C 2",
              "A-C 3",
              "C-D 4"
            ],
            "title": "edges, cheapest first",
            "indexes": false,
            "ok": [
              0,
              1
            ]
          }
        ]
      },
      {
        "caption": "A-C: A and C are already connected, so it would form a cycle. Skip it.",
        "panels": [
          {
            "kind": "graph",
            "id": "g",
            "nodes": [
              {
                "id": "A",
                "x": 8,
                "y": 15,
                "tone": "hi"
              },
              {
                "id": "B",
                "x": 60,
                "y": 15,
                "tone": "hi"
              },
              {
                "id": "C",
                "x": 34,
                "y": 85,
                "tone": "hi"
              },
              {
                "id": "D",
                "x": 92,
                "y": 85
              }
            ],
            "edges": [
              {
                "a": "A",
                "b": "B",
                "w": 1,
                "tone": "ok"
              },
              {
                "a": "B",
                "b": "C",
                "w": 2,
                "tone": "ok"
              },
              {
                "a": "A",
                "b": "C",
                "w": 3,
                "tone": "bad"
              },
              {
                "a": "C",
                "b": "D",
                "w": 4
              }
            ],
            "title": "graph"
          },
          {
            "kind": "row",
            "id": "e",
            "cells": [
              "A-B 1",
              "B-C 2",
              "A-C 3",
              "C-D 4"
            ],
            "title": "edges, cheapest first",
            "indexes": false,
            "ok": [
              0,
              1
            ],
            "bad": [
              2
            ]
          }
        ]
      },
      {
        "caption": "C-D joins D. 3 edges for 4 nodes, total weight 1 + 2 + 4 = 7. That's the minimum spanning tree.",
        "panels": [
          {
            "kind": "graph",
            "id": "g",
            "nodes": [
              {
                "id": "A",
                "x": 8,
                "y": 15,
                "tone": "ok"
              },
              {
                "id": "B",
                "x": 60,
                "y": 15,
                "tone": "ok"
              },
              {
                "id": "C",
                "x": 34,
                "y": 85,
                "tone": "ok"
              },
              {
                "id": "D",
                "x": 92,
                "y": 85,
                "tone": "ok"
              }
            ],
            "edges": [
              {
                "a": "A",
                "b": "B",
                "w": 1,
                "tone": "ok"
              },
              {
                "a": "B",
                "b": "C",
                "w": 2,
                "tone": "ok"
              },
              {
                "a": "A",
                "b": "C",
                "w": 3,
                "tone": "dim"
              },
              {
                "a": "C",
                "b": "D",
                "w": 4,
                "tone": "ok"
              }
            ],
            "title": "graph"
          },
          {
            "kind": "row",
            "id": "e",
            "cells": [
              "A-B 1",
              "B-C 2",
              "A-C 3",
              "C-D 4"
            ],
            "title": "edges, cheapest first",
            "indexes": false,
            "ok": [
              0,
              1,
              3
            ],
            "dim": [
              2
            ]
          }
        ]
      }
    ]
  },
  keyPoints: [
    "A spanning tree of n nodes has n − 1 edges and no cycles.",
    "Kruskal: sort edges, add each one that joins two different components (check with DSU).",
    "Prim: grow from one node with a min-heap of crossing edges.",
    "DSU with path compression + union by size: nearly O(1) per operation.",
    "Both run in O(m log m) because of sorting / the heap.",
  ],
  mistakes: [
    { title: "Using MST for shortest paths", text: "The MST minimises the total cable, not the distance between two particular nodes. That's Dijkstra's job." },
    { title: "A DSU without optimisations", text: "Plain parent links can form long chains, making `find` O(n). Add path compression and union by size." },
    { title: "Forgetting to compare roots", text: "Two nodes are connected when their **roots** match, not their parents." },
  ],
  template: {
    title: "Kruskal with a disjoint set",
    code: `def mst_weight(n, edges):
    parent = list(range(n))
    size = [1] * n

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]   # path halving
            x = parent[x]
        return x

    total = 0
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        ru, rv = find(u), find(v)
        if ru == rv:
            continue                       # would close a cycle
        if size[ru] < size[rv]:
            ru, rv = rv, ru
        parent[rv] = ru                    # smaller tree under the larger
        size[ru] += size[rv]
        total += w
    return total
`,
    note: "`parent[x] = parent[parent[x]]` is a simple form of path compression.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `parent = [0, 0, 1, 3]

def find(x):
    while parent[x] != x:
        x = parent[x]
    return x

print(find(2), find(3), find(2) == find(1))
`,
      options: ["0 3 True", "1 3 True", "0 3 False", "2 3 True"],
      answer: 0,
      explanation: "2 → 1 → 0 is the root; 3 is its own root; 1's root is 0 as well.",
    },
    {
      question: "How many edges does a spanning tree of a connected graph with 10 nodes have?",
      options: ["9", "10", "45", "It depends on the graph"],
      answer: 0,
      explanation: "Any tree on n nodes has n − 1 edges.",
    },
    {
      question: "In Kruskal's algorithm, when is an edge skipped?",
      options: ["When its ends are already in the same set", "When it is the heaviest edge", "When one end is a leaf", "Never"],
      answer: 0,
      explanation: "Adding it would close a cycle.",
    },
  ],
};

export default content;
