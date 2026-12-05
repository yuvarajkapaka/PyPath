import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-zig-zag-or-spiral-traversal",
  story: "A snake slithering down a tree: left to right on one level, right to left on the next.",
  task: [
    "Return the level-order values, but with the direction alternating: the first level left to right, the second right to left, and so on.",
  ],
  examples: [
    { input: "root = [3, 9, 20, None, None, 15, 7]", output: "[[3], [20, 9], [15, 7]]", why: "[[3], [20, 9], [15, 7]]." },
    { input: "root = [1, 2, 3, 4, 5, 6, 7]", output: "[[1], [3, 2], [4, 5, 6, 7]]", why: "[[1], [3, 2], [4, 5, 6, 7]]." },
    { input: "root = []", output: "[]", why: "Empty: []." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵"],
  starter: `def zigzag_level_order(root: TreeNode | None) -> list[list[int]]:
    # Return levels, alternating direction.
    pass
`,
  judge: {
    mode: "exact",
    fn: "zigzag_level_order",
    complexity: "O(n)",
    reference: `def zigzag_level_order(root: TreeNode | None) -> list[list[int]]:
    from collections import deque

    if root is None:
        return []
    out = []
    queue = deque([root])
    left_to_right = True
    while queue:
        level = []
        for _ in range(len(queue)):
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        out.append(level if left_to_right else level[::-1])
        left_to_right = not left_to_right
    return out
`,
    tests: [
      { args: "build_tree([3, 9, 20, None, None, 15, 7])", visible: true, note: "example 1" },
      { args: "build_tree([1, 2, 3, 4, 5, 6, 7])", visible: true, note: "example 2" },
      { args: "build_tree([])", visible: true, note: "example 3 – empty" },
      { args: "build_tree([1])", note: "one node" },
      { args: "build_tree([1, 2, None, 3, None, 4])", note: "a left stick" },
      { args: "build_tree([1, 2, 3, 4, 5, 6, 7, None, None, 8, 9])", note: "four levels" },
      { args: "build_tree([1, 2, 3, 4, None, None, 5])", note: "gaps" },
      { gen: "vals = [random.randint(-1000, 1000) if random.random() > 0.15 else None for _ in range(100000)]\nvals[0] = random.randint(-1000, 1000)\nargs = (build_tree(vals),)", large: true, note: "about 85,000 nodes" },
      { gen: "vals = []\nfor _ in range(500):\n    vals += [random.randint(-1000, 1000), None]\nvals = vals[:-1]\nargs = (build_tree(vals),)", large: true, note: "a stick 500 nodes deep" },
    ],
  },
  hints: [
    "Start from the normal level-order BFS.",
    "Collect each level left to right as usual, and reverse every second level before adding it (or fill the level list from the other end with a deque).",
    "BFS by levels; flag = True\nout.append(level if flag else level[::-1]); flag = not flag",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Level-order BFS, reversing alternate levels.** Reversing a level costs as much as building it, so the total stays O(n)."],
      code: `def zigzag_level_order(root: TreeNode | None) -> list[list[int]]:
    from collections import deque

    if root is None:
        return []
    out = []
    queue = deque([root])
    left_to_right = True
    while queue:
        level = []
        for _ in range(len(queue)):
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        out.append(level if left_to_right else level[::-1])
        left_to_right = not left_to_right
    return out
`,
      time: "O(n)",
      space: "O(width)",
      why: "A small twist on BFS.",
    },
  ],
  vizInput: "build_tree([3, 9, 20, None, None, 15, 7])",
};

export default content;
