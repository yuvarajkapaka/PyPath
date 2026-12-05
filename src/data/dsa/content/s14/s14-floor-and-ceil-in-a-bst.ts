import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s14-floor-and-ceil-in-a-bst",
  story: "A ticket machine that only takes certain coin values: what's the biggest coin not above your price, and the smallest not below it?",
  task: [
    "Return `[floor, ceil]` for `key`: the **floor** is the largest value ≤ key and the **ceil** is the smallest value ≥ key. Use `-1` when one doesn't exist. Values are positive.",
  ],
  examples: [
    { input: "key = 5", output: "[4, 6]", why: "Floor 4, ceil 6." },
    { input: "key = 6", output: "[6, 6]", why: "6 is in the tree: [6, 6]." },
    { input: "key = 20", output: "[14, -1]", why: "Nothing ≥ 20: [14, -1]." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵", "distinct positive values"],
  starter: `def floor_ceil_bst(root: TreeNode | None, key: int) -> list[int]:
    # Return [floor, ceil] of key in the BST (-1 if missing).
    pass
`,
  judge: {
    mode: "exact",
    fn: "floor_ceil_bst",
    complexity: "O(h)",
    reference: `def floor_ceil_bst(root: TreeNode | None, key: int) -> list[int]:
    floor = ceil = -1
    node = root
    while node is not None:
        if node.val == key:
            return [key, key]
        if node.val < key:
            floor = node.val  # a candidate; something closer may be to the right
            node = node.right
        else:
            ceil = node.val
            node = node.left
    return [floor, ceil]
`,
    tests: [
      { args: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]), 5", visible: true, note: "example 1" },
      { args: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]), 6", visible: true, note: "example 2 – present" },
      { args: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]), 20", visible: true, note: "example 3 – no ceil" },
      { args: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]), 0", note: "no floor" },
      { args: "build_tree([]), 3", note: "empty" },
      { args: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]), 12", note: "between 10 and 13" },
      { args: "build_tree([5]), 5", note: "one node" },
      { gen: "def _bal(a, lo, hi):\n    if lo > hi:\n        return None\n    mid = (lo + hi) // 2\n    node = TreeNode(a[mid])\n    node.left = _bal(a, lo, mid - 1)\n    node.right = _bal(a, mid + 1, hi)\n    return node\nkeys = sorted(random.sample(range(1, 10**7), 100000))\nroot = _bal(keys, 0, len(keys) - 1)\nargs = (root, random.randint(1, 10**7))", large: true, note: "a balanced BST of 100,000 nodes" },
      { gen: "keys = list(range(1, 500 + 1))\nroot = build_tree([v for k in keys for v in (k, None)][:-1])\nargs = (root, 1000)", large: true, note: "a BST shaped like a 500-node stick" },
    ],
  },
  hints: [
    "Walk down as in a search. Every node you pass is either a floor candidate (smaller than key) or a ceil candidate (bigger).",
    "When `node.val < key`, record it as the floor so far and go right to look for something closer; when bigger, record the ceil and go left.",
    "while node:\n    equal: return [key, key]\n    smaller: floor = node.val; node = node.right\n    bigger:  ceil = node.val;  node = node.left",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Inorder traversal into a sorted list, then scan it."],
      code: `def floor_ceil_bst(root: TreeNode | None, key: int) -> list[int]:
    vals, stack, node = [], [], root
    while node or stack:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        vals.append(node.val)
        node = node.right
    floor = max((v for v in vals if v <= key), default=-1)
    ceil = min((v for v in vals if v >= key), default=-1)
    return [floor, ceil]
`,
      time: "O(n)",
      space: "O(n)",
      why: "Visits every node.",
    },
    {
      name: "Optimal",
      idea: ["**One root-to-leaf walk, recording candidates.** The last candidate recorded on each side is the closest one."],
      code: `def floor_ceil_bst(root: TreeNode | None, key: int) -> list[int]:
    floor = ceil = -1
    node = root
    while node is not None:
        if node.val == key:
            return [key, key]
        if node.val < key:
            floor = node.val  # a candidate; something closer may be to the right
            node = node.right
        else:
            ceil = node.val
            node = node.left
    return [floor, ceil]
`,
      time: "O(h)",
      space: "O(1)",
      why: "Binary search on a tree.",
    },
  ],
  vizInput: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]), 5",
};

export default content;
