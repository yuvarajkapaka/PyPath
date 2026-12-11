import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s14-minimum-and-maximum-in-bst",
  story: "A sorted family tree of prices: find the cheapest and the most expensive item without looking at everything.",
  task: [
    "Given the `root` of a non-empty binary search tree, return `[smallest, largest]` value in it.",
  ],
  examples: [
    { input: "root = [5, 3, 8, 1, 4, null, 9]", output: "[1, 9]", why: "Far left is 1, far right is 9." },
    { input: "root = [7]", output: "[7, 7]", why: "One node is both." },
    { input: "root = [10, null, 20, null, 30]", output: "[10, 30]", why: "No left child: the root is the smallest." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵"],
  starter: `def min_max_bst(root: TreeNode) -> list[int]:
    # Return [smallest, largest] in the BST.
    pass
`,
  judge: {
    mode: "exact",
    fn: "min_max_bst",
    complexity: "O(h)",
    reference: `def min_max_bst(root: TreeNode) -> list[int]:
    lo = root
    while lo.left is not None:  # smaller values live to the left
        lo = lo.left
    hi = root
    while hi.right is not None:  # larger values live to the right
        hi = hi.right
    return [lo.val, hi.val]
`,
    tests: [
      { args: "build_tree([5, 3, 8, 1, 4, None, 9])", visible: true, note: "example 1" },
      { args: "build_tree([7])", visible: true, note: "example 2 – one node" },
      { args: "build_tree([10, None, 20, None, 30])", visible: true, note: "example 3" },
      { args: "build_tree([4, 2, 6, 1, 3, 5, 7])", note: "a full tree" },
      { args: "build_tree([3, 2, None, 1])", note: "only left children" },
      { args: "build_tree([-5, -10, 0])", note: "negatives" },
      { args: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13])", note: "a bigger tree" },
      { args: "build_tree([2, 1])", note: "two nodes" },
      { gen: "vals = sorted(random.sample(range(10**9), 10**5))\ndef mk(lo, hi):\n    if lo > hi:\n        return None\n    mid = (lo + hi) // 2\n    return TreeNode(vals[mid], mk(lo, mid - 1), mk(mid + 1, hi))\nargs = (mk(0, len(vals) - 1),)", large: true, note: "100,000 nodes, balanced" },
    ],
  },
  hints: [
    "In a BST, where do the smaller values live?",
    "Keep going left from the root until there's no left child: that's the minimum. Keep going right for the maximum.",
    "lo = root\nwhile lo.left: lo = lo.left\nhi = root\nwhile hi.right: hi = hi.right\nreturn [lo.val, hi.val]",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Visit every node (any traversal) and track the smallest and largest value."],
      code: `def min_max_bst(root: TreeNode) -> list[int]:
    lo = hi = root.val
    stack = [root]
    while stack:
        node = stack.pop()
        lo = min(lo, node.val)
        hi = max(hi, node.val)
        for child in (node.left, node.right):
            if child is not None:
                stack.append(child)
    return [lo, hi]
`,
      time: "O(n)",
      space: "O(h)",
      why: "Works on any binary tree, so it ignores the BST order.",
    },
    {
      name: "Optimal",
      idea: ["**Walk the edges.** The minimum is the far-left node and the maximum is the far-right node."],
      code: `def min_max_bst(root: TreeNode) -> list[int]:
    lo = root
    while lo.left is not None:  # smaller values live to the left
        lo = lo.left
    hi = root
    while hi.right is not None:  # larger values live to the right
        hi = hi.right
    return [lo.val, hi.val]
`,
      time: "O(h)",
      space: "O(1)",
      why: "Only one path is walked each way: O(log n) when the tree is balanced.",
    },
  ],
  vizInput: "build_tree([5, 3, 8, 1, 4, None, 9])",
};

export default content;
