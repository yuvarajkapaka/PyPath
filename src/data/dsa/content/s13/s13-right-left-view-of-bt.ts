import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-right-left-view-of-bt",
  story: "Walking past a tree on its right side, then on its left: which nodes can you see each time?",
  task: [
    "Return `[right_view, left_view]`: the **right view** is the last node of each level (top to bottom), the **left view** is the first node of each level.",
  ],
  examples: [
    { input: "root = [1, 2, 3, None, 5, None, 4]", output: "[[1, 3, 4], [1, 2, 5]]", why: "Right: [1, 3, 4]; left: [1, 2, 5]." },
    { input: "root = [1, 2, 3, 4]", output: "[[1, 3, 4], [1, 2, 4]]", why: "4 is visible from both sides." },
    { input: "root = []", output: "[[], []]", why: "Empty: [[], []]." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵"],
  starter: `def side_views(root: TreeNode | None) -> list[list[int]]:
    # Return [right view, left view].
    pass
`,
  judge: {
    mode: "exact",
    fn: "side_views",
    complexity: "O(n)",
    reference: `def side_views(root: TreeNode | None) -> list[list[int]]:
    from collections import deque

    right, left = [], []
    if root is None:
        return [right, left]
    queue = deque([root])
    while queue:
        size = len(queue)
        for i in range(size):
            node = queue.popleft()
            if i == 0:
                left.append(node.val)
            if i == size - 1:
                right.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
    return [right, left]
`,
    tests: [
      { args: "build_tree([1, 2, 3, None, 5, None, 4])", visible: true, note: "example 1" },
      { args: "build_tree([1, 2, 3, 4])", visible: true, note: "example 2" },
      { args: "build_tree([])", visible: true, note: "example 3 – empty" },
      { args: "build_tree([1])", note: "one node" },
      { args: "build_tree([1, None, 2])", note: "only right" },
      { args: "build_tree([1, 2, 3, 4, 5, 6, 7, None, None, 8, 9])", note: "four levels" },
      { args: "build_tree([1, 2, 3, None, None, 4])", note: "deepest node on the right subtree's left" },
      { gen: "vals = [random.randint(-1000, 1000) if random.random() > 0.15 else None for _ in range(100000)]\nvals[0] = random.randint(-1000, 1000)\nargs = (build_tree(vals),)", large: true, note: "about 85,000 nodes" },
      { gen: "vals = [random.randint(-1000, 1000)]\nfor _ in range(500 - 1):\n    vals += [random.randint(-1000, 1000), None]\nargs = (build_tree(vals),)", large: true, note: "a left stick 500 nodes deep" },
    ],
  },
  hints: [
    "Each view takes one node per level.",
    "In a level-order BFS, the first node of each level is the left view and the last is the right view. (A DFS that visits right first and records the first node at each new depth also works.)",
    "for each level (size = len(queue)):\n    i == 0 → left view\n    i == size - 1 → right view",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Depth-first: visit right before left and record a node when its depth is seen for the first time (and the mirror for the left view)."],
      code: `def side_views(root: TreeNode | None) -> list[list[int]]:
    right, left = [], []

    def go(node: TreeNode | None, depth: int) -> None:
        if node is None:
            return
        if depth == len(left):
            left.append(node.val)
        go(node.left, depth + 1)
        go(node.right, depth + 1)

    def go_right(node: TreeNode | None, depth: int) -> None:
        if node is None:
            return
        if depth == len(right):
            right.append(node.val)
        go_right(node.right, depth + 1)
        go_right(node.left, depth + 1)

    go(root, 0)
    go_right(root, 0)
    return [right, left]
`,
      time: "O(n)",
      space: "O(height)",
      why: "Elegant; two passes.",
    },
    {
      name: "Optimal",
      idea: ["**One BFS, first and last of each level.**"],
      code: `def side_views(root: TreeNode | None) -> list[list[int]]:
    from collections import deque

    right, left = [], []
    if root is None:
        return [right, left]
    queue = deque([root])
    while queue:
        size = len(queue)
        for i in range(size):
            node = queue.popleft()
            if i == 0:
                left.append(node.val)
            if i == size - 1:
                right.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
    return [right, left]
`,
      time: "O(n)",
      space: "O(width)",
      why: "Both views in one pass.",
    },
  ],
  vizInput: "build_tree([1, 2, 3, None, 5, None, 4])",
};

export default content;
