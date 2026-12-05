import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-inorder-traversal",
  story: "Reading a family tree's names so that every person comes after everyone on their left branch and before everyone on their right.",
  task: [
    "Return the values of the tree in **inorder**: left subtree, then the node, then the right subtree.",
  ],
  examples: [
    { input: "root = [1, 2, 3, 4, 5, None, 6]", output: "[4, 2, 5, 1, 3, 6]", why: "Left of 1 gives 4, 2, 5; then 1; then 3, 6." },
    { input: "root = [1, None, 2, 3]", output: "[1, 3, 2]", why: "1 has only a right child 2, whose left child is 3." },
    { input: "root = []", output: "[]", why: "Empty: []." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵", "height ≤ 500"],
  starter: `def inorder(root: TreeNode | None) -> list[int]:
    # Return the inorder traversal.
    pass
`,
  judge: {
    mode: "exact",
    fn: "inorder",
    complexity: "O(n)",
    reference: `def inorder(root: TreeNode | None) -> list[int]:
    out = []
    stack = []
    cur = root
    while cur is not None or stack:
        while cur is not None:  # go as far left as possible
            stack.append(cur)
            cur = cur.left
        cur = stack.pop()
        out.append(cur.val)
        cur = cur.right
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
    "The recursive version is three lines: left, node, right.",
    "Iteratively: push nodes while walking left. When you can't go left, pop a node, record it, and continue from its right child.",
    "while cur or stack:\n    while cur: stack.append(cur); cur = cur.left\n    cur = stack.pop(); out.append(cur.val)\n    cur = cur.right",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Recursion: visit left, record the node, visit right."],
      code: `def inorder(root: TreeNode | None) -> list[int]:
    out = []

    def go(node: TreeNode | None) -> None:
        if node is None:
            return
        go(node.left)
        out.append(node.val)
        go(node.right)

    go(root)
    return out
`,
      time: "O(n)",
      space: "O(height) call stack",
      why: "The clearest version; fine unless the tree is extremely deep.",
    },
    {
      name: "Optimal",
      idea: ["**Explicit stack.** The stack holds the nodes whose left side you're still exploring, exactly what the recursion would keep on the call stack, so very deep trees can't overflow it."],
      code: `def inorder(root: TreeNode | None) -> list[int]:
    out = []
    stack = []
    cur = root
    while cur is not None or stack:
        while cur is not None:  # go as far left as possible
            stack.append(cur)
            cur = cur.left
        cur = stack.pop()
        out.append(cur.val)
        cur = cur.right
    return out
`,
      time: "O(n)",
      space: "O(height)",
      why: "Same work, no recursion limit.",
    },
  ],
  vizInput: "build_tree([1, 2, 3, 4, 5, None, 6])",
};

export default content;
