import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-flatten-binary-tree-to-linked-list",
  story: "Packing a tree into a single line for shipping, in the order a preorder walk would visit it.",
  task: [
    "Flatten the tree **in place** into a 'linked list' that uses `right` pointers, in **preorder** order, with every `left` set to `None`. Return the root.",
  ],
  examples: [
    { input: "root = [1, 2, 5, 3, 4, None, 6]", output: "tree [1, None, 2, None, 3, None, 4, None, 5, None, 6]", why: "1 → 2 → 3 → 4 → 5 → 6 along the right pointers." },
    { input: "root = []", output: "None", why: "[]." },
    { input: "root = [0]", output: "tree [0]", why: "[0]." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵"],
  starter: `def flatten_tree(root: TreeNode | None) -> TreeNode | None:
    # Flatten in place (preorder along right pointers) and return root.
    pass
`,
  judge: {
    mode: "exact",
    fn: "flatten_tree",
    complexity: "O(n)",
    convert: "tree",
    reference: `def flatten_tree(root: TreeNode | None) -> TreeNode | None:
    cur = root
    while cur is not None:
        if cur.left is not None:
            pre = cur.left
            while pre.right is not None:  # the last node of the left subtree in preorder
                pre = pre.right
            pre.right = cur.right
            cur.right = cur.left
            cur.left = None
        cur = cur.right
    return root
`,
    tests: [
      { args: "build_tree([1, 2, 5, 3, 4, None, 6])", visible: true, note: "example 1" },
      { args: "build_tree([])", visible: true, note: "example 2 – empty" },
      { args: "build_tree([0])", visible: true, note: "example 3" },
      { args: "build_tree([1, 2])", note: "one left child" },
      { args: "build_tree([1, None, 2, 3])", note: "already partly right" },
      { args: "build_tree([1, 2, 3, 4, 5, 6, 7])", note: "a full tree" },
      { args: "build_tree([1, 2, None, 3, None, 4])", note: "a left stick" },
      { gen: "vals = [random.randint(-1000, 1000) if random.random() > 0.15 else None for _ in range(100000)]\nvals[0] = random.randint(-1000, 1000)\nargs = (build_tree(vals),)", large: true, note: "about 85,000 nodes" },
      { gen: "vals = [random.randint(-1000, 1000)]\nfor _ in range(500 - 1):\n    vals += [random.randint(-1000, 1000), None]\nargs = (build_tree(vals),)", large: true, note: "a left stick 500 nodes deep" },
    ],
  },
  hints: [
    "Collecting the preorder into a list and relinking works with O(n) extra memory.",
    "For O(1) memory: at each node with a left subtree, find that subtree's rightmost node. Hang the node's right subtree there, move the left subtree to the right, and clear `left`. Then step right.",
    "cur = root\nwhile cur:\n    if cur.left:\n        pre = rightmost node of cur.left\n        pre.right = cur.right; cur.right = cur.left; cur.left = None\n    cur = cur.right",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Collect the nodes in preorder into a list, then relink them."],
      code: `def flatten_tree(root: TreeNode | None) -> TreeNode | None:
    order = []
    stack = [root] if root else []
    while stack:
        node = stack.pop()
        order.append(node)
        if node.right:
            stack.append(node.right)
        if node.left:
            stack.append(node.left)
    for a, b in zip(order, order[1:] + [None]):
        a.left = None
        a.right = b
    return root
`,
      time: "O(n)",
      space: "O(n)",
      why: "Clear, with a list of all nodes.",
    },
    {
      name: "Better",
      idea: ["Reverse preorder (right, left, node) with a `prev` pointer: each node points right to the previously handled node."],
      code: `def flatten_tree(root: TreeNode | None) -> TreeNode | None:
    prev = None

    def go(node: TreeNode | None) -> None:
        nonlocal prev
        if node is None:
            return
        go(node.right)
        go(node.left)
        node.right = prev
        node.left = None
        prev = node

    go(root)
    return root
`,
      time: "O(n)",
      space: "O(height)",
      why: "Neat recursion, no list.",
    },
    {
      name: "Optimal",
      idea: ["**Morris-style rewiring.** The rightmost node of the left subtree is the node that comes just before `cur.right` in preorder, so linking it there keeps the order. No stack or recursion."],
      code: `def flatten_tree(root: TreeNode | None) -> TreeNode | None:
    cur = root
    while cur is not None:
        if cur.left is not None:
            pre = cur.left
            while pre.right is not None:  # the last node of the left subtree in preorder
                pre = pre.right
            pre.right = cur.right
            cur.right = cur.left
            cur.left = None
        cur = cur.right
    return root
`,
      time: "O(n)",
      space: "O(1)",
      why: "Each edge is walked a constant number of times.",
    },
  ],
  vizInput: "build_tree([1, 2, 5, 3, 4, None, 6])",
};

export default content;
