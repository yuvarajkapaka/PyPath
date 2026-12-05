import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-top-view-of-bt",
  story: "Looking down on a tree from a drone: in each column you only see the highest node.",
  task: [
    "Using the columns of vertical order (root at 0, left −1, right +1), return the **first node met in level order** in each column, from the leftmost column to the rightmost.",
  ],
  examples: [
    { input: "root = [1, 2, 3, 4, 5, 6, 7]", output: "[4, 2, 1, 3, 7]", why: "[4, 2, 1, 3, 7]." },
    { input: "root = [1, 2, 3, None, 4, None, None, None, 5, None, 6]", output: "[2, 1, 3, 6]", why: "4 and 5 are hidden under 1 and 3, but 6 reaches a new column: [2, 1, 3, 6]." },
    { input: "root = []", output: "[]", why: "Empty: []." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵"],
  starter: `def top_view(root: TreeNode | None) -> list[int]:
    # Return the top view, left to right.
    pass
`,
  judge: {
    mode: "exact",
    fn: "top_view",
    complexity: "O(n)",
    reference: `def top_view(root: TreeNode | None) -> list[int]:
    from collections import deque

    first = {}
    queue = deque([(root, 0)])
    while queue:
        node, col = queue.popleft()
        if node is None:
            continue
        if col not in first:
            first[col] = node.val
        queue.append((node.left, col - 1))
        queue.append((node.right, col + 1))
    return [first[c] for c in sorted(first)]
`,
    tests: [
      { args: "build_tree([1, 2, 3, 4, 5, 6, 7])", visible: true, note: "example 1" },
      { args: "build_tree([1, 2, 3, None, 4, None, None, None, 5, None, 6])", visible: true, note: "example 2" },
      { args: "build_tree([])", visible: true, note: "example 3 – empty" },
      { args: "build_tree([1])", note: "one node" },
      { args: "build_tree([1, 2, None, 3, None, 4])", note: "a left stick" },
      { args: "build_tree([10, 20, 30, 40, 60, 90, 100])", note: "a full tree" },
      { args: "build_tree([1, None, 2, 3, None, 4])", note: "zigzag" },
      { gen: "vals = [random.randint(-1000, 1000) if random.random() > 0.15 else None for _ in range(100000)]\nvals[0] = random.randint(-1000, 1000)\nargs = (build_tree(vals),)", large: true, note: "about 85,000 nodes" },
      { gen: "vals = [random.randint(-1000, 1000)]\nfor _ in range(500 - 1):\n    vals += [random.randint(-1000, 1000), None]\nargs = (build_tree(vals),)", large: true, note: "a left stick 500 nodes deep" },
    ],
  },
  hints: [
    "Depth-first can see a lower node in a column before a higher one. Which traversal meets the top node of every column first?",
    "BFS: level order meets nodes from top to bottom (left to right within a level). Record the first value seen for each column; output the columns in sorted order.",
    "queue of (node, col)\nif col not in first: first[col] = node.val\nreturn [first[c] for c in sorted(first)]",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**BFS with column numbers, keeping the first node per column.**"],
      code: `def top_view(root: TreeNode | None) -> list[int]:
    from collections import deque

    first = {}
    queue = deque([(root, 0)])
    while queue:
        node, col = queue.popleft()
        if node is None:
            continue
        if col not in first:
            first[col] = node.val
        queue.append((node.left, col - 1))
        queue.append((node.right, col + 1))
    return [first[c] for c in sorted(first)]
`,
      time: "O(n) (plus sorting the columns)",
      space: "O(n)",
      why: "Level order guarantees 'topmost first'.",
    },
  ],
  vizInput: "build_tree([1, 2, 3, 4, 5, 6, 7])",
};

export default content;
