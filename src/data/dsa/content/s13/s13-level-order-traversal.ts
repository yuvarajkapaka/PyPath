import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-level-order-traversal",
  story: "An org chart read one management level at a time: the CEO, then their reports, then theirs.",
  task: [
    "Return the tree's values **level by level**, as a list of lists: one inner list per level, left to right.",
  ],
  examples: [
    { input: "root = [1, 2, 3, 4, 5, None, 6]", output: "[[1], [2, 3], [4, 5, 6]]", why: "[[1], [2, 3], [4, 5, 6]]." },
    { input: "root = [3, 9, 20, None, None, 15, 7]", output: "[[3], [9, 20], [15, 7]]", why: "[[3], [9, 20], [15, 7]]." },
    { input: "root = []", output: "[]", why: "Empty: []." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵"],
  starter: `def level_order(root: TreeNode | None) -> list[list[int]]:
    # Return the values grouped by level.
    pass
`,
  judge: {
    mode: "exact",
    fn: "level_order",
    complexity: "O(n)",
    reference: `def level_order(root: TreeNode | None) -> list[list[int]]:
    from collections import deque

    if root is None:
        return []
    out = []
    queue = deque([root])
    while queue:
        level = []
        for _ in range(len(queue)):
            node = queue.popleft()
            level.append(node.val)
            if node.left is not None:
                queue.append(node.left)
            if node.right is not None:
                queue.append(node.right)
        out.append(level)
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
    "Visit nodes in the order they were discovered: a queue.",
    "Process the queue one level at a time: the number of nodes in it when a level starts is exactly the size of that level.",
    "queue = deque([root])\nwhile queue:\n    level = []\n    repeat len(queue) times: pop, record, push children\n    out.append(level)",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Depth-first, passing the depth along and appending each value to `out[depth]`."],
      code: `def level_order(root: TreeNode | None) -> list[list[int]]:
    out = []

    def go(node: TreeNode | None, depth: int) -> None:
        if node is None:
            return
        if depth == len(out):
            out.append([])
        out[depth].append(node.val)
        go(node.left, depth + 1)
        go(node.right, depth + 1)

    go(root, 0)
    return out
`,
      time: "O(n)",
      space: "O(height)",
      why: "Works because left is always visited before right.",
    },
    {
      name: "Optimal",
      idea: ["**Breadth-first search with a queue, one level per round.**"],
      code: `def level_order(root: TreeNode | None) -> list[list[int]]:
    from collections import deque

    if root is None:
        return []
    out = []
    queue = deque([root])
    while queue:
        level = []
        for _ in range(len(queue)):
            node = queue.popleft()
            level.append(node.val)
            if node.left is not None:
                queue.append(node.left)
            if node.right is not None:
                queue.append(node.right)
        out.append(level)
    return out
`,
      time: "O(n)",
      space: "O(width)",
      why: "The standard BFS template for trees.",
    },
  ],
  vizInput: "build_tree([1, 2, 3, 4, 5, None, 6])",
};

export default content;
