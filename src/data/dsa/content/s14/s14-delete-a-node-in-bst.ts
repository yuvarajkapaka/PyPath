import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s14-delete-a-node-in-bst",
  story: "A book is withdrawn from the sorted shelf; close the gap without breaking the order.",
  task: [
    "Delete the node with value `key` (if present) and return the root of a valid BST holding every other value. Any valid BST is accepted.",
  ],
  examples: [
    { input: "key = 3", output: "tree [5, 4, 6, 2, None, None, 7]", why: "3 has two children; one valid answer is shown." },
    { input: "key = 0", output: "tree [5, 3, 6, 2, 4, None, 7]", why: "Not present: unchanged." },
    { input: "root = [5], key = 5", output: "None", why: "Empty." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵", "distinct values"],
  starter: `def delete_node(root: TreeNode | None, key: int) -> TreeNode | None:
    # Delete key and return the root.
    pass
`,
  judge: {
    mode: "custom",
    fn: "delete_node",
    complexity: "O(h)",
    convert: "tree",
    checker: `def check(args, result, expected):
    root, key = args
    before = []
    stack = [root]
    while stack:
        n = stack.pop()
        if n is not None:
            before.append(n.val)
            stack += [n.left, n.right]
    want = sorted(v for v in before if v != key)
    if not isinstance(result, list):
        return "Return the root of the tree."
    after = []
    stack, node = [], build_tree(result)
    while node or stack:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        after.append(node.val)
        node = node.right
    if after != sorted(after) or len(set(after)) != len(after):
        return "The result is not a valid BST (its inorder traversal isn't increasing)."
    if after != want:
        return "The tree should keep every value except the deleted key."
    return True
`,
    reference: `def delete_node(root: TreeNode | None, key: int) -> TreeNode | None:
    parent, node = None, root
    while node is not None and node.val != key:
        parent, node = node, (node.left if key < node.val else node.right)
    if node is None:
        return root
    if node.left is not None and node.right is not None:
        # two children: copy the successor's value here, then remove the successor
        sp, s = node, node.right
        while s.left is not None:
            sp, s = s, s.left
        node.val = s.val
        parent, node = sp, s
    child = node.left if node.left is not None else node.right
    if parent is None:
        return child
    if parent.left is node:
        parent.left = child
    else:
        parent.right = child
    return root
`,
    tests: [
      { args: "build_tree([5, 3, 6, 2, 4, None, 7]), 3", visible: true, note: "example 1 – two children" },
      { args: "build_tree([5, 3, 6, 2, 4, None, 7]), 0", visible: true, note: "example 2 – missing" },
      { args: "build_tree([5]), 5", visible: true, note: "example 3 – only node" },
      { args: "build_tree([]), 1", note: "empty" },
      { args: "build_tree([5, 3, 6, 2, 4, None, 7]), 5", note: "the root" },
      { args: "build_tree([5, 3, 6, 2, 4, None, 7]), 6", note: "one child" },
      { args: "build_tree([5, 3, 6, 2, 4, None, 7]), 7", note: "a leaf" },
      { gen: "def _bal(a, lo, hi):\n    if lo > hi:\n        return None\n    mid = (lo + hi) // 2\n    node = TreeNode(a[mid])\n    node.left = _bal(a, lo, mid - 1)\n    node.right = _bal(a, mid + 1, hi)\n    return node\nkeys = sorted(random.sample(range(1, 10**7), 100000))\nroot = _bal(keys, 0, len(keys) - 1)\nargs = (root, keys[len(keys) // 2])", large: true, note: "a balanced BST of 100,000 nodes" },
      { gen: "keys = list(range(1, 500 + 1))\nroot = build_tree([v for k in keys for v in (k, None)][:-1])\nargs = (root, 250)", large: true, note: "a BST shaped like a 500-node stick" },
    ],
  },
  hints: [
    "First find the node. Deleting a leaf or a node with one child is easy: its parent adopts the child.",
    "With two children, replace the node's value by its **inorder successor** (the leftmost node of its right subtree), then delete that successor instead. The successor has no left child, so it's the easy case.",
    "find node (and parent)\nif two children: s = leftmost of node.right; node.val = s.val; now delete s\nreplace the node by its only child (or None) in the parent",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Recursive delete, reattaching the left subtree under the leftmost node of the right subtree."],
      code: `def delete_node(root: TreeNode | None, key: int) -> TreeNode | None:
    if root is None:
        return None
    if key < root.val:
        root.left = delete_node(root.left, key)
        return root
    if key > root.val:
        root.right = delete_node(root.right, key)
        return root
    if root.left is None:
        return root.right
    if root.right is None:
        return root.left
    s = root.right
    while s.left is not None:
        s = s.left
    s.left = root.left  # all of the left subtree is smaller than anything on the right
    return root.right
`,
      time: "O(h)",
      space: "O(h)",
      why: "Simple, but it can make the tree taller.",
    },
    {
      name: "Optimal",
      idea: ["**Successor swap.** Copy the successor's value into the node and unlink the successor, so the tree's height doesn't grow."],
      code: `def delete_node(root: TreeNode | None, key: int) -> TreeNode | None:
    parent, node = None, root
    while node is not None and node.val != key:
        parent, node = node, (node.left if key < node.val else node.right)
    if node is None:
        return root
    if node.left is not None and node.right is not None:
        # two children: copy the successor's value here, then remove the successor
        sp, s = node, node.right
        while s.left is not None:
            sp, s = s, s.left
        node.val = s.val
        parent, node = sp, s
    child = node.left if node.left is not None else node.right
    if parent is None:
        return child
    if parent.left is node:
        parent.left = child
    else:
        parent.right = child
    return root
`,
      time: "O(h)",
      space: "O(1)",
      why: "The textbook deletion.",
    },
  ],
  vizInput: "build_tree([5, 3, 6, 2, 4, None, 7]), 3",
};

export default content;
