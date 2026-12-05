import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-requirements-needed-to-construct-a-unique-bt",
  story: "A puzzle setter gives you two traversals of a hidden tree. Which pairs are always enough to rebuild it exactly?",
  task: [
    "Traversals are numbered 1 = preorder, 2 = inorder, 3 = postorder. Given two numbers `a` and `b`, return `True` if those two traversals (of a tree with distinct values) **always** determine a unique binary tree.",
  ],
  examples: [
    { input: "a = 1, b = 2", output: "True", why: "Yes." },
    { input: "a = 1, b = 3", output: "False", why: "No: [1, 2] and [1, None, 2] give the same pair." },
    { input: "a = 2, b = 2", output: "False", why: "One traversal isn't enough." },
  ],
  constraints: ["1 ≤ a, b ≤ 3"],
  starter: `def can_build_unique(a: int, b: int) -> bool:
    # Return True if traversals a and b always pin down one tree.
    pass
`,
  judge: {
    mode: "exact",
    fn: "can_build_unique",
    complexity: "O(1)",
    reference: `def can_build_unique(a: int, b: int) -> bool:
    return a != b and 2 in (a, b)
`,
    tests: [
      { args: "1, 2", visible: true, note: "example 1" },
      { args: "1, 3", visible: true, note: "example 2" },
      { args: "2, 2", visible: true, note: "example 3" },
      { args: "2, 1", note: "inorder + preorder" },
      { args: "3, 2", note: "postorder + inorder" },
      { args: "2, 3", note: "inorder + postorder" },
      { args: "3, 1", note: "postorder + preorder" },
      { args: "1, 1", note: "preorder twice" },
      { args: "3, 3", note: "postorder twice" },
    ],
  },
  hints: [
    "Preorder and postorder tell you which node is the root, but not which nodes go left and which go right.",
    "Inorder is what splits a subtree into its left and right parts once you know the root. So you need inorder plus one of the others.",
    "return a != b and 2 in (a, b)",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Inorder plus one root-revealing traversal.** Preorder (root first) or postorder (root last) gives the root; inorder then says what lies to its left and right. Without inorder, a node with one child can't be placed on a side."],
      code: `def can_build_unique(a: int, b: int) -> bool:
    return a != b and 2 in (a, b)
`,
      time: "O(1)",
      space: "O(1)",
      why: "A theory question that explains the next two problems.",
    },
  ],
  vizInput: "1, 3",
};

export default content;
