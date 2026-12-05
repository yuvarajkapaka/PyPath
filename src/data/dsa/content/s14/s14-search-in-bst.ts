import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s14-search-in-bst",
  story: "Finding a file in a sorted filing cabinet by always opening the right drawer.",
  task: [
    "Return the node whose value equals `val` (shown as the subtree rooted there), or `None` if it isn't in the BST.",
  ],
  examples: [
    { input: "root = [4, 2, 7, 1, 3], val = 2", output: "tree [2, 1, 3]", why: "The subtree [2, 1, 3]." },
    { input: "val = 5", output: "None", why: "Not there: []." },
    { input: "val = 4", output: "tree [4, 2, 7, 1, 3]", why: "The root: the whole tree." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵", "distinct values"],
  starter: `def search_bst(root: TreeNode | None, val: int) -> TreeNode | None:
    # Return the node holding val, or None.
    pass
`,
  judge: {
    mode: "exact",
    fn: "search_bst",
    complexity: "O(h)",
    convert: "tree",
    reference: `def search_bst(root: TreeNode | None, val: int) -> TreeNode | None:
    node = root
    while node is not None and node.val != val:
        node = node.left if val < node.val else node.right
    return node
`,
    tests: [
      { args: "build_tree([4, 2, 7, 1, 3]), 2", visible: true, note: "example 1" },
      { args: "build_tree([4, 2, 7, 1, 3]), 5", visible: true, note: "example 2 – missing" },
      { args: "build_tree([4, 2, 7, 1, 3]), 4", visible: true, note: "example 3 – the root" },
      { args: "build_tree([]), 1", note: "empty" },
      { args: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]), 13", note: "a deep leaf" },
      { args: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]), 0", note: "smaller than everything" },
      { args: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]), 99", note: "bigger than everything" },
      { gen: "def _bal(a, lo, hi):\n    if lo > hi:\n        return None\n    mid = (lo + hi) // 2\n    node = TreeNode(a[mid])\n    node.left = _bal(a, lo, mid - 1)\n    node.right = _bal(a, mid + 1, hi)\n    return node\nkeys = sorted(random.sample(range(1, 10**7), 100000))\nroot = _bal(keys, 0, len(keys) - 1)\nargs = (root, random.choice(keys))", large: true, note: "a balanced BST of 100,000 nodes" },
      { gen: "keys = list(range(1, 500 + 1))\nroot = build_tree([v for k in keys for v in (k, None)][:-1])\nargs = (root, 500)", large: true, note: "a BST shaped like a 500-node stick" },
    ],
  },
  hints: [
    "Compare with the root: smaller values can only be on the left, bigger ones only on the right.",
    "Walk down one path: go left or right until you find the value or fall off the tree.",
    "node = root\nwhile node and node.val != val:\n    node = node.left if val < node.val else node.right\nreturn node",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Search the whole tree with any traversal, ignoring the BST order."],
      code: `def search_bst(root: TreeNode | None, val: int) -> TreeNode | None:
    stack = [root]
    while stack:
        node = stack.pop()
        if node is None:
            continue
        if node.val == val:
            return node
        stack += [node.left, node.right]
    return None
`,
      time: "O(n)",
      space: "O(n)",
      why: "Works on any tree, so it wastes the BST rule.",
    },
    {
      name: "Optimal",
      idea: ["**Follow one path.** Each comparison discards a whole subtree."],
      code: `def search_bst(root: TreeNode | None, val: int) -> TreeNode | None:
    node = root
    while node is not None and node.val != val:
        node = node.left if val < node.val else node.right
    return node
`,
      time: "O(h)",
      space: "O(1)",
      why: "O(log n) when the tree is balanced.",
    },
  ],
  vizInput: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]), 7",
};

export default content;
