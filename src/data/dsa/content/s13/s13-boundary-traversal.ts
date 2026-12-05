import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-boundary-traversal",
  story: "Tracing a tree's outline with a pen, going anticlockwise from the top.",
  task: [
    "Return the boundary of the tree **anticlockwise** from the root, without repeats:",
    "the root; then the **left boundary** top-down (from root.left, always going left if possible, else right), excluding leaves; then **all leaves** left to right; then the **right boundary** bottom-up (from root.right, preferring right), excluding leaves.",
    "If the root is the only node, return just the root.",
  ],
  examples: [
    { input: "root = [1, 2, 3, 4, 5, 6, 7, None, None, 8, 9]", output: "[1, 2, 4, 8, 9, 6, 7, 3]", why: "Root 1, left side 2, leaves 4 8 9 6 7, right side 3." },
    { input: "root = [1, None, 2, 3, 4]", output: "[1, 3, 4, 2]", why: "No left boundary: 1, leaves 3 4, right side 2." },
    { input: "root = [5]", output: "[5]", why: "One node: [5]." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵"],
  starter: `def boundary_traversal(root: TreeNode | None) -> list[int]:
    # Return the anticlockwise boundary values.
    pass
`,
  judge: {
    mode: "exact",
    fn: "boundary_traversal",
    complexity: "O(n)",
    reference: `def boundary_traversal(root: TreeNode | None) -> list[int]:
    if root is None:
        return []

    def is_leaf(n: TreeNode) -> bool:
        return n.left is None and n.right is None

    out = [root.val]
    if is_leaf(root):
        return out
    node = root.left
    while node is not None:  # left boundary, top-down
        if not is_leaf(node):
            out.append(node.val)
        node = node.left if node.left is not None else node.right
    stack = [root]
    while stack:  # leaves, left to right
        node = stack.pop()
        if is_leaf(node):
            out.append(node.val)
        if node.right is not None:
            stack.append(node.right)
        if node.left is not None:
            stack.append(node.left)
    right = []
    node = root.right
    while node is not None:  # right boundary, collected top-down then reversed
        if not is_leaf(node):
            right.append(node.val)
        node = node.right if node.right is not None else node.left
    return out + right[::-1]
`,
    tests: [
      { args: "build_tree([1, 2, 3, 4, 5, 6, 7, None, None, 8, 9])", visible: true, note: "example 1" },
      { args: "build_tree([1, None, 2, 3, 4])", visible: true, note: "example 2 – no left side" },
      { args: "build_tree([5])", visible: true, note: "example 3 – one node" },
      { args: "build_tree([])", note: "empty" },
      { args: "build_tree([1, 2])", note: "a root and one leaf" },
      { args: "build_tree([1, 2, None, 3, None, 4])", note: "a left stick" },
      { args: "build_tree([1, 2, 3, None, 4, 5, None, 6, None, None, 7])", note: "zig-zagging sides" },
      { args: "build_tree([20, 8, 22, 4, 12, None, 25, None, None, 10, 14])", note: "a classic shape" },
      { gen: "vals = [random.randint(-1000, 1000) if random.random() > 0.15 else None for _ in range(100000)]\nvals[0] = random.randint(-1000, 1000)\nargs = (build_tree(vals),)", large: true, note: "about 85,000 nodes" },
      { gen: "vals = []\nfor _ in range(500):\n    vals += [random.randint(-1000, 1000), None]\nvals = vals[:-1]\nargs = (build_tree(vals),)", large: true, note: "a stick 500 nodes deep" },
    ],
  },
  hints: [
    "Split the job into three lists: left boundary, leaves, right boundary.",
    "Left boundary: walk from root.left, going left when you can, else right, skipping leaves. Leaves: any traversal that visits left before right. Right boundary: the same walk from root.right preferring right, then reverse it.",
    "out = [root] (+ stop if root is a leaf)\nout += left side (no leaves)\nout += leaves (preorder)\nout += reversed(right side (no leaves))",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Three simple walks.** Excluding leaves from the two side walks avoids counting any node twice."],
      code: `def boundary_traversal(root: TreeNode | None) -> list[int]:
    if root is None:
        return []

    def is_leaf(n: TreeNode) -> bool:
        return n.left is None and n.right is None

    out = [root.val]
    if is_leaf(root):
        return out
    node = root.left
    while node is not None:  # left boundary, top-down
        if not is_leaf(node):
            out.append(node.val)
        node = node.left if node.left is not None else node.right
    stack = [root]
    while stack:  # leaves, left to right
        node = stack.pop()
        if is_leaf(node):
            out.append(node.val)
        if node.right is not None:
            stack.append(node.right)
        if node.left is not None:
            stack.append(node.left)
    right = []
    node = root.right
    while node is not None:  # right boundary, collected top-down then reversed
        if not is_leaf(node):
            right.append(node.val)
        node = node.right if node.right is not None else node.left
    return out + right[::-1]
`,
      time: "O(n)",
      space: "O(height)",
      why: "Each part is an easy traversal.",
    },
  ],
  vizInput: "build_tree([1, 2, 3, 4, 5, 6, 7, None, None, 8, 9])",
};

export default content;
