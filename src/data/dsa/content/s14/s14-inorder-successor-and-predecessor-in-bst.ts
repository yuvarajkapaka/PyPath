import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s14-inorder-successor-and-predecessor-in-bst",
  story: "In a sorted directory, who's listed just before and just after a given name?",
  task: [
    "Return `[predecessor, successor]` of `key`: the largest value **smaller** than key and the smallest value **larger** than key. Use `-1` if one doesn't exist. `key` may or may not be in the tree; values are positive.",
  ],
  examples: [
    { input: "key = 6", output: "[4, 7]", why: "4 comes before 6 and 7 after it." },
    { input: "key = 8 (the root)", output: "[7, 10]", why: "[7, 10]." },
    { input: "key = 14 (the maximum)", output: "[13, -1]", why: "[13, -1]." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵", "distinct positive values"],
  starter: `def pred_succ(root: TreeNode | None, key: int) -> list[int]:
    # Return [predecessor, successor] of key (-1 if none).
    pass
`,
  judge: {
    mode: "exact",
    fn: "pred_succ",
    complexity: "O(h)",
    reference: `def pred_succ(root: TreeNode | None, key: int) -> list[int]:
    pred = succ = -1
    node = root
    while node is not None:  # successor: the last time we turned left
        if node.val > key:
            succ = node.val
            node = node.left
        else:
            node = node.right
    node = root
    while node is not None:  # predecessor: the last time we turned right
        if node.val < key:
            pred = node.val
            node = node.right
        else:
            node = node.left
    return [pred, succ]
`,
    tests: [
      { args: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]), 6", visible: true, note: "example 1" },
      { args: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]), 8", visible: true, note: "example 2 – the root" },
      { args: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]), 14", visible: true, note: "example 3 – the maximum" },
      { args: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]), 1", note: "the minimum" },
      { args: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]), 9", note: "not in the tree" },
      { args: "build_tree([]), 5", note: "empty" },
      { args: "build_tree([5]), 5", note: "one node" },
      { gen: "def _bal(a, lo, hi):\n    if lo > hi:\n        return None\n    mid = (lo + hi) // 2\n    node = TreeNode(a[mid])\n    node.left = _bal(a, lo, mid - 1)\n    node.right = _bal(a, mid + 1, hi)\n    return node\nkeys = sorted(random.sample(range(1, 10**7), 100000))\nroot = _bal(keys, 0, len(keys) - 1)\nargs = (root, random.choice(keys))", large: true, note: "a balanced BST of 100,000 nodes" },
      { gen: "keys = list(range(1, 500 + 1))\nroot = build_tree([v for k in keys for v in (k, None)][:-1])\nargs = (root, 250)", large: true, note: "a BST shaped like a 500-node stick" },
    ],
  },
  hints: [
    "The inorder traversal lists the predecessor right before key and the successor right after. Can you find them without the full list?",
    "Successor: walk from the root; whenever you go **left** (node.val > key), that node is a candidate. The last candidate is the answer. Predecessor is the mirror image.",
    "succ: while node: if node.val > key: succ = node.val; go left  else: go right\npred: while node: if node.val < key: pred = node.val; go right  else: go left",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Inorder traversal to a sorted list, then look around key."],
      code: `def pred_succ(root: TreeNode | None, key: int) -> list[int]:
    vals, stack, node = [], [], root
    while node or stack:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        vals.append(node.val)
        node = node.right
    pred = max((v for v in vals if v < key), default=-1)
    succ = min((v for v in vals if v > key), default=-1)
    return [pred, succ]
`,
      time: "O(n)",
      space: "O(n)",
      why: "Visits everything.",
    },
    {
      name: "Optimal",
      idea: ["**Two guided walks.** Each turn left offers a successor candidate, each turn right a predecessor candidate; the deepest one is the closest."],
      code: `def pred_succ(root: TreeNode | None, key: int) -> list[int]:
    pred = succ = -1
    node = root
    while node is not None:  # successor: the last time we turned left
        if node.val > key:
            succ = node.val
            node = node.left
        else:
            node = node.right
    node = root
    while node is not None:  # predecessor: the last time we turned right
        if node.val < key:
            pred = node.val
            node = node.right
        else:
            node = node.left
    return [pred, succ]
`,
      time: "O(h)",
      space: "O(1)",
      why: "Works whether or not key is in the tree.",
    },
  ],
  vizInput: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]), 6",
};

export default content;
