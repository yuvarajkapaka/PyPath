import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s14-check-if-a-tree-is-a-bst-or-not",
  story: "A librarian checks whether a shelf really is sorted, not just book by book against its neighbours.",
  task: [
    "Return `True` if the binary tree is a valid BST: for every node, **all** values in its left subtree are strictly smaller and **all** values in its right subtree are strictly larger.",
  ],
  examples: [
    { input: "root = [2, 1, 3]", output: "True", why: "Valid." },
    { input: "root = [5, 1, 4, None, None, 3, 6]", output: "False", why: "4 is in 5's right subtree but smaller than 5." },
    { input: "root = [5, 4, 6, None, None, 3, 7]", output: "False", why: "3 is deep in 5's right subtree." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵", "-2³¹ ≤ val < 2³¹"],
  starter: `def is_valid_bst(root: TreeNode | None) -> bool:
    # Return True if the tree is a valid BST.
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_valid_bst",
    complexity: "O(n)",
    reference: `def is_valid_bst(root: TreeNode | None) -> bool:
    stack = [(root, float("-inf"), float("inf"))]
    while stack:
        node, low, high = stack.pop()
        if node is None:
            continue
        if not low < node.val < high:
            return False
        stack.append((node.left, low, node.val))
        stack.append((node.right, node.val, high))
    return True
`,
    tests: [
      { args: "build_tree([2, 1, 3])", visible: true, note: "example 1" },
      { args: "build_tree([5, 1, 4, None, None, 3, 6])", visible: true, note: "example 2" },
      { args: "build_tree([5, 4, 6, None, None, 3, 7])", visible: true, note: "example 3 – deep violation" },
      { args: "build_tree([])", note: "empty" },
      { args: "build_tree([1, 1])", note: "duplicates aren't allowed" },
      { args: "build_tree([-2147483648, None, 2147483647])", note: "32-bit extremes" },
      { args: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13])", note: "a valid bigger tree" },
      { gen: "def _bal(a, lo, hi):\n    if lo > hi:\n        return None\n    mid = (lo + hi) // 2\n    node = TreeNode(a[mid])\n    node.left = _bal(a, lo, mid - 1)\n    node.right = _bal(a, mid + 1, hi)\n    return node\nkeys = sorted(random.sample(range(1, 10**7), 100000))\nroot = _bal(keys, 0, len(keys) - 1)\nargs = (root,)", large: true, note: "a balanced BST of 100,000 nodes" },
      { gen: "def _bal(a, lo, hi):\n    if lo > hi:\n        return None\n    mid = (lo + hi) // 2\n    node = TreeNode(a[mid])\n    node.left = _bal(a, lo, mid - 1)\n    node.right = _bal(a, mid + 1, hi)\n    return node\nkeys = sorted(random.sample(range(1, 10**7), 100000))\nroot = _bal(keys, 0, len(keys) - 1)\nnode = root\nwhile node.left:\n    node = node.left\nnode.val = keys[-1] + 1\nargs = (root,)", large: true, note: "100,000 nodes, the leftmost value broken" },
      { gen: "keys = list(range(1, 500 + 1))\nroot = build_tree([v for k in keys for v in (k, None)][:-1])\nargs = (root,)", large: true, note: "a BST shaped like a 500-node stick" },
    ],
  },
  hints: [
    "Comparing each node only with its children misses violations deeper down.",
    "Pass down the range `(low, high)` each node must fall in. Going left, the node's value becomes the new upper bound; going right, the new lower bound.",
    "check(node, low, high):\n    if node is None: return True\n    if not low < node.val < high: return False\n    return check(left, low, node.val) and check(right, node.val, high)",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Inorder traversal must be strictly increasing."],
      code: `def is_valid_bst(root: TreeNode | None) -> bool:
    prev = None
    stack, node = [], root
    while node or stack:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        if prev is not None and node.val <= prev:
            return False
        prev = node.val
        node = node.right
    return True
`,
      time: "O(n)",
      space: "O(h)",
      why: "A neat use of 'inorder is sorted'.",
    },
    {
      name: "Optimal",
      idea: ["**Range checks passed down the tree.** Each node must fit the bounds set by all its ancestors, not just its parent."],
      code: `def is_valid_bst(root: TreeNode | None) -> bool:
    stack = [(root, float("-inf"), float("inf"))]
    while stack:
        node, low, high = stack.pop()
        if node is None:
            continue
        if not low < node.val < high:
            return False
        stack.append((node.left, low, node.val))
        stack.append((node.right, node.val, high))
    return True
`,
      time: "O(n)",
      space: "O(h)",
      why: "Direct and stops at the first violation.",
    },
  ],
  vizInput: "build_tree([5, 4, 6, None, None, 3, 7])",
};

export default content;
