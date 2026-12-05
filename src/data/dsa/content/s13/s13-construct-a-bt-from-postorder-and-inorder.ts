import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-construct-a-bt-from-postorder-and-inorder",
  story: "The same historian, but this time the second list was written in postorder.",
  task: [
    "Given the **inorder** and **postorder** traversals of a tree with distinct values, rebuild the tree and return its root.",
  ],
  examples: [
    { input: "inorder = [9, 3, 15, 20, 7], postorder = [9, 15, 7, 20, 3]", output: "tree [3, 9, 20, None, None, 15, 7]", why: "The last postorder value, 3, is the root." },
    { input: "inorder = [-1], postorder = [-1]", output: "tree [-1]", why: "[-1]." },
    { input: "inorder = [4, 2, 5, 1, 3], postorder = [4, 5, 2, 3, 1]", output: "tree [1, 2, 3, 4, 5]", why: "[1, 2, 3, 4, 5]." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵", "distinct values", "height ≤ 500"],
  starter: `def build_tree_in_post(inorder: list[int], postorder: list[int]) -> TreeNode | None:
    # Rebuild the tree from inorder and postorder.
    pass
`,
  judge: {
    mode: "exact",
    fn: "build_tree_in_post",
    complexity: "O(n)",
    convert: "tree",
    reference: `def build_tree_in_post(inorder: list[int], postorder: list[int]) -> TreeNode | None:
    where = {v: i for i, v in enumerate(inorder)}
    nxt = len(postorder) - 1  # roots come from the end of postorder

    def build(lo: int, hi: int) -> TreeNode | None:
        nonlocal nxt
        if lo >= hi:
            return None
        node = TreeNode(postorder[nxt])
        nxt -= 1
        mid = where[node.val]
        node.right = build(mid + 1, hi)  # right first: postorder read backwards is node, right, left
        node.left = build(lo, mid)
        return node

    return build(0, len(inorder))
`,
    tests: [
      { args: "[9, 3, 15, 20, 7], [9, 15, 7, 20, 3]", visible: true, note: "example 1" },
      { args: "[-1], [-1]", visible: true, note: "example 2" },
      { args: "[4, 2, 5, 1, 3], [4, 5, 2, 3, 1]", visible: true, note: "example 3" },
      { args: "[], []", note: "empty" },
      { gen: "def _orders(root):\n    pre, ino, post = [], [], []\n    stack = [(root, 1)] if root else []\n    while stack:\n        node, k = stack.pop()\n        if k == 1:\n            pre.append(node.val)\n            stack.append((node, 2))\n            if node.left:\n                stack.append((node.left, 1))\n        elif k == 2:\n            ino.append(node.val)\n            stack.append((node, 3))\n            if node.right:\n                stack.append((node.right, 1))\n        else:\n            post.append(node.val)\n    return pre, ino, post\nroot = build_tree([1, 2, None, 3, None, 4])\npre, ino, post = _orders(root)\nargs = (ino, post)", note: "a left stick" },
      { gen: "def _orders(root):\n    pre, ino, post = [], [], []\n    stack = [(root, 1)] if root else []\n    while stack:\n        node, k = stack.pop()\n        if k == 1:\n            pre.append(node.val)\n            stack.append((node, 2))\n            if node.left:\n                stack.append((node.left, 1))\n        elif k == 2:\n            ino.append(node.val)\n            stack.append((node, 3))\n            if node.right:\n                stack.append((node.right, 1))\n        else:\n            post.append(node.val)\n    return pre, ino, post\nroot = build_tree([1, None, 2, None, 3])\npre, ino, post = _orders(root)\nargs = (ino, post)", note: "a right stick" },
      { gen: "def _orders(root):\n    pre, ino, post = [], [], []\n    stack = [(root, 1)] if root else []\n    while stack:\n        node, k = stack.pop()\n        if k == 1:\n            pre.append(node.val)\n            stack.append((node, 2))\n            if node.left:\n                stack.append((node.left, 1))\n        elif k == 2:\n            ino.append(node.val)\n            stack.append((node, 3))\n            if node.right:\n                stack.append((node.right, 1))\n        else:\n            post.append(node.val)\n    return pre, ino, post\nroot = build_tree([10, 5, 15, 3, 7, 12, 20, 1, None, 6])\npre, ino, post = _orders(root)\nargs = (ino, post)", note: "a bigger tree" },
      { gen: "def _orders(root):\n    pre, ino, post = [], [], []\n    stack = [(root, 1)] if root else []\n    while stack:\n        node, k = stack.pop()\n        if k == 1:\n            pre.append(node.val)\n            stack.append((node, 2))\n            if node.left:\n                stack.append((node.left, 1))\n        elif k == 2:\n            ino.append(node.val)\n            stack.append((node, 3))\n            if node.right:\n                stack.append((node.right, 1))\n        else:\n            post.append(node.val)\n    return pre, ino, post\nvals = random.sample(range(-10**6, 10**6), 100000)\nfor i in range(1, 100000):\n    if random.random() < 0.15:\n        vals[i] = None\nroot = build_tree(vals)\npre, ino, post = _orders(root)\nargs = (ino, post)", large: true, note: "about 85,000 nodes" },
      { gen: "def _orders(root):\n    pre, ino, post = [], [], []\n    stack = [(root, 1)] if root else []\n    while stack:\n        node, k = stack.pop()\n        if k == 1:\n            pre.append(node.val)\n            stack.append((node, 2))\n            if node.left:\n                stack.append((node.left, 1))\n        elif k == 2:\n            ino.append(node.val)\n            stack.append((node, 3))\n            if node.right:\n                stack.append((node.right, 1))\n        else:\n            post.append(node.val)\n    return pre, ino, post\nroot = build_tree([v for i in range(500) for v in (i, None)][:-1])\npre, ino, post = _orders(root)\nargs = (ino, post)", large: true, note: "a stick 500 nodes deep" },
    ],
  },
  hints: [
    "In postorder the root comes **last**.",
    "Read postorder backwards: root, then the right subtree's nodes, then the left's. So build the right subtree before the left, splitting with inorder as before.",
    "nxt = last index of postorder\nbuild(lo, hi):\n    node = TreeNode(postorder[nxt]); nxt -= 1\n    mid = where[node.val]\n    node.right = build(mid + 1, hi)\n    node.left = build(lo, mid)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Slices plus `.index()`, taking the root from the end of postorder."],
      code: `def build_tree_in_post(inorder: list[int], postorder: list[int]) -> TreeNode | None:
    if not postorder:
        return None
    root = TreeNode(postorder[-1])
    mid = inorder.index(root.val)
    root.left = build_tree_in_post(inorder[:mid], postorder[:mid])
    root.right = build_tree_in_post(inorder[mid + 1:], postorder[mid:-1])
    return root
`,
      time: "O(n²) worst case",
      space: "O(n²) for the slices",
      why: "Simple, but slow on big inputs.",
    },
    {
      name: "Optimal",
      idea: ["**Consume postorder from the back, right subtree first**, with a value→index map for the inorder split."],
      code: `def build_tree_in_post(inorder: list[int], postorder: list[int]) -> TreeNode | None:
    where = {v: i for i, v in enumerate(inorder)}
    nxt = len(postorder) - 1  # roots come from the end of postorder

    def build(lo: int, hi: int) -> TreeNode | None:
        nonlocal nxt
        if lo >= hi:
            return None
        node = TreeNode(postorder[nxt])
        nxt -= 1
        mid = where[node.val]
        node.right = build(mid + 1, hi)  # right first: postorder read backwards is node, right, left
        node.left = build(lo, mid)
        return node

    return build(0, len(inorder))
`,
      time: "O(n)",
      space: "O(n)",
      why: "Mirror image of the preorder version.",
    },
  ],
  vizInput: "[9, 3, 15, 20, 7], [9, 15, 7, 20, 3]",
};

export default content;
