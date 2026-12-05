import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-morris-preorder-traversal",
  story: "The same rope trick in the cave, but you note each chamber the first time you enter it.",
  task: [
    "Return the preorder traversal using **O(1) extra memory** (no recursion, no stack), restoring the tree afterwards.",
  ],
  examples: [
    { input: "root = [1, 2, 3, 4, 5, None, 6]", output: "[1, 2, 4, 5, 3, 6]", why: "[1, 2, 4, 5, 3, 6]." },
    { input: "root = [1, None, 2, 3]", output: "[1, 2, 3]", why: "[1, 2, 3]." },
    { input: "root = []", output: "[]", why: "Empty: []." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵"],
  starter: `def morris_preorder(root: TreeNode | None) -> list[int]:
    # Preorder traversal with O(1) extra space (Morris).
    pass
`,
  judge: {
    mode: "exact",
    fn: "morris_preorder",
    complexity: "O(n)",
    reference: `def morris_preorder(root: TreeNode | None) -> list[int]:
    out = []
    cur = root
    while cur is not None:
        if cur.left is None:
            out.append(cur.val)
            cur = cur.right
            continue
        pre = cur.left
        while pre.right is not None and pre.right is not cur:
            pre = pre.right
        if pre.right is None:  # first visit: record now (preorder), then thread and go left
            out.append(cur.val)
            pre.right = cur
            cur = cur.left
        else:
            pre.right = None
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
      { args: "build_tree([1, 1, 1, None, 1])", note: "equal values" },
      { gen: "vals = [random.randint(-1000, 1000) if random.random() > 0.15 else None for _ in range(100000)]\nvals[0] = random.randint(-1000, 1000)\nargs = (build_tree(vals),)", large: true, note: "about 85,000 nodes" },
      { gen: "vals = [random.randint(-1000, 1000)]\nfor _ in range(500 - 1):\n    vals += [random.randint(-1000, 1000), None]\nargs = (build_tree(vals),)", large: true, note: "a left stick 500 nodes deep" },
    ],
  },
  hints: [
    "It's Morris inorder with one line moved.",
    "In preorder you record a node the **first** time you reach it, i.e. when you create the thread, not when you come back along it.",
    "same loop as Morris inorder, but:\n    when creating the thread: visit cur, then go left\n    when removing it: just go right",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["The usual stack-based preorder."],
      code: `def morris_preorder(root: TreeNode | None) -> list[int]:
    out = []
    stack = [root] if root else []
    while stack:
        node = stack.pop()
        out.append(node.val)
        if node.right:
            stack.append(node.right)
        if node.left:
            stack.append(node.left)
    return out
`,
      time: "O(n)",
      space: "O(height)",
      why: "Uses a stack.",
    },
    {
      name: "Optimal",
      idea: ["**Morris threading, recording on the first visit.**"],
      code: `def morris_preorder(root: TreeNode | None) -> list[int]:
    out = []
    cur = root
    while cur is not None:
        if cur.left is None:
            out.append(cur.val)
            cur = cur.right
            continue
        pre = cur.left
        while pre.right is not None and pre.right is not cur:
            pre = pre.right
        if pre.right is None:  # first visit: record now (preorder), then thread and go left
            out.append(cur.val)
            pre.right = cur
            cur = cur.left
        else:
            pre.right = None
            cur = cur.right
    return out
`,
      time: "O(n)",
      space: "O(1)",
      why: "Same threads, different moment to record.",
    },
  ],
  vizInput: "build_tree([1, 2, 3, 4, 5, None, 6])",
};

export default content;
