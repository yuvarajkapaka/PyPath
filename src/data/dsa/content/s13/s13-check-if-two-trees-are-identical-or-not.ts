import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-check-if-two-trees-are-identical-or-not",
  story: "Two gardeners pruned hedges to a pattern. Are their hedges exactly the same shape with the same flowers in the same places?",
  task: [
    "Return `True` if the two trees have the same structure and the same values in every position.",
  ],
  examples: [
    { input: "p = [1, 2, 3], q = [1, 2, 3]", output: "True", why: "Identical." },
    { input: "p = [1, 2], q = [1, None, 2]", output: "False", why: "2 is on different sides." },
    { input: "p = [1, 2, 1], q = [1, 1, 2]", output: "False", why: "Different." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵"],
  starter: `def is_same_tree(p: TreeNode | None, q: TreeNode | None) -> bool:
    # Return True if p and q are identical.
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_same_tree",
    complexity: "O(n)",
    reference: `def is_same_tree(p: TreeNode | None, q: TreeNode | None) -> bool:
    if p is None or q is None:
        return p is q
    return p.val == q.val and is_same_tree(p.left, q.left) and is_same_tree(p.right, q.right)
`,
    tests: [
      { args: "build_tree([1, 2, 3]), build_tree([1, 2, 3])", visible: true, note: "example 1" },
      { args: "build_tree([1, 2]), build_tree([1, None, 2])", visible: true, note: "example 2 – different shape" },
      { args: "build_tree([1, 2, 1]), build_tree([1, 1, 2])", visible: true, note: "example 3" },
      { args: "build_tree([]), build_tree([])", note: "both empty" },
      { args: "build_tree([1]), build_tree([])", note: "one empty" },
      { args: "build_tree([1, 2, 3, 4, 5, None, 6]), build_tree([1, 2, 3, 4, 5, None, 6])", note: "a bigger match" },
      { args: "build_tree([1, 2, 3, 4, 5, None, 6]), build_tree([1, 2, 3, 4, 5, None, 7])", note: "one value differs deep down" },
      { gen: "vals = [random.randint(-9, 9) if random.random() > 0.15 else None for _ in range(10**5)]\nvals[0] = 1\nargs = (build_tree(vals), build_tree(vals))", large: true, note: "two equal trees of about 85,000 nodes" },
      { gen: "vals = [random.randint(-9, 9) if random.random() > 0.15 else None for _ in range(10**5)]\nvals[0] = 1\nother = vals[:]\nother[-1] = 99\nargs = (build_tree(vals), build_tree(other))", large: true, note: "they differ at the very last slot" },
    ],
  },
  hints: [
    "Two trees are identical if their roots match and their left subtrees are identical and their right subtrees are identical.",
    "Base case: if either is None, they're identical only if both are None.",
    "if p is None or q is None: return p is q\nreturn p.val == q.val and same(p.left, q.left) and same(p.right, q.right)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Serialise both trees (level order with Nones) and compare the lists."],
      code: `def is_same_tree(p: TreeNode | None, q: TreeNode | None) -> bool:
    return tree_to_list(p) == tree_to_list(q)
`,
      time: "O(n)",
      space: "O(n)",
      why: "Works, but always looks at every node and builds two lists.",
    },
    {
      name: "Optimal",
      idea: ["**Simultaneous recursion.** Compare roots, then both pairs of subtrees; it stops at the first difference."],
      code: `def is_same_tree(p: TreeNode | None, q: TreeNode | None) -> bool:
    if p is None or q is None:
        return p is q
    return p.val == q.val and is_same_tree(p.left, q.left) and is_same_tree(p.right, q.right)
`,
      time: "O(n)",
      space: "O(height)",
      why: "No extra lists, early exit.",
    },
  ],
  vizInput: "build_tree([1, 2, 3]), build_tree([1, 2, 3])",
};

export default content;
