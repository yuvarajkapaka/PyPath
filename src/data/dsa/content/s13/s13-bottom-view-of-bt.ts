import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-bottom-view-of-bt",
  story: "Lying under a tree and looking up: in each column you see the lowest node.",
  task: [
    "Using vertical-order columns, return the **last node met in level order** in each column, from left to right. (So if two nodes share the lowest spot of a column, the one further right in its level wins.)",
  ],
  examples: [
    { input: "root = [1, 2, 3, 4, 5, 6, 7]", output: "[4, 2, 6, 3, 7]", why: "5 and 6 share column 0; 6 comes later: [4, 2, 6, 3, 7]." },
    { input: "root = [20, 8, 22, 5, 3, None, 25, None, None, 10, 14]", output: "[5, 10, 3, 14, 25]", why: "A classic shape: [5, 10, 3, 14, 25]." },
    { input: "root = []", output: "[]", why: "Empty: []." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵"],
  starter: `def bottom_view(root: TreeNode | None) -> list[int]:
    # Return the bottom view, left to right.
    pass
`,
  judge: {
    mode: "exact",
    fn: "bottom_view",
    complexity: "O(n)",
    reference: `def bottom_view(root: TreeNode | None) -> list[int]:
    from collections import deque

    last = {}
    queue = deque([(root, 0)])
    while queue:
        node, col = queue.popleft()
        if node is None:
            continue
        last[col] = node.val
        queue.append((node.left, col - 1))
        queue.append((node.right, col + 1))
    return [last[c] for c in sorted(last)]
`,
    tests: [
      { args: "build_tree([1, 2, 3, 4, 5, 6, 7])", visible: true, note: "example 1 – a tie" },
      { args: "build_tree([20, 8, 22, 5, 3, None, 25, None, None, 10, 14])", visible: true, note: "example 2" },
      { args: "build_tree([])", visible: true, note: "example 3 – empty" },
      { args: "build_tree([1])", note: "one node" },
      { args: "build_tree([1, 2, None, 3])", note: "a left stick" },
      { args: "build_tree([1, None, 2, 3])", note: "a bend" },
      { args: "build_tree([1, 2, 3, None, 4, 5])", note: "two nodes in column 0" },
      { gen: "vals = [random.randint(-1000, 1000) if random.random() > 0.15 else None for _ in range(100000)]\nvals[0] = random.randint(-1000, 1000)\nargs = (build_tree(vals),)", large: true, note: "about 85,000 nodes" },
      { gen: "vals = []\nfor _ in range(500):\n    vals += [random.randint(-1000, 1000), None]\nvals = vals[:-1]\nargs = (build_tree(vals),)", large: true, note: "a stick 500 nodes deep" },
    ],
  },
  hints: [
    "It's the top view, except that later nodes should **replace** earlier ones.",
    "BFS with columns again, but overwrite the column's value every time.",
    "queue of (node, col)\nlast[col] = node.val   (always overwrite)\nreturn [last[c] for c in sorted(last)]",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**BFS with columns, overwriting.** The last node level order reaches in a column is its lowest (rightmost on ties)."],
      code: `def bottom_view(root: TreeNode | None) -> list[int]:
    from collections import deque

    last = {}
    queue = deque([(root, 0)])
    while queue:
        node, col = queue.popleft()
        if node is None:
            continue
        last[col] = node.val
        queue.append((node.left, col - 1))
        queue.append((node.right, col + 1))
    return [last[c] for c in sorted(last)]
`,
      time: "O(n) (plus sorting the columns)",
      space: "O(n)",
      why: "One word different from the top view.",
    },
  ],
  vizInput: "build_tree([1, 2, 3, 4, 5, 6, 7])",
};

export default content;
