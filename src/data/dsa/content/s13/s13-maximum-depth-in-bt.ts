import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-maximum-depth-in-bt",
  story: "How many generations does the family tree span, from the founder down to the youngest branch?",
  task: [
    "Return the **maximum depth**: the number of nodes on the longest path from the root down to a leaf (0 for an empty tree).",
  ],
  examples: [
    { input: "root = [3, 9, 20, None, None, 15, 7]", output: "3", why: "3 → 20 → 15: 3." },
    { input: "root = [1, None, 2]", output: "2", why: "2." },
    { input: "root = []", output: "0", why: "Empty: 0." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵", "height ≤ 500"],
  starter: `def max_depth(root: TreeNode | None) -> int:
    # Return the number of nodes on the longest root-to-leaf path.
    pass
`,
  judge: {
    mode: "exact",
    fn: "max_depth",
    complexity: "O(n)",
    reference: `def max_depth(root: TreeNode | None) -> int:
    if root is None:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))
`,
    tests: [
      { args: "build_tree([3, 9, 20, None, None, 15, 7])", visible: true, note: "example 1" },
      { args: "build_tree([1, None, 2])", visible: true, note: "example 2" },
      { args: "build_tree([])", visible: true, note: "example 3 – empty" },
      { args: "build_tree([1])", note: "one node" },
      { args: "build_tree([1, 2, 3, 4, 5, None, 6])", note: "three levels" },
      { args: "build_tree([1, 2, None, 3, None, 4])", note: "a left stick" },
      { args: "build_tree([1, 2, 3, 4, None, None, 5, 6])", note: "deepest on the left" },
      { gen: "vals = [random.randint(-1000, 1000) if random.random() > 0.15 else None for _ in range(100000)]\nvals[0] = random.randint(-1000, 1000)\nargs = (build_tree(vals),)", large: true, note: "about 85,000 nodes" },
      { gen: "vals = []\nfor _ in range(500):\n    vals += [random.randint(-1000, 1000), None]\nvals = vals[:-1]\nargs = (build_tree(vals),)", large: true, note: "a stick 500 nodes deep" },
    ],
  },
  hints: [
    "The depth of a tree is 1 + the deeper of its two subtrees.",
    "Base case: an empty tree has depth 0.",
    "if root is None: return 0\nreturn 1 + max(depth(root.left), depth(root.right))",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Level-order traversal, counting the levels."],
      code: `def max_depth(root: TreeNode | None) -> int:
    from collections import deque

    if root is None:
        return 0
    depth = 0
    queue = deque([root])
    while queue:
        depth += 1
        for _ in range(len(queue)):
            node = queue.popleft()
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
    return depth
`,
      time: "O(n)",
      space: "O(width)",
      why: "No recursion.",
    },
    {
      name: "Optimal",
      idea: ["**Recursion: 1 + max(left depth, right depth).**"],
      code: `def max_depth(root: TreeNode | None) -> int:
    if root is None:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))
`,
      time: "O(n)",
      space: "O(height)",
      why: "The simplest tree recursion, a model for many others.",
    },
  ],
  vizInput: "build_tree([3, 9, 20, None, None, 15, 7])",
};

export default content;
