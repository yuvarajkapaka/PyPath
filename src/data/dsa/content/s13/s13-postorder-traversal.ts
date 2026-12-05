import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-postorder-traversal",
  story: "Deleting a folder tree: you must empty each folder's contents before you can delete the folder itself.",
  task: [
    "Return the values of the tree in **postorder**: left subtree, right subtree, then the node.",
  ],
  examples: [
    { input: "root = [1, 2, 3, 4, 5, None, 6]", output: "[4, 5, 2, 6, 3, 1]", why: "4, 5, 2, then 6, 3, and finally 1." },
    { input: "root = [1, None, 2, 3]", output: "[3, 2, 1]", why: "3, 2, 1." },
    { input: "root = []", output: "[]", why: "Empty: []." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵", "height ≤ 500"],
  starter: `def postorder(root: TreeNode | None) -> list[int]:
    # Return the postorder traversal.
    pass
`,
  judge: {
    mode: "exact",
    fn: "postorder",
    complexity: "O(n)",
    reference: `def postorder(root: TreeNode | None) -> list[int]:
    if root is None:
        return []
    out = []
    stack = [root]
    while stack:  # node, right, left ... reversed is left, right, node
        node = stack.pop()
        out.append(node.val)
        if node.left is not None:
            stack.append(node.left)
        if node.right is not None:
            stack.append(node.right)
    return out[::-1]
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
    "Postorder is left, right, node. Reversed, that's node, right, left: a preorder with the children swapped.",
    "Do a stack preorder that pushes left before right (so right is processed first), collect the values, and reverse the list at the end.",
    "stack = [root]\nwhile stack:\n    node = stack.pop(); out.append(node.val)\n    push node.left, then node.right\nreturn out[::-1]",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Recursion: visit left, visit right, record the node."],
      code: `def postorder(root: TreeNode | None) -> list[int]:
    out = []

    def go(node: TreeNode | None) -> None:
        if node is None:
            return
        go(node.left)
        go(node.right)
        out.append(node.val)

    go(root)
    return out
`,
      time: "O(n)",
      space: "O(height)",
      why: "Simple.",
    },
    {
      name: "Optimal",
      idea: ["**Reverse a 'node, right, left' traversal.** One stack and one final reverse. (A one-stack version without reversing exists too, but it needs care to know when the right subtree is done.)"],
      code: `def postorder(root: TreeNode | None) -> list[int]:
    if root is None:
        return []
    out = []
    stack = [root]
    while stack:  # node, right, left ... reversed is left, right, node
        node = stack.pop()
        out.append(node.val)
        if node.left is not None:
            stack.append(node.left)
        if node.right is not None:
            stack.append(node.right)
    return out[::-1]
`,
      time: "O(n)",
      space: "O(n)",
      why: "Iterative and short.",
    },
  ],
  vizInput: "build_tree([1, 2, 3, 4, 5, None, 6])",
};

export default content;
