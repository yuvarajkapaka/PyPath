import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-maximum-width-of-bt",
  story: "A tree drawn on a grid: how wide is its widest level, counting the empty spots between the outermost nodes?",
  task: [
    "The **width** of a level is the number of positions between its leftmost and rightmost nodes, inclusive, counting the gaps where nodes are missing (as if the level were a full tree). Return the maximum width over all levels.",
  ],
  examples: [
    { input: "root = [1, 3, 2, 5, 3, None, 9]", output: "4", why: "The last level spans 5, 3, (gap), 9: 4." },
    { input: "root = [1, 3, 2, 5, None, None, 9, 6, None, 7]", output: "7", why: "Bottom level: 6 … 7 spans 7 positions." },
    { input: "root = [1, 3, 2, 5]", output: "2", why: "2." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵", "height ≤ 500"],
  starter: `def width_of_binary_tree(root: TreeNode | None) -> int:
    # Return the maximum level width (gaps included).
    pass
`,
  judge: {
    mode: "exact",
    fn: "width_of_binary_tree",
    complexity: "O(n)",
    reference: `def width_of_binary_tree(root: TreeNode | None) -> int:
    from collections import deque

    if root is None:
        return 0
    best = 0
    queue = deque([(root, 0)])
    while queue:
        first = queue[0][1]
        last = queue[-1][1]
        best = max(best, last - first + 1)
        for _ in range(len(queue)):
            node, pos = queue.popleft()
            pos -= first  # renumber from 0 so positions stay small
            if node.left:
                queue.append((node.left, 2 * pos))
            if node.right:
                queue.append((node.right, 2 * pos + 1))
    return best
`,
    tests: [
      { args: "build_tree([1, 3, 2, 5, 3, None, 9])", visible: true, note: "example 1" },
      { args: "build_tree([1, 3, 2, 5, None, None, 9, 6, None, 7])", visible: true, note: "example 2" },
      { args: "build_tree([1, 3, 2, 5])", visible: true, note: "example 3" },
      { args: "build_tree([])", note: "empty" },
      { args: "build_tree([1])", note: "one node" },
      { args: "build_tree([1, 2, None, 3])", note: "a left stick" },
      { args: "build_tree([1, 2, 3, 4, 5, 6, 7])", note: "a full tree" },
      { gen: "vals = [random.randint(-1000, 1000) if random.random() > 0.15 else None for _ in range(100000)]\nvals[0] = random.randint(-1000, 1000)\nargs = (build_tree(vals),)", large: true, note: "about 85,000 nodes" },
      { gen: "vals = [0, 1, 2]\nfor _ in range(450):\n    vals += [3, None, None, 4]\nargs = (build_tree(vals),)", large: true, note: "two arms spreading apart for 450 levels" },
    ],
  },
  hints: [
    "Number the positions like a heap: a node at position i has children at 2i and 2i + 1. The width of a level is last − first + 1.",
    "Do a BFS carrying positions. In a deep tree the numbers double every level, so subtract the level's first position before computing children (Python copes with big numbers, but other languages overflow).",
    "queue of (node, pos)\nper level: width = last_pos - first_pos + 1\nchildren: 2 * (pos - first), 2 * (pos - first) + 1",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**BFS with heap-style positions, renumbered per level.**"],
      code: `def width_of_binary_tree(root: TreeNode | None) -> int:
    from collections import deque

    if root is None:
        return 0
    best = 0
    queue = deque([(root, 0)])
    while queue:
        first = queue[0][1]
        last = queue[-1][1]
        best = max(best, last - first + 1)
        for _ in range(len(queue)):
            node, pos = queue.popleft()
            pos -= first  # renumber from 0 so positions stay small
            if node.left:
                queue.append((node.left, 2 * pos))
            if node.right:
                queue.append((node.right, 2 * pos + 1))
    return best
`,
      time: "O(n)",
      space: "O(width)",
      why: "Positions measure the gaps without storing them.",
    },
  ],
  vizInput: "build_tree([1, 3, 2, 5, 3, None, 9])",
};

export default content;
