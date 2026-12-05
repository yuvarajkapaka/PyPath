import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s14-largest-bst-in-binary-tree",
  story: "An overgrown hedge maze: which part of it, taken whole, is still neatly sorted?",
  task: [
    "In a binary tree (not necessarily a BST), return the number of nodes in the **largest subtree that is a BST**. A subtree means a node together with **all** its descendants.",
  ],
  examples: [
    { input: "root = [10, 5, 15, 1, 8, None, 7]", output: "3", why: "The subtree [5, 1, 8]: 3." },
    { input: "root = [5, 2, 4, 1, 3]", output: "3", why: "[2, 1, 3]: 3." },
    { input: "root = []", output: "0", why: "Empty: 0." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵", "height ≤ 500"],
  starter: `def largest_bst(root: TreeNode | None) -> int:
    # Return the size of the largest BST subtree.
    pass
`,
  judge: {
    mode: "exact",
    fn: "largest_bst",
    complexity: "O(n)",
    reference: `def largest_bst(root: TreeNode | None) -> int:
    best = 0

    def info(node: TreeNode | None) -> tuple:
        # (is BST, size, min, max) of this subtree
        nonlocal best
        if node is None:
            return True, 0, float("inf"), float("-inf")
        lb, ls, lmin, lmax = info(node.left)
        rb, rs, rmin, rmax = info(node.right)
        if lb and rb and lmax < node.val < rmin:
            size = ls + rs + 1
            best = max(best, size)
            return True, size, min(lmin, node.val), max(rmax, node.val)
        return False, 0, 0, 0

    info(root)
    return best
`,
    tests: [
      { args: "build_tree([10, 5, 15, 1, 8, None, 7])", visible: true, note: "example 1" },
      { args: "build_tree([5, 2, 4, 1, 3])", visible: true, note: "example 2" },
      { args: "build_tree([])", visible: true, note: "example 3 – empty" },
      { args: "build_tree([1])", note: "one node" },
      { args: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13])", note: "the whole tree is a BST" },
      { args: "build_tree([3, 2, 4, None, None, 1])", note: "a broken right subtree" },
      { args: "build_tree([1, 1, 1])", note: "duplicates break it" },
      { gen: "def _bal(a, lo, hi):\n    if lo > hi:\n        return None\n    mid = (lo + hi) // 2\n    node = TreeNode(a[mid])\n    node.left = _bal(a, lo, mid - 1)\n    node.right = _bal(a, mid + 1, hi)\n    return node\nkeys = sorted(random.sample(range(1, 10**7), 100000))\nroot = _bal(keys, 0, len(keys) - 1)\nargs = (root,)", large: true, note: "a balanced BST of 100,000 nodes" },
      { gen: "vals = [random.randint(0, 10) if random.random() > 0.1 else None for _ in range(10**5)]\nvals[0] = 5\nargs = (build_tree(vals),)", large: true, note: "about 90,000 random nodes" },
      { gen: "keys = list(range(1, 500 + 1))\nroot = build_tree([v for k in keys for v in (k, None)][:-1])\nargs = (root,)", large: true, note: "a BST shaped like a 500-node stick" },
    ],
  },
  hints: [
    "Checking every subtree separately costs O(n) each.",
    "Go bottom-up: each subtree reports whether it's a BST, its size, and its min and max. A node forms a BST if both children do and `left max < node < right min`.",
    "info(node) -> (is_bst, size, lo, hi)\nempty: (True, 0, +inf, -inf)\nif both BST and lmax < val < rmin: size = ls + rs + 1; update best\nelse: not a BST",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For every node, validate its subtree as a BST and count its nodes."],
      code: `def largest_bst(root: TreeNode | None) -> int:
    def valid(node, low, high):
        if node is None:
            return True
        return low < node.val < high and valid(node.left, low, node.val) and valid(node.right, node.val, high)

    def size(node):
        return 0 if node is None else 1 + size(node.left) + size(node.right)

    best = 0
    stack = [root]
    while stack:
        node = stack.pop()
        if node is None:
            continue
        if valid(node, float("-inf"), float("inf")):
            best = max(best, size(node))
        stack += [node.left, node.right]
    return best
`,
      time: "O(n²) worst case",
      space: "O(h)",
      why: "Re-validates the same nodes many times.",
    },
    {
      name: "Optimal",
      idea: ["**Postorder summaries (is BST, size, min, max).** Each node combines its children's summaries in O(1)."],
      code: `def largest_bst(root: TreeNode | None) -> int:
    best = 0

    def info(node: TreeNode | None) -> tuple:
        # (is BST, size, min, max) of this subtree
        nonlocal best
        if node is None:
            return True, 0, float("inf"), float("-inf")
        lb, ls, lmin, lmax = info(node.left)
        rb, rs, rmin, rmax = info(node.right)
        if lb and rb and lmax < node.val < rmin:
            size = ls + rs + 1
            best = max(best, size)
            return True, size, min(lmin, node.val), max(rmax, node.val)
        return False, 0, 0, 0

    info(root)
    return best
`,
      time: "O(n)",
      space: "O(h)",
      why: "A bottom-up DP on a tree.",
    },
  ],
  vizInput: "build_tree([10, 5, 15, 1, 8, None, 7])",
};

export default content;
