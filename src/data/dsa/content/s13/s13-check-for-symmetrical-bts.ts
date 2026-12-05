import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-check-for-symmetrical-bts",
  story: "Does the tree look the same in a mirror?",
  task: [
    "Return `True` if the tree is a **mirror image of itself** around its centre.",
  ],
  examples: [
    { input: "root = [1, 2, 2, 3, 4, 4, 3]", output: "True", why: "The left half mirrors the right." },
    { input: "root = [1, 2, 2, None, 3, None, 3]", output: "False", why: "Both 3s hang to the right: not a mirror." },
    { input: "root = []", output: "True", why: "Empty: True." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵"],
  starter: `def is_symmetric(root: TreeNode | None) -> bool:
    # Return True if the tree mirrors itself.
    pass
`,
  judge: {
    mode: "exact",
    fn: "is_symmetric",
    complexity: "O(n)",
    reference: `def is_symmetric(root: TreeNode | None) -> bool:
    def mirror(a: TreeNode | None, b: TreeNode | None) -> bool:
        if a is None or b is None:
            return a is b
        return a.val == b.val and mirror(a.left, b.right) and mirror(a.right, b.left)

    return root is None or mirror(root.left, root.right)
`,
    tests: [
      { args: "build_tree([1, 2, 2, 3, 4, 4, 3])", visible: true, note: "example 1" },
      { args: "build_tree([1, 2, 2, None, 3, None, 3])", visible: true, note: "example 2" },
      { args: "build_tree([])", visible: true, note: "example 3 – empty" },
      { args: "build_tree([1])", note: "one node" },
      { args: "build_tree([1, 2, 3])", note: "different children" },
      { args: "build_tree([1, 2, 2, 2, None, 2])", note: "same values, wrong shape" },
      { args: "build_tree([5, 4, 4, None, 1, 1, None])", note: "mirrored inner nodes" },
      { gen: "half = [random.randint(0, 9) for _ in range(2**15 - 1)]\nargs = (build_tree(list(range(2**16 - 1))),)", large: true, note: "a big tree that isn't symmetric" },
      { gen: "from collections import deque\ndef sym(depth):\n    vals = [1]\n    level = [1]\n    for _ in range(depth):\n        left = [random.randint(0, 9) for _ in range(len(level))]\n        level = left + left[::-1]\n        vals += level\n    return vals\nargs = (build_tree(sym(15)),)", large: true, note: "a symmetric tree of 65,535 nodes" },
    ],
  },
  hints: [
    "A tree is symmetric if its left subtree mirrors its right subtree.",
    "Two trees mirror each other when their roots are equal, the first's left mirrors the second's right, and the first's right mirrors the second's left.",
    "def mirror(a, b):\n    if a is None or b is None: return a is b\n    return a.val == b.val and mirror(a.left, b.right) and mirror(a.right, b.left)\nreturn root is None or mirror(root.left, root.right)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Collect each level (with Nones) and check that every level reads the same backwards."],
      code: `def is_symmetric(root: TreeNode | None) -> bool:
    level = [root]
    while any(n is not None for n in level):
        vals = [n.val if n else None for n in level]
        if vals != vals[::-1]:
            return False
        level = [c for n in level if n for c in (n.left, n.right)]
    return True
`,
      time: "O(n)",
      space: "O(width)",
      why: "Works, if a little roundabout.",
    },
    {
      name: "Optimal",
      idea: ["**Mirror recursion on two subtrees at once**, pairing outer with outer and inner with inner."],
      code: `def is_symmetric(root: TreeNode | None) -> bool:
    def mirror(a: TreeNode | None, b: TreeNode | None) -> bool:
        if a is None or b is None:
            return a is b
        return a.val == b.val and mirror(a.left, b.right) and mirror(a.right, b.left)

    return root is None or mirror(root.left, root.right)
`,
      time: "O(n)",
      space: "O(height)",
      why: "Stops at the first mismatch.",
    },
  ],
  vizInput: "build_tree([1, 2, 2, 3, 4, 4, 3])",
};

export default content;
