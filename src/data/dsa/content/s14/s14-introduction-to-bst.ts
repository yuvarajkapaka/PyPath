import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s14-introduction-to-bst",
  kind: "concept",
  story: { title: "a library shelf", text: ["Looking for a book on a shelf sorted by title, you open it in the middle: if your title comes earlier, you only need to look left; later, only right. Each glance throws away half of what's left.", "A **binary search tree** (BST) stores data so that every node is that 'middle' for the nodes below it."] },
  idea: [
    "**BST rule:** for every node, all values in its left subtree are **smaller** and all values in its right subtree are **larger**. (Here values are distinct.)",
    "Searching, inserting and finding the min/max follow one path from the root: O(h), where h is the height. A balanced BST has h ≈ log₂ n; inserting sorted data makes a 'stick' with h = n.",
    "An **inorder** traversal of a BST visits the values in **sorted order**. Many BST problems are 'do this on the sorted sequence' in disguise.",
    "The smallest value is the leftmost node; the largest is the rightmost. A node's **successor** is the smallest value bigger than it.",
  ],
  visual: {
    "kind": "scene",
    "title": "Searching for 6 in a BST",
    "frames": [
      {
        "caption": "In a BST, everything left of a node is smaller and everything right is bigger. Start at the root, 8. 6 < 8, so go left.",
        "panels": [
          {
            "kind": "tree",
            "id": "t",
            "nodes": [
              8,
              3,
              10,
              1,
              6
            ],
            "title": "BST",
            "hi": [
              0
            ]
          }
        ]
      },
      {
        "caption": "At 3. 6 > 3, so go right. The whole subtree under 10 was skipped.",
        "panels": [
          {
            "kind": "tree",
            "id": "t",
            "nodes": [
              8,
              3,
              10,
              1,
              6
            ],
            "title": "BST",
            "hi": [
              1
            ],
            "dim": [
              2
            ]
          }
        ]
      },
      {
        "caption": "Found 6 after looking at 3 nodes. 10 and 1 were never checked: O(height), not O(n).",
        "panels": [
          {
            "kind": "tree",
            "id": "t",
            "nodes": [
              8,
              3,
              10,
              1,
              6
            ],
            "title": "BST",
            "ok": [
              4
            ],
            "dim": [
              2,
              3
            ],
            "labels": {
              "0": "1",
              "1": "2",
              "4": "3"
            }
          }
        ]
      },
      {
        "caption": "Inorder traversal of a BST visits the values in sorted order.",
        "panels": [
          {
            "kind": "tree",
            "id": "t",
            "nodes": [
              8,
              3,
              10,
              1,
              6
            ],
            "title": "BST",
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
              1,
              3,
              6,
              8,
              10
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
    "Left subtree < node < right subtree, at every node.",
    "Search, insert, min, max: one root-to-leaf path, O(h).",
    "Inorder traversal gives sorted order.",
    "Balanced: h ≈ log n. Sorted insertions: h = n.",
    "Checking only a node's direct children is not enough to prove the BST rule.",
  ],
  mistakes: [
    { title: "Checking only parent and children", text: "[5, 1, 6, None, None, 3, 7] passes a local check at every node, but 3 sits in 5's right subtree. Pass down the allowed (low, high) range instead." },
    { title: "Forgetting the tree can be a stick", text: "'O(log n)' needs a balanced tree. In the worst case BST operations are O(n)." },
    { title: "Recursion where a loop will do", text: "Search and insert only follow one path, so a simple while loop is enough." },
  ],
  template: {
    title: "search in a BST",
    code: `def search(root, target):
    node = root
    while node is not None and node.val != target:
        node = node.left if target < node.val else node.right
    return node   # None if absent
`,
    note: "Every BST walk has this shape: compare, then go left or right.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `vals = [8, 3, 10, 1, 6, 14]
# inserted in this order into an empty BST
print(sorted(vals))
`,
      options: ["[1, 3, 6, 8, 10, 14]", "[8, 3, 10, 1, 6, 14]", "[14, 10, 8, 6, 3, 1]", "[1, 3, 8, 6, 10, 14]"],
      answer: 0,
      explanation: "Whatever the insertion order, the inorder traversal of the BST is the sorted list.",
    },
    {
      question: "In a BST, where is the smallest value?",
      options: ["At the leftmost node", "At the root", "At the leftmost leaf of the right subtree", "At any leaf"],
      answer: 0,
      explanation: "Keep going left until there is no left child.",
    },
    {
      question: "How tall is a BST built by inserting 1, 2, 3, …, n in that order?",
      options: ["n − 1 edges: a stick", "about log₂ n", "n / 2", "It depends on the values"],
      answer: 0,
      explanation: "Each new value is bigger than all before it, so it always goes right.",
    },
  ],
};

export default content;
