import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-morris-inorder-traversal",
  story: "Exploring a cave system without a notebook: you leave a temporary rope back to where you came from and pull it up on the way out.",
  task: [
    "Return the inorder traversal using **O(1) extra memory**: no recursion and no stack. You may change the tree temporarily but must restore it.",
  ],
  examples: [
    { input: "root = [1, 2, 3, 4, 5, None, 6]", output: "[4, 2, 5, 1, 3, 6]", why: "[4, 2, 5, 1, 3, 6]." },
    { input: "root = [1, None, 2, 3]", output: "[1, 3, 2]", why: "[1, 3, 2]." },
    { input: "root = []", output: "[]", why: "Empty: []." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵"],
  starter: `def morris_inorder(root: TreeNode | None) -> list[int]:
    # Inorder traversal with O(1) extra space (Morris).
    pass
`,
  judge: {
    mode: "exact",
    fn: "morris_inorder",
    complexity: "O(n)",
    reference: `def morris_inorder(root: TreeNode | None) -> list[int]:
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
        if pre.right is None:  # first visit: leave a thread back to cur, go left
            pre.right = cur
            cur = cur.left
        else:  # came back along the thread: remove it, visit cur, go right
            pre.right = None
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
      { args: "build_tree([1, 1, 1, None, 1])", note: "equal values" },
      { gen: "vals = [random.randint(-1000, 1000) if random.random() > 0.15 else None for _ in range(100000)]\nvals[0] = random.randint(-1000, 1000)\nargs = (build_tree(vals),)", large: true, note: "about 85,000 nodes" },
      { gen: "vals = [random.randint(-1000, 1000)]\nfor _ in range(500 - 1):\n    vals += [random.randint(-1000, 1000), None]\nargs = (build_tree(vals),)", large: true, note: "a left stick 500 nodes deep" },
    ],
  },
  hints: [
    "A recursive or stack traversal remembers 'where to come back to'. Can the tree itself remember it?",
    "Before going left from `cur`, find its inorder predecessor (the rightmost node of the left subtree) and point its `right` at `cur` (a 'thread'). When you later arrive back at `cur` through that thread, remove it, visit `cur` and go right.",
    "while cur:\n    no left: visit, go right\n    else: pre = rightmost of cur.left (stop at cur)\n        pre.right is None: pre.right = cur; cur = cur.left\n        else: pre.right = None; visit cur; cur = cur.right",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["The usual stack-based inorder."],
      code: `def morris_inorder(root: TreeNode | None) -> list[int]:
    out, stack, cur = [], [], root
    while cur or stack:
        while cur:
            stack.append(cur)
            cur = cur.left
        cur = stack.pop()
        out.append(cur.val)
        cur = cur.right
    return out
`,
      time: "O(n)",
      space: "O(height)",
      why: "Correct, but uses a stack.",
    },
    {
      name: "Optimal",
      idea: ["**Morris threading.** Temporary right pointers from each predecessor back to its successor replace the stack; every thread is created once and removed once, so the tree ends up unchanged.", "Each edge is walked at most a few times, so it's still O(n)."],
      code: `def morris_inorder(root: TreeNode | None) -> list[int]:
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
        if pre.right is None:  # first visit: leave a thread back to cur, go left
            pre.right = cur
            cur = cur.left
        else:  # came back along the thread: remove it, visit cur, go right
            pre.right = None
            out.append(cur.val)
            cur = cur.right
    return out
`,
      time: "O(n)",
      space: "O(1)",
      why: "Constant memory traversal.",
    },
  ],
  vizInput: "build_tree([1, 2, 3, 4, 5, None, 6])",
};

export default content;
