import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-preorder-traversal",
  story: "Copying a folder tree: you create each folder before copying its contents.",
  task: [
    "Return the values of the tree in **preorder**: the node, then its left subtree, then its right subtree.",
  ],
  examples: [
    { input: "root = [1, 2, 3, 4, 5, None, 6]", output: "[1, 2, 4, 5, 3, 6]", why: "1, then 2 4 5, then 3 6." },
    { input: "root = [1, None, 2, 3]", output: "[1, 2, 3]", why: "1, 2, 3." },
    { input: "root = []", output: "[]", why: "Empty: []." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵", "height ≤ 500"],
  starter: `def preorder(root: TreeNode | None) -> list[int]:
    # Return the preorder traversal.
    pass
`,
  judge: {
    mode: "exact",
    fn: "preorder",
    complexity: "O(n)",
    reference: `def preorder(root: TreeNode | None) -> list[int]:
    if root is None:
        return []
    out = []
    stack = [root]
    while stack:
        node = stack.pop()
        out.append(node.val)
        if node.right is not None:  # pushed first so the left is handled first
            stack.append(node.right)
        if node.left is not None:
            stack.append(node.left)
    return out
`,
    tests: [
      { args: "build_tree([1, 2, 3, 4, 5, None, 6])", visible: true, note: "a small tree" },
      { args: "build_tree([1, None, 2, 3])", visible: true, note: "right then left" },
      { args: "build_tree([])", visible: true, note: "empty tree" },
      { args: "build_tree([7])", note: "one node" },
      { args: "build_tree([1, 2, None, 3, None, 4])", note: "a left stick" },
      { args: "build_tree([5, 3, 8, 1, 4, 7, 9])", note: "a perfect tree" },
      { args: "build_tree([-1, -2, -3])", note: "negatives" },
      { args: "build_tree([1, 1, 1, None, 1])", note: "equal values" },
      { gen: "vals = [random.randint(-1000, 1000) if random.random() > 0.15 else None for _ in range(100000)]\nvals[0] = random.randint(-1000, 1000)\nargs = (build_tree(vals),)", large: true, note: "about 85,000 nodes" },
      { gen: "vals = []\nfor _ in range(500):\n    vals += [random.randint(-1000, 1000), None]\nvals = vals[:-1]\nargs = (build_tree(vals),)", large: true, note: "a stick 500 nodes deep" },
    ],
  },
  hints: [
    "Record the node as soon as you reach it.",
    "With a stack: pop a node, record it, push its **right** child and then its **left** child, so the left one comes off first.",
    "stack = [root]\nwhile stack:\n    node = stack.pop(); out.append(node.val)\n    push node.right, then node.left (if present)",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Recursion: record the node, visit left, visit right."],
      code: `def preorder(root: TreeNode | None) -> list[int]:
    out = []

    def go(node: TreeNode | None) -> None:
        if node is None:
            return
        out.append(node.val)
        go(node.left)
        go(node.right)

    go(root)
    return out
`,
      time: "O(n)",
      space: "O(height)",
      why: "Straightforward.",
    },
    {
      name: "Optimal",
      idea: ["**Stack, right child pushed before left.** Because a stack is last-in first-out, the left subtree is fully handled before the right one."],
      code: `def preorder(root: TreeNode | None) -> list[int]:
    if root is None:
        return []
    out = []
    stack = [root]
    while stack:
        node = stack.pop()
        out.append(node.val)
        if node.right is not None:  # pushed first so the left is handled first
            stack.append(node.right)
        if node.left is not None:
            stack.append(node.left)
    return out
`,
      time: "O(n)",
      space: "O(height)",
      why: "No recursion.",
    },
  ],
  vizInput: "build_tree([1, 2, 3, 4, 5, None, 6])",
};

export default content;
