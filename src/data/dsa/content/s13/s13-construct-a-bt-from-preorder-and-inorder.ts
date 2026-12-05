import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-construct-a-bt-from-preorder-and-inorder",
  story: "Rebuilding a lost family tree from two lists a historian wrote down: one in preorder, one in inorder.",
  task: [
    "Given the **preorder** and **inorder** traversals of a tree with distinct values, rebuild the tree and return its root.",
  ],
  examples: [
    { input: "preorder = [3, 9, 20, 15, 7], inorder = [9, 3, 15, 20, 7]", output: "tree [3, 9, 20, None, None, 15, 7]", why: "3 is the root; 9 is left of it in inorder, the rest is right." },
    { input: "preorder = [-1], inorder = [-1]", output: "tree [-1]", why: "[-1]." },
    { input: "preorder = [1, 2, 4, 5, 3], inorder = [4, 2, 5, 1, 3]", output: "tree [1, 2, 3, 4, 5]", why: "[1, 2, 3, 4, 5]." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵", "distinct values", "height ≤ 500"],
  starter: `def build_tree_pre_in(preorder: list[int], inorder: list[int]) -> TreeNode | None:
    # Rebuild the tree from preorder and inorder.
    pass
`,
  judge: {
    mode: "exact",
    fn: "build_tree_pre_in",
    complexity: "O(n)",
    convert: "tree",
    reference: `def build_tree_pre_in(preorder: list[int], inorder: list[int]) -> TreeNode | None:
    where = {v: i for i, v in enumerate(inorder)}
    nxt = 0  # the next preorder value to place

    def build(lo: int, hi: int) -> TreeNode | None:  # inorder[lo:hi] forms this subtree
        nonlocal nxt
        if lo >= hi:
            return None
        node = TreeNode(preorder[nxt])
        nxt += 1
        mid = where[node.val]
        node.left = build(lo, mid)
        node.right = build(mid + 1, hi)
        return node

    return build(0, len(inorder))
`,
    tests: [
      { args: "[3, 9, 20, 15, 7], [9, 3, 15, 20, 7]", visible: true, note: "example 1" },
      { args: "[-1], [-1]", visible: true, note: "example 2" },
      { args: "[1, 2, 4, 5, 3], [4, 2, 5, 1, 3]", visible: true, note: "example 3" },
      { args: "[], []", note: "empty" },
      { gen: "def _orders(root):\n    pre, ino, post = [], [], []\n    stack = [(root, 1)] if root else []\n    while stack:\n        node, k = stack.pop()\n        if k == 1:\n            pre.append(node.val)\n            stack.append((node, 2))\n            if node.left:\n                stack.append((node.left, 1))\n        elif k == 2:\n            ino.append(node.val)\n            stack.append((node, 3))\n            if node.right:\n                stack.append((node.right, 1))\n        else:\n            post.append(node.val)\n    return pre, ino, post\nroot = build_tree([1, 2, None, 3, None, 4])\npre, ino, post = _orders(root)\nargs = (pre, ino)", note: "a left stick" },
      { gen: "def _orders(root):\n    pre, ino, post = [], [], []\n    stack = [(root, 1)] if root else []\n    while stack:\n        node, k = stack.pop()\n        if k == 1:\n            pre.append(node.val)\n            stack.append((node, 2))\n            if node.left:\n                stack.append((node.left, 1))\n        elif k == 2:\n            ino.append(node.val)\n            stack.append((node, 3))\n            if node.right:\n                stack.append((node.right, 1))\n        else:\n            post.append(node.val)\n    return pre, ino, post\nroot = build_tree([1, None, 2, None, 3])\npre, ino, post = _orders(root)\nargs = (pre, ino)", note: "a right stick" },
      { gen: "def _orders(root):\n    pre, ino, post = [], [], []\n    stack = [(root, 1)] if root else []\n    while stack:\n        node, k = stack.pop()\n        if k == 1:\n            pre.append(node.val)\n            stack.append((node, 2))\n            if node.left:\n                stack.append((node.left, 1))\n        elif k == 2:\n            ino.append(node.val)\n            stack.append((node, 3))\n            if node.right:\n                stack.append((node.right, 1))\n        else:\n            post.append(node.val)\n    return pre, ino, post\nroot = build_tree([10, 5, 15, 3, 7, 12, 20, 1, None, 6])\npre, ino, post = _orders(root)\nargs = (pre, ino)", note: "a bigger tree" },
      { gen: "def _orders(root):\n    pre, ino, post = [], [], []\n    stack = [(root, 1)] if root else []\n    while stack:\n        node, k = stack.pop()\n        if k == 1:\n            pre.append(node.val)\n            stack.append((node, 2))\n            if node.left:\n                stack.append((node.left, 1))\n        elif k == 2:\n            ino.append(node.val)\n            stack.append((node, 3))\n            if node.right:\n                stack.append((node.right, 1))\n        else:\n            post.append(node.val)\n    return pre, ino, post\nvals = random.sample(range(-10**6, 10**6), 100000)\nfor i in range(1, 100000):\n    if random.random() < 0.15:\n        vals[i] = None\nroot = build_tree(vals)\npre, ino, post = _orders(root)\nargs = (pre, ino)", large: true, note: "about 85,000 nodes" },
      { gen: "def _orders(root):\n    pre, ino, post = [], [], []\n    stack = [(root, 1)] if root else []\n    while stack:\n        node, k = stack.pop()\n        if k == 1:\n            pre.append(node.val)\n            stack.append((node, 2))\n            if node.left:\n                stack.append((node.left, 1))\n        elif k == 2:\n            ino.append(node.val)\n            stack.append((node, 3))\n            if node.right:\n                stack.append((node.right, 1))\n        else:\n            post.append(node.val)\n    return pre, ino, post\nroot = build_tree([v for i in range(500) for v in (i, None)][:-1])\npre, ino, post = _orders(root)\nargs = (pre, ino)", large: true, note: "a stick 500 nodes deep" },
    ],
  },
  hints: [
    "The first preorder value is the root. Where is it in the inorder list, and what does that tell you?",
    "Everything before the root in inorder is the left subtree, everything after is the right. Recurse on those ranges, taking roots from preorder in order. A dict from value to inorder index avoids searching.",
    "where = {value: inorder index}\nbuild(lo, hi):\n    if lo >= hi: return None\n    node = TreeNode(next preorder value)\n    mid = where[node.val]\n    node.left = build(lo, mid); node.right = build(mid + 1, hi)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Recurse on slices, finding the root in the inorder slice with `.index()`."],
      code: `def build_tree_pre_in(preorder: list[int], inorder: list[int]) -> TreeNode | None:
    if not preorder:
        return None
    root = TreeNode(preorder[0])
    mid = inorder.index(preorder[0])
    root.left = build_tree_pre_in(preorder[1:mid + 1], inorder[:mid])
    root.right = build_tree_pre_in(preorder[mid + 1:], inorder[mid + 1:])
    return root
`,
      time: "O(n²) worst case",
      space: "O(n²) for the slices",
      why: "Clear, but slicing and searching repeat work.",
    },
    {
      name: "Optimal",
      idea: ["**Index ranges + a value→index map.** Preorder values are consumed left to right as roots; the map finds each split in O(1)."],
      code: `def build_tree_pre_in(preorder: list[int], inorder: list[int]) -> TreeNode | None:
    where = {v: i for i, v in enumerate(inorder)}
    nxt = 0  # the next preorder value to place

    def build(lo: int, hi: int) -> TreeNode | None:  # inorder[lo:hi] forms this subtree
        nonlocal nxt
        if lo >= hi:
            return None
        node = TreeNode(preorder[nxt])
        nxt += 1
        mid = where[node.val]
        node.left = build(lo, mid)
        node.right = build(mid + 1, hi)
        return node

    return build(0, len(inorder))
`,
      time: "O(n)",
      space: "O(n)",
      why: "No slicing, no searching.",
    },
  ],
  vizInput: "[3, 9, 20, 15, 7], [9, 3, 15, 20, 7]",
};

export default content;
