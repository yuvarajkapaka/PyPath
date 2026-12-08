import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s13-introduction",
  kind: "concept",
  story: { title: "a family tree", text: ["A family tree starts from one ancestor at the top. Each person can have children, and each child has exactly one parent. Follow the branches down and you reach people with no children: the leaves.", "A **binary tree** is the same idea with a rule: every node has at most two children, a left one and a right one."] },
  idea: [
    "A binary tree node holds a value and two links: `left` and `right` (either can be `None`). The top node is the **root**; nodes without children are **leaves**.",
    "**Depth** of a node = edges from the root to it; **height** of the tree = the longest root-to-leaf path. A balanced tree with n nodes has height about log₂ n; a 'stick' tree has height n − 1.",
    "**Depth-first** traversals visit a node and its two subtrees in some order: **preorder** (node, left, right), **inorder** (left, node, right), **postorder** (left, right, node). **Breadth-first** (level order) visits level by level with a queue.",
    "Most tree problems are solved by recursion: ask the same question of the left and right subtrees, then combine the two answers at the node.",
    "Here trees are written in **level order** with `None` for missing children, like `[1, 2, 3, None, 4]`. `build_tree(list)` makes one; `tree_to_list(root)` turns it back.",
  ],
  visual: {
    "kind": "scene",
    "title": "The tree [1, 2, 3, 4, 5] in level order",
    "frames": [
      {
        "caption": "Index 0 is the root: 1.",
        "panels": [
          {
            "kind": "tree",
            "id": "t",
            "nodes": [
              1,
              2,
              3,
              4,
              5
            ],
            "title": "tree",
            "hi": [
              0
            ],
            "labels": {
              "0": "root"
            }
          },
          {
            "kind": "row",
            "id": "r",
            "cells": [
              1,
              2,
              3,
              4,
              5
            ],
            "title": "level order",
            "hi": [
              0
            ]
          }
        ]
      },
      {
        "caption": "Its children: 2 (left) and 3 (right).",
        "panels": [
          {
            "kind": "tree",
            "id": "t",
            "nodes": [
              1,
              2,
              3,
              4,
              5
            ],
            "title": "tree",
            "hi": [
              1,
              2
            ]
          },
          {
            "kind": "row",
            "id": "r",
            "cells": [
              1,
              2,
              3,
              4,
              5
            ],
            "title": "level order",
            "hi": [
              1,
              2
            ]
          }
        ]
      },
      {
        "caption": "Then 2's children: 4 and 5. 3 has none, so it's a **leaf** (so are 4 and 5).",
        "panels": [
          {
            "kind": "tree",
            "id": "t",
            "nodes": [
              1,
              2,
              3,
              4,
              5
            ],
            "title": "tree",
            "hi": [
              3,
              4
            ],
            "labels": {
              "2": "leaf",
              "3": "leaf",
              "4": "leaf"
            }
          },
          {
            "kind": "row",
            "id": "r",
            "cells": [
              1,
              2,
              3,
              4,
              5
            ],
            "title": "level order",
            "hi": [
              3,
              4
            ]
          }
        ]
      },
      {
        "caption": "Inorder (left, node, right) visits 4, 2, 5, 1, 3. The small numbers show the visit order.",
        "panels": [
          {
            "kind": "tree",
            "id": "t",
            "nodes": [
              1,
              2,
              3,
              4,
              5
            ],
            "title": "tree",
            "ok": [
              0,
              1,
              2,
              3,
              4
            ],
            "labels": {
              "3": "1st",
              "1": "2nd",
              "4": "3rd",
              "0": "4th",
              "2": "5th"
            }
          },
          {
            "kind": "row",
            "id": "r",
            "cells": [
              4,
              2,
              5,
              1,
              3
            ],
            "title": "inorder",
            "ok": [
              0,
              1,
              2,
              3,
              4
            ],
            "indexes": false
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Each node: a value, `left`, `right`.",
    "Preorder: node first. Inorder: node in the middle. Postorder: node last.",
    "Level order uses a queue; depth-first uses recursion or a stack.",
    "Typical recursive shape: solve left, solve right, combine at the node.",
    "Height can be anywhere from about log₂ n to n − 1.",
  ],
  mistakes: [
    { title: "Forgetting the empty tree", text: "Almost every recursive tree function needs `if node is None:` as its first line." },
    { title: "Confusing depth and height", text: "Depth counts down from the root; height counts the longest path below a node. Check whether a problem counts nodes or edges." },
    { title: "Very deep recursion", text: "Python stops at about 1000 nested calls. A tree shaped like a long stick can hit that; an explicit stack avoids it." },
  ],
  template: {
    title: "the three depth-first orders",
    code: `def walk(node, out):
    if node is None:
        return
    # out.append(node.val)   <- here for preorder
    walk(node.left, out)
    # out.append(node.val)   <- here for inorder
    walk(node.right, out)
    # out.append(node.val)   <- here for postorder
`,
    note: "The only difference between the three is where the node itself is visited.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `class N:
    def __init__(self, v, l=None, r=None):
        self.v, self.l, self.r = v, l, r

def pre(n):
    return [] if n is None else [n.v] + pre(n.l) + pre(n.r)

root = N(1, N(2, N(4)), N(3))
print(pre(root))
`,
      options: ["[1, 2, 4, 3]", "[4, 2, 1, 3]", "[4, 2, 3, 1]", "[1, 2, 3, 4]"],
      answer: 0,
      explanation: "Preorder visits the node, then its left subtree, then its right subtree.",
    },
    {
      question: "Which traversal visits the tree level by level?",
      options: ["Level order (breadth-first) with a queue", "Inorder", "Postorder", "Preorder"],
      answer: 0,
      explanation: "Breadth-first search uses a queue to finish one level before the next.",
    },
    {
      question: "What is the height of a tree with only a root?",
      options: ["0 edges (1 node)", "1 edge", "2 edges", "It's undefined"],
      answer: 0,
      explanation: "Counting edges, a single node has height 0; some problems count nodes, which gives 1.",
    },
  ],
};

export default content;
