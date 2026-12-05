import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s14-lca-in-bst",
  story: "Two shelf labels in a sorted library: which section splits them apart first?",
  task: [
    "`p` and `q` are values of two nodes in the BST. Return the value of their **lowest common ancestor** (a node can be an ancestor of itself).",
  ],
  examples: [
    { input: "p = 2, q = 8", output: "6", why: "They split at the root: 6." },
    { input: "p = 2, q = 4", output: "2", why: "2 is an ancestor of 4." },
    { input: "p = 2, q = 1", output: "2", why: "2." },
  ],
  constraints: ["2 ≤ nodes ≤ 10⁵", "distinct values", "p and q are in the tree"],
  starter: `def lca_bst(root: TreeNode, p: int, q: int) -> int:
    # Return the LCA's value in a BST.
    pass
`,
  judge: {
    mode: "exact",
    fn: "lca_bst",
    complexity: "O(h)",
    reference: `def lca_bst(root: TreeNode, p: int, q: int) -> int:
    node = root
    while True:
        if p < node.val and q < node.val:
            node = node.left
        elif p > node.val and q > node.val:
            node = node.right
        else:
            return node.val
`,
    tests: [
      { args: "build_tree([6, 2, 8, 0, 4, 7, 9, None, None, 3, 5]), 2, 8", visible: true, note: "example 1" },
      { args: "build_tree([6, 2, 8, 0, 4, 7, 9, None, None, 3, 5]), 2, 4", visible: true, note: "example 2 – an ancestor" },
      { args: "build_tree([2, 1]), 2, 1", visible: true, note: "example 3" },
      { args: "build_tree([6, 2, 8, 0, 4, 7, 9, None, None, 3, 5]), 3, 5", note: "deep pair" },
      { args: "build_tree([6, 2, 8, 0, 4, 7, 9, None, None, 3, 5]), 9, 7", note: "right side, swapped" },
      { args: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]), 4, 13", note: "far apart" },
      { args: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]), 13, 14", note: "parent and child" },
      { gen: "def _bal(a, lo, hi):\n    if lo > hi:\n        return None\n    mid = (lo + hi) // 2\n    node = TreeNode(a[mid])\n    node.left = _bal(a, lo, mid - 1)\n    node.right = _bal(a, mid + 1, hi)\n    return node\nkeys = sorted(random.sample(range(1, 10**7), 100000))\nroot = _bal(keys, 0, len(keys) - 1)\np, q = random.sample(keys, 2)\nargs = (root, p, q)", large: true, note: "a balanced BST of 100,000 nodes" },
      { gen: "keys = list(range(1, 500 + 1))\nroot = build_tree([v for k in keys for v in (k, None)][:-1])\nargs = (root, 499, 500)", large: true, note: "a BST shaped like a 500-node stick" },
    ],
  },
  hints: [
    "In a BST you know which side p and q are on just by comparing values.",
    "If both are smaller than the node, the LCA is on the left; if both are bigger, on the right. Otherwise they split here (or one of them is here): this is the LCA.",
    "while True:\n    both smaller: go left\n    both bigger: go right\n    else: return node.val",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["The general binary-tree LCA recursion, which ignores the ordering."],
      code: `def lca_bst(root: TreeNode, p: int, q: int) -> int:
    def find(node):
        if node is None or node.val in (p, q):
            return node
        left, right = find(node.left), find(node.right)
        if left and right:
            return node
        return left or right

    return find(root).val
`,
      time: "O(n)",
      space: "O(h)",
      why: "Correct, but searches the whole tree.",
    },
    {
      name: "Optimal",
      idea: ["**Follow the split point.** Values tell you which way to go, so only one path is walked."],
      code: `def lca_bst(root: TreeNode, p: int, q: int) -> int:
    node = root
    while True:
        if p < node.val and q < node.val:
            node = node.left
        elif p > node.val and q > node.val:
            node = node.right
        else:
            return node.val
`,
      time: "O(h)",
      space: "O(1)",
      why: "The BST version is far simpler than the general one.",
    },
  ],
  vizInput: "build_tree([6, 2, 8, 0, 4, 7, 9, None, None, 3, 5]), 3, 5",
};

export default content;
