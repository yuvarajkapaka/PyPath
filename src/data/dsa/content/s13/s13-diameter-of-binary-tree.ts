import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-diameter-of-binary-tree",
  story: "The longest walk between any two people in a family tree, moving only along parent–child links.",
  task: [
    "Return the **diameter**: the number of **edges** on the longest path between any two nodes. The path doesn't have to pass through the root.",
  ],
  examples: [
    { input: "root = [1, 2, 3, 4, 5]", output: "3", why: "4 → 2 → 1 → 3: 3 edges." },
    { input: "root = [1, 2]", output: "1", why: "1." },
    { input: "root = [1, 2, None, 3, 4, 5, None, None, 6]", output: "4", why: "5 → 3 → 2 → 4 → 6: 4 edges, not through the root." },
  ],
  constraints: ["1 ≤ nodes ≤ 10⁵", "height ≤ 500"],
  starter: `def diameter(root: TreeNode | None) -> int:
    # Return the number of edges on the longest path.
    pass
`,
  judge: {
    mode: "exact",
    fn: "diameter",
    complexity: "O(n)",
    reference: `def diameter(root: TreeNode | None) -> int:
    best = 0

    def height(node: TreeNode | None) -> int:
        nonlocal best
        if node is None:
            return 0
        lh = height(node.left)
        rh = height(node.right)
        best = max(best, lh + rh)
        return 1 + max(lh, rh)

    height(root)
    return best
`,
    tests: [
      { args: "build_tree([1, 2, 3, 4, 5])", visible: true, note: "example 1" },
      { args: "build_tree([1, 2])", visible: true, note: "example 2" },
      { args: "build_tree([1, 2, None, 3, 4, 5, None, None, 6])", visible: true, note: "example 3 – not through the root" },
      { args: "build_tree([1])", note: "one node" },
      { args: "build_tree([1, 2, 3])", note: "three nodes" },
      { args: "build_tree([1, None, 2, None, 3])", note: "a stick" },
      { args: "build_tree([1, 2, 3, 4, 5, None, 6])", note: "through the root" },
      { gen: "vals = [random.randint(-1000, 1000) if random.random() > 0.15 else None for _ in range(100000)]\nvals[0] = random.randint(-1000, 1000)\nargs = (build_tree(vals),)", large: true, note: "about 85,000 nodes" },
      { gen: "vals = []\nfor _ in range(500):\n    vals += [random.randint(-1000, 1000), None]\nvals = vals[:-1]\nargs = (build_tree(vals),)", large: true, note: "a stick 500 nodes deep" },
    ],
  },
  hints: [
    "The longest path 'bends' at some node: it goes down into that node's left subtree and down into its right subtree.",
    "At each node, the best path bending there has `height(left) + height(right)` edges. Compute heights in one postorder pass and update a running best.",
    "def height(node):\n    if node is None: return 0\n    lh, rh = height(left), height(right)\n    best = max(best, lh + rh)\n    return 1 + max(lh, rh)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["At every node, compute both subtree heights from scratch."],
      code: `def diameter(root: TreeNode | None) -> int:
    def height(node: TreeNode | None) -> int:
        return 0 if node is None else 1 + max(height(node.left), height(node.right))

    if root is None:
        return 0
    through = height(root.left) + height(root.right)
    return max(through, diameter(root.left), diameter(root.right))
`,
      time: "O(n²) worst case",
      space: "O(height)",
      why: "Repeats height work.",
    },
    {
      name: "Optimal",
      idea: ["**Height recursion that also tracks the best bend.** The diameter falls out of the same pass that computes heights."],
      code: `def diameter(root: TreeNode | None) -> int:
    best = 0

    def height(node: TreeNode | None) -> int:
        nonlocal best
        if node is None:
            return 0
        lh = height(node.left)
        rh = height(node.right)
        best = max(best, lh + rh)
        return 1 + max(lh, rh)

    height(root)
    return best
`,
      time: "O(n)",
      space: "O(height)",
      why: "A pattern reused in Maximum Path Sum.",
    },
  ],
  vizInput: "build_tree([1, 2, 3, 4, 5])",
};

export default content;
