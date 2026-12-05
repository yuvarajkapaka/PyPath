import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-check-for-balanced-binary-tree",
  story: "A mobile hanging over a crib must balance: at every joint, the two sides may differ in depth by at most one.",
  task: [
    "Return `True` if, for **every** node, the heights of its left and right subtrees differ by at most 1.",
  ],
  examples: [
    { input: "root = [3, 9, 20, None, None, 15, 7]", output: "True", why: "Every node is balanced." },
    { input: "root = [1, 2, 2, 3, 3, None, None, 4, 4]", output: "False", why: "At the root: heights 3 and 1." },
    { input: "root = []", output: "True", why: "Empty: True." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵", "height ≤ 500"],
  starter: `def is_balanced(root: TreeNode | None) -> bool:
    # Return True if the tree is height-balanced.
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_balanced",
    complexity: "O(n)",
    reference: `def is_balanced(root: TreeNode | None) -> bool:
    def height(node: TreeNode | None) -> int:
        # the height, or -1 if this subtree is unbalanced
        if node is None:
            return 0
        lh = height(node.left)
        if lh < 0:
            return -1
        rh = height(node.right)
        if rh < 0 or abs(lh - rh) > 1:
            return -1
        return 1 + max(lh, rh)

    return height(root) >= 0
`,
    tests: [
      { args: "build_tree([3, 9, 20, None, None, 15, 7])", visible: true, note: "example 1" },
      { args: "build_tree([1, 2, 2, 3, 3, None, None, 4, 4])", visible: true, note: "example 2" },
      { args: "build_tree([])", visible: true, note: "example 3 – empty" },
      { args: "build_tree([1])", note: "one node" },
      { args: "build_tree([1, 2])", note: "two nodes" },
      { args: "build_tree([1, 2, None, 3])", note: "a stick of three" },
      { args: "build_tree([1, 2, 3, 4, None, None, 5, 6, None, None, 7])", note: "root balanced, children not" },
      { gen: "args = (build_tree(list(range(2**16 - 1))),)", large: true, note: "a perfect tree of 65,535 nodes" },
      { gen: "vals = [random.randint(-1000, 1000) if random.random() > 0.15 else None for _ in range(100000)]\nvals[0] = random.randint(-1000, 1000)\nargs = (build_tree(vals),)", large: true, note: "about 85,000 random nodes" },
      { gen: "vals = []\nfor _ in range(500):\n    vals += [random.randint(-1000, 1000), None]\nvals = vals[:-1]\nargs = (build_tree(vals),)", large: true, note: "a stick 500 nodes deep" },
    ],
  },
  hints: [
    "A direct approach computes each node's subtree heights separately, recomputing the same heights many times.",
    "Compute heights bottom-up once. Let the height function return −1 to mean 'unbalanced somewhere below', and pass that up immediately.",
    "def height(node):\n    if node is None: return 0\n    lh = height(left); rh = height(right)\n    if lh < 0 or rh < 0 or abs(lh - rh) > 1: return -1\n    return 1 + max(lh, rh)\nreturn height(root) >= 0",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["At every node, compute the two subtree heights from scratch and recurse into both children."],
      code: `def is_balanced(root: TreeNode | None) -> bool:
    def height(node: TreeNode | None) -> int:
        return 0 if node is None else 1 + max(height(node.left), height(node.right))

    if root is None:
        return True
    if abs(height(root.left) - height(root.right)) > 1:
        return False
    return is_balanced(root.left) and is_balanced(root.right)
`,
      time: "O(n²) worst case (O(n log n) when balanced)",
      space: "O(height)",
      why: "Recomputes heights over and over.",
    },
    {
      name: "Optimal",
      idea: ["**One postorder pass with a −1 sentinel.** Each node's height is computed once, and an imbalance stops the work early."],
      code: `def is_balanced(root: TreeNode | None) -> bool:
    def height(node: TreeNode | None) -> int:
        # the height, or -1 if this subtree is unbalanced
        if node is None:
            return 0
        lh = height(node.left)
        if lh < 0:
            return -1
        rh = height(node.right)
        if rh < 0 or abs(lh - rh) > 1:
            return -1
        return 1 + max(lh, rh)

    return height(root) >= 0
`,
      time: "O(n)",
      space: "O(height)",
      why: "Combine 'compute' and 'check' in one recursion.",
    },
  ],
  vizInput: "build_tree([1, 2, 2, 3, 3, None, None, 4, 4])",
};

export default content;
