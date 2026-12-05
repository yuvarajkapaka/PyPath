import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s14-insert-a-given-node-in-bst",
  story: "A new book arrives at the sorted shelf; slot it in where a search for it would have ended.",
  task: [
    "Insert `val` (not already present) into the BST as a **new leaf**, at the spot where a search for `val` falls off the tree. Return the root.",
  ],
  examples: [
    { input: "root = [4, 2, 7, 1, 3], val = 5", output: "tree [4, 2, 7, 1, 3, 5]", why: "5 > 4, 5 < 7: it becomes 7's left child." },
    { input: "root = [], val = 9", output: "tree [9]", why: "[9]." },
    { input: "val = 25", output: "tree [40, 20, 60, 10, 30, 50, 70, None, None, 25]", why: "Under 30, on the left." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵", "val is not in the tree"],
  starter: `def insert_into_bst(root: TreeNode | None, val: int) -> TreeNode:
    # Insert val as a leaf; return the root.
    pass
`,
  judge: {
    mode: "exact",
    fn: "insert_into_bst",
    complexity: "O(h)",
    convert: "tree",
    reference: `def insert_into_bst(root: TreeNode | None, val: int) -> TreeNode:
    new = TreeNode(val)
    if root is None:
        return new
    node = root
    while True:
        if val < node.val:
            if node.left is None:
                node.left = new
                return root
            node = node.left
        else:
            if node.right is None:
                node.right = new
                return root
            node = node.right
`,
    tests: [
      { args: "build_tree([4, 2, 7, 1, 3]), 5", visible: true, note: "example 1" },
      { args: "build_tree([]), 9", visible: true, note: "example 2 – empty" },
      { args: "build_tree([40, 20, 60, 10, 30, 50, 70]), 25", visible: true, note: "example 3" },
      { args: "build_tree([5]), 1", note: "new left child" },
      { args: "build_tree([5]), 9", note: "new right child" },
      { args: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]), 5", note: "deep inside" },
      { args: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]), 100", note: "the new maximum" },
      { gen: "def _bal(a, lo, hi):\n    if lo > hi:\n        return None\n    mid = (lo + hi) // 2\n    node = TreeNode(a[mid])\n    node.left = _bal(a, lo, mid - 1)\n    node.right = _bal(a, mid + 1, hi)\n    return node\nkeys = sorted(random.sample(range(1, 10**7), 100000))\nroot = _bal(keys, 0, len(keys) - 1)\nargs = (root, 0)", large: true, note: "a balanced BST of 100,000 nodes" },
      { gen: "keys = list(range(1, 500 + 1))\nroot = build_tree([v for k in keys for v in (k, None)][:-1])\nargs = (root, 501)", large: true, note: "a BST shaped like a 500-node stick" },
    ],
  },
  hints: [
    "Search for `val`. Where does the search end?",
    "Walk down choosing left or right; when the child you need is missing, put the new node there.",
    "node = root\nloop:\n    side = left if val < node.val else right\n    if that child is None: attach TreeNode(val) there; return root\n    node = that child",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Recursive insert: return the subtree with val inserted."],
      code: `def insert_into_bst(root: TreeNode | None, val: int) -> TreeNode:
    if root is None:
        return TreeNode(val)
    if val < root.val:
        root.left = insert_into_bst(root.left, val)
    else:
        root.right = insert_into_bst(root.right, val)
    return root
`,
      time: "O(h)",
      space: "O(h) call stack",
      why: "Short; recursion depth equals the height.",
    },
    {
      name: "Optimal",
      idea: ["**Iterative walk to the empty slot.**"],
      code: `def insert_into_bst(root: TreeNode | None, val: int) -> TreeNode:
    new = TreeNode(val)
    if root is None:
        return new
    node = root
    while True:
        if val < node.val:
            if node.left is None:
                node.left = new
                return root
            node = node.left
        else:
            if node.right is None:
                node.right = new
                return root
            node = node.right
`,
      time: "O(h)",
      space: "O(1)",
      why: "No recursion needed: only one path is followed.",
    },
  ],
  vizInput: "build_tree([4, 2, 7, 1, 3]), 5",
};

export default content;
