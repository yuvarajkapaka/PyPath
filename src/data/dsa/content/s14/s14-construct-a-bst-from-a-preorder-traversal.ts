import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s14-construct-a-bst-from-a-preorder-traversal",
  story: "Rebuilding a sorted index from a list written in preorder.",
  task: [
    "Given the **preorder** traversal of a BST with distinct values, rebuild the BST and return its root.",
  ],
  examples: [
    { input: "preorder = [8, 5, 1, 7, 10, 12]", output: "tree [8, 5, 10, 1, 7, None, 12]", why: "[8, 5, 10, 1, 7, None, 12]." },
    { input: "preorder = [1, 3]", output: "tree [1, None, 3]", why: "[1, None, 3]." },
    { input: "preorder = []", output: "None", why: "[]." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵", "distinct values", "height ≤ 500"],
  starter: `def bst_from_preorder(preorder: list[int]) -> TreeNode | None:
    # Rebuild the BST from its preorder.
    pass
`,
  judge: {
    mode: "exact",
    fn: "bst_from_preorder",
    complexity: "O(n)",
    convert: "tree",
    reference: `def bst_from_preorder(preorder: list[int]) -> TreeNode | None:
    i = 0

    def build(high: float) -> TreeNode | None:  # take values below \`high\` as this subtree
        nonlocal i
        if i == len(preorder) or preorder[i] > high:
            return None
        node = TreeNode(preorder[i])
        i += 1
        node.left = build(node.val)
        node.right = build(high)
        return node

    return build(float("inf"))
`,
    tests: [
      { args: "[8, 5, 1, 7, 10, 12]", visible: true, note: "example 1" },
      { args: "[1, 3]", visible: true, note: "example 2" },
      { args: "[]", visible: true, note: "example 3 – empty" },
      { args: "[5]", note: "one value" },
      { args: "[4, 3, 2, 1]", note: "decreasing: a left stick" },
      { args: "[10, 5, 1, 7, 40, 50]", note: "both sides" },
      { args: "[2, 1, 3]", note: "three values" },
      { gen: "def _bal(a, lo, hi):\n    if lo > hi:\n        return None\n    mid = (lo + hi) // 2\n    node = TreeNode(a[mid])\n    node.left = _bal(a, lo, mid - 1)\n    node.right = _bal(a, mid + 1, hi)\n    return node\nkeys = sorted(random.sample(range(1, 10**7), 10**5))\nroot = _bal(keys, 0, len(keys) - 1)\npre, stack = [], [root]\nwhile stack:\n    n = stack.pop()\n    if n:\n        pre.append(n.val)\n        stack += [n.right, n.left]\nargs = (pre,)", large: true, note: "100,000 values" },
      { gen: "args = (list(range(1, 501)),)", large: true, note: "500 increasing values: a right stick" },
    ],
  },
  hints: [
    "The first value is the root; the following values smaller than it form the left subtree, the rest the right subtree.",
    "Instead of searching for where the left part ends, pass down an upper bound: build the left subtree from values below the node, then the right subtree from values below the parent's bound. Each value is used once.",
    "i = 0\nbuild(high):\n    if i == n or preorder[i] > high: return None\n    node = TreeNode(preorder[i]); i += 1\n    node.left = build(node.val)\n    node.right = build(high)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Insert the values one by one into an empty BST."],
      code: `def bst_from_preorder(preorder: list[int]) -> TreeNode | None:
    root = None
    for v in preorder:
        if root is None:
            root = TreeNode(v)
            continue
        node = root
        while True:
            side = "left" if v < node.val else "right"
            child = getattr(node, side)
            if child is None:
                setattr(node, side, TreeNode(v))
                break
            node = child
    return root
`,
      time: "O(n · h)",
      space: "O(1) besides the tree",
      why: "Each insert walks from the root.",
    },
    {
      name: "Better",
      idea: ["Sort to get the inorder, then rebuild from preorder + inorder (previous step's method)."],
      code: `def bst_from_preorder(preorder: list[int]) -> TreeNode | None:
    where = {v: i for i, v in enumerate(sorted(preorder))}
    nxt = 0

    def build(lo: int, hi: int) -> TreeNode | None:
        nonlocal nxt
        if lo >= hi:
            return None
        node = TreeNode(preorder[nxt])
        nxt += 1
        mid = where[node.val]
        node.left = build(lo, mid)
        node.right = build(mid + 1, hi)
        return node

    return build(0, len(preorder))
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "Reuses the general construction.",
    },
    {
      name: "Optimal",
      idea: ["**Upper-bound recursion.** Every value is placed exactly once, in preorder, with the bound deciding when a subtree ends."],
      code: `def bst_from_preorder(preorder: list[int]) -> TreeNode | None:
    i = 0

    def build(high: float) -> TreeNode | None:  # take values below \`high\` as this subtree
        nonlocal i
        if i == len(preorder) or preorder[i] > high:
            return None
        node = TreeNode(preorder[i])
        i += 1
        node.left = build(node.val)
        node.right = build(high)
        return node

    return build(float("inf"))
`,
      time: "O(n)",
      space: "O(h)",
      why: "Linear and short.",
    },
  ],
  vizInput: "[8, 5, 1, 7, 10, 12]",
};

export default content;
