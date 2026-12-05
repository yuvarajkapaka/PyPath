import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-vertical-order-traversal",
  story: "Looking at a tree drawn on graph paper, read it column by column from left to right.",
  task: [
    "Place the root at column 0, row 0; a left child is at (row + 1, col − 1), a right child at (row + 1, col + 1).",
    "Return the values column by column from left to right. Inside a column, order by row (top first); nodes in the **same row and column** are ordered by value.",
  ],
  examples: [
    { input: "root = [3, 9, 20, None, None, 15, 7]", output: "[[9], [3, 15], [20], [7]]", why: "[[9], [3, 15], [20], [7]]." },
    { input: "root = [1, 2, 3, 4, 5, 6, 7]", output: "[[4], [2], [1, 5, 6], [3], [7]]", why: "5 and 6 share row 2, column 0: [[4], [2], [1, 5, 6], [3], [7]]." },
    { input: "root = [1, 2, 3, 4, 6, 5, 7]", output: "[[4], [2], [1, 5, 6], [3], [7]]", why: "5 and 6 still sort by value: [[4], [2], [1, 5, 6], [3], [7]]." },
  ],
  constraints: ["1 ≤ nodes ≤ 10⁵"],
  starter: `def vertical_traversal(root: TreeNode | None) -> list[list[int]]:
    # Return the values grouped by column.
    pass
`,
  judge: {
    mode: "exact",
    fn: "vertical_traversal",
    complexity: "O(n log n)",
    reference: `def vertical_traversal(root: TreeNode | None) -> list[list[int]]:
    from collections import deque

    cells = []  # (col, row, value)
    queue = deque([(root, 0, 0)])
    while queue:
        node, row, col = queue.popleft()
        if node is None:
            continue
        cells.append((col, row, node.val))
        queue.append((node.left, row + 1, col - 1))
        queue.append((node.right, row + 1, col + 1))
    cells.sort()
    out = []
    last = None
    for col, _, val in cells:
        if col != last:
            out.append([])
            last = col
        out[-1].append(val)
    return out
`,
    tests: [
      { args: "build_tree([3, 9, 20, None, None, 15, 7])", visible: true, note: "example 1" },
      { args: "build_tree([1, 2, 3, 4, 5, 6, 7])", visible: true, note: "example 2 – a shared cell" },
      { args: "build_tree([1, 2, 3, 4, 6, 5, 7])", visible: true, note: "example 3" },
      { args: "build_tree([1])", note: "one node" },
      { args: "build_tree([1, 2, None, 3, None, 4])", note: "a left stick" },
      { args: "build_tree([3, 1, 4, 0, 2, 2])", note: "duplicates in one cell" },
      { args: "build_tree([1, 2, 3, None, 4, 5])", note: "4 and 5 share column 0" },
      { gen: "vals = [random.randint(-1000, 1000) if random.random() > 0.15 else None for _ in range(100000)]\nvals[0] = random.randint(-1000, 1000)\nargs = (build_tree(vals),)", large: true, note: "about 85,000 nodes" },
      { gen: "vals = []\nfor _ in range(500):\n    vals += [random.randint(-1000, 1000), None]\nvals = vals[:-1]\nargs = (build_tree(vals),)", large: true, note: "a stick 500 nodes deep" },
    ],
  },
  hints: [
    "Record every node's (column, row, value), then the ordering is just a sort.",
    "Traverse (BFS or DFS) carrying row and column. Sort the triples by (column, row, value), then group by column.",
    "cells = [(col, row, val) for every node]\ncells.sort()\ngroup consecutive equal columns",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Collect (column, row, value) and sort.** The sort handles every tie-breaking rule at once."],
      code: `def vertical_traversal(root: TreeNode | None) -> list[list[int]]:
    from collections import deque

    cells = []  # (col, row, value)
    queue = deque([(root, 0, 0)])
    while queue:
        node, row, col = queue.popleft()
        if node is None:
            continue
        cells.append((col, row, node.val))
        queue.append((node.left, row + 1, col - 1))
        queue.append((node.right, row + 1, col + 1))
    cells.sort()
    out = []
    last = None
    for col, _, val in cells:
        if col != last:
            out.append([])
            last = col
        out[-1].append(val)
    return out
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "Let sorting do the bookkeeping.",
    },
  ],
  vizInput: "build_tree([3, 9, 20, None, None, 15, 7])",
};

export default content;
