import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-pre-post-inorder-in-one-traversal",
  story: "One walk around the tree, noting each node the first, second and third time you pass it.",
  task: [
    "Return `[preorder, inorder, postorder]` computed in **one** traversal.",
  ],
  examples: [
    { input: "root = [1, 2, 3, 4, 5, None, 6]", output: "[[1, 2, 4, 5, 3, 6], [4, 2, 5, 1, 3, 6], [4, 5, 2, 6, 3, 1]]", why: "All three orders." },
    { input: "root = [1, 2]", output: "[[1, 2], [2, 1], [2, 1]]", why: "[[1, 2], [2, 1], [2, 1]]." },
    { input: "root = []", output: "[[], [], []]", why: "Three empty lists." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵"],
  starter: `def all_traversals(root: TreeNode | None) -> list[list[int]]:
    # Return [preorder, inorder, postorder].
    pass
`,
  judge: {
    mode: "exact",
    fn: "all_traversals",
    complexity: "O(n)",
    reference: `def all_traversals(root: TreeNode | None) -> list[list[int]]:
    pre, ino, post = [], [], []
    if root is None:
        return [pre, ino, post]
    stack = [(root, 1)]
    while stack:
        node, visit = stack.pop()
        if visit == 1:  # first time: preorder, then go left
            pre.append(node.val)
            stack.append((node, 2))
            if node.left is not None:
                stack.append((node.left, 1))
        elif visit == 2:  # back from the left: inorder, then go right
            ino.append(node.val)
            stack.append((node, 3))
            if node.right is not None:
                stack.append((node.right, 1))
        else:  # back from the right: postorder
            post.append(node.val)
    return [pre, ino, post]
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
    "Walking around a tree, you pass each node three times: on the way down, between its subtrees, and on the way back up.",
    "Push `(node, 1)`. When popped with 1: record preorder, push `(node, 2)` and the left child. With 2: inorder, push `(node, 3)` and the right child. With 3: postorder.",
    "stack = [(root, 1)]\npop (node, k):\n    k == 1: pre; push (node, 2); push (left, 1)\n    k == 2: in;  push (node, 3); push (right, 1)\n    k == 3: post",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Run three separate recursive traversals."],
      code: `def all_traversals(root: TreeNode | None) -> list[list[int]]:
    pre, ino, post = [], [], []

    def a(n):
        if n:
            pre.append(n.val); a(n.left); a(n.right)

    def b(n):
        if n:
            b(n.left); ino.append(n.val); b(n.right)

    def c(n):
        if n:
            c(n.left); c(n.right); post.append(n.val)

    a(root); b(root); c(root)
    return [pre, ino, post]
`,
      time: "O(3n)",
      space: "O(height)",
      why: "Three passes.",
    },
    {
      name: "Optimal",
      idea: ["**One stack of (node, visit number).** Each node is pushed three times, and each visit number corresponds to one order."],
      code: `def all_traversals(root: TreeNode | None) -> list[list[int]]:
    pre, ino, post = [], [], []
    if root is None:
        return [pre, ino, post]
    stack = [(root, 1)]
    while stack:
        node, visit = stack.pop()
        if visit == 1:  # first time: preorder, then go left
            pre.append(node.val)
            stack.append((node, 2))
            if node.left is not None:
                stack.append((node.left, 1))
        elif visit == 2:  # back from the left: inorder, then go right
            ino.append(node.val)
            stack.append((node, 3))
            if node.right is not None:
                stack.append((node.right, 1))
        else:  # back from the right: postorder
            post.append(node.val)
    return [pre, ino, post]
`,
      time: "O(n)",
      space: "O(height)",
      why: "One pass gives all three.",
    },
  ],
  vizInput: "build_tree([1, 2, 3, 4, 5, None, 6])",
};

export default content;
