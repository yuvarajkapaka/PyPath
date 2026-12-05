import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-maximum-path-sum",
  story: "Hiking a trail network shaped like a tree, collecting (or paying) a toll at each junction. Which single path is worth the most?",
  task: [
    "A path is any sequence of nodes connected by edges, using each node at most once (it needn't pass through the root). Return the maximum sum of node values over all non-empty paths.",
  ],
  examples: [
    { input: "root = [1, 2, 3]", output: "6", why: "2 → 1 → 3: 6." },
    { input: "root = [-10, 9, 20, None, None, 15, 7]", output: "42", why: "15 → 20 → 7: 42." },
    { input: "root = [-3]", output: "-3", why: "-3: a path needs at least one node." },
  ],
  constraints: ["1 ≤ nodes ≤ 10⁵", "-1000 ≤ val ≤ 1000", "height ≤ 500"],
  starter: `def max_path_sum(root: TreeNode) -> int:
    # Return the best sum of any path.
    pass
`,
  judge: {
    mode: "exact",
    fn: "max_path_sum",
    complexity: "O(n)",
    reference: `def max_path_sum(root: TreeNode) -> int:
    best = root.val

    def gain(node: TreeNode | None) -> int:
        # the best downward path starting at node (0 if every option is negative)
        nonlocal best
        if node is None:
            return 0
        left = max(gain(node.left), 0)
        right = max(gain(node.right), 0)
        best = max(best, node.val + left + right)
        return node.val + max(left, right)

    gain(root)
    return best
`,
    tests: [
      { args: "build_tree([1, 2, 3])", visible: true, note: "example 1" },
      { args: "build_tree([-10, 9, 20, None, None, 15, 7])", visible: true, note: "example 2" },
      { args: "build_tree([-3])", visible: true, note: "example 3 – one node" },
      { args: "build_tree([-2, -1])", note: "all negative" },
      { args: "build_tree([2, -1])", note: "skip the negative child" },
      { args: "build_tree([5, 4, 8, 11, None, 13, 4, 7, 2, None, None, None, 1])", note: "a bigger tree" },
      { args: "build_tree([1, -2, 3])", note: "one side only" },
      { gen: "vals = [random.randint(-1000, 1000) if random.random() > 0.15 else None for _ in range(100000)]\nvals[0] = random.randint(-1000, 1000)\nargs = (build_tree(vals),)", large: true, note: "about 85,000 nodes" },
      { gen: "vals = []\nfor _ in range(500):\n    vals += [random.randint(-1000, 1000), None]\nvals = vals[:-1]\nargs = (build_tree(vals),)", large: true, note: "a stick 500 nodes deep" },
    ],
  },
  hints: [
    "Like the diameter, the best path bends at some node, using a downward path on each side, but now you add values and may skip a side.",
    "Let `gain(node)` = best sum of a path going **down** from node. At each node, the best bending path is `val + max(gain(left), 0) + max(gain(right), 0)`. Return `val + max(left, right)` upward (only one side can continue).",
    "def gain(node):\n    if node is None: return 0\n    l = max(gain(left), 0); r = max(gain(right), 0)\n    best = max(best, node.val + l + r)\n    return node.val + max(l, r)",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Postorder 'gain' recursion.** Each node reports its best one-sided downward path to its parent, and records the best two-sided path bending at itself. Negative gains are dropped (treated as 0)."],
      code: `def max_path_sum(root: TreeNode) -> int:
    best = root.val

    def gain(node: TreeNode | None) -> int:
        # the best downward path starting at node (0 if every option is negative)
        nonlocal best
        if node is None:
            return 0
        left = max(gain(node.left), 0)
        right = max(gain(node.right), 0)
        best = max(best, node.val + left + right)
        return node.val + max(left, right)

    gain(root)
    return best
`,
      time: "O(n)",
      space: "O(height)",
      why: "The diameter pattern with sums and negative values.",
    },
  ],
  vizInput: "build_tree([-10, 9, 20, None, None, 15, 7])",
};

export default content;
