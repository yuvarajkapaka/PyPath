import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s14-correct-bst-with-two-nodes-swapped",
  story: "Someone swapped two books on a sorted shelf. Find them and swap them back without rebuilding the shelf.",
  task: [
    "Exactly two nodes of a BST had their **values swapped** by mistake. Restore the BST by swapping those two values back (don't change the structure) and return the root.",
  ],
  examples: [
    { input: "root = [1, 3, None, None, 2]", output: "tree [3, 1, None, None, 2]", why: "1 and 3 were swapped: [3, 1, None, None, 2]." },
    { input: "root = [3, 1, 4, None, None, 2]", output: "tree [2, 1, 4, None, None, 3]", why: "2 and 3 were swapped." },
    { input: "root = [2, 3, 1]", output: "tree [2, 1, 3]", why: "1 and 3: [2, 1, 3]." },
  ],
  constraints: ["2 ≤ nodes ≤ 10⁵", "distinct values"],
  starter: `def recover_tree(root: TreeNode) -> TreeNode:
    # Swap the two misplaced values back; return root.
    pass
`,
  judge: {
    mode: "exact",
    fn: "recover_tree",
    complexity: "O(n)",
    convert: "tree",
    reference: `def recover_tree(root: TreeNode) -> TreeNode:
    first = second = prev = None
    stack, node = [], root
    while node or stack:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        if prev is not None and prev.val > node.val:  # a drop in the inorder sequence
            if first is None:
                first = prev
            second = node
        prev = node
        node = node.right
    first.val, second.val = second.val, first.val
    return root
`,
    tests: [
      { args: "build_tree([1, 3, None, None, 2])", visible: true, note: "example 1" },
      { args: "build_tree([3, 1, 4, None, None, 2])", visible: true, note: "example 2" },
      { args: "build_tree([2, 3, 1])", visible: true, note: "example 3" },
      { args: "build_tree([2, None, 1])", note: "the root and its right child" },
      { args: "build_tree([1, 2])", note: "two nodes swapped" },
      { args: "build_tree([8, 3, 10, 1, 7, None, 14, None, None, 4, 6, 13])", note: "neighbours in sorted order" },
      { args: "build_tree([14, 3, 10, 1, 6, None, 8, None, None, 4, 7, 13])", note: "far apart" },
      { gen: "def _bal(a, lo, hi):\n    if lo > hi:\n        return None\n    mid = (lo + hi) // 2\n    node = TreeNode(a[mid])\n    node.left = _bal(a, lo, mid - 1)\n    node.right = _bal(a, mid + 1, hi)\n    return node\nkeys = sorted(random.sample(range(1, 10**7), 100000))\nroot = _bal(keys, 0, len(keys) - 1)\nnodes, stack = [], [root]\nwhile stack:\n    n = stack.pop()\n    if n:\n        nodes.append(n)\n        stack += [n.left, n.right]\na, b = random.sample(nodes, 2)\na.val, b.val = b.val, a.val\nargs = (root,)", large: true, note: "a balanced BST of 100,000 nodes" },
      { gen: "keys = list(range(1, 500 + 1))\nroot = build_tree([v for k in keys for v in (k, None)][:-1])\na, b = root, root\nfor _ in range(499):\n    b = b.right\na.val, b.val = b.val, a.val\nargs = (root,)", large: true, note: "a BST shaped like a 500-node stick" },
    ],
  },
  hints: [
    "The inorder traversal of a correct BST is increasing. Swapping two values creates one or two 'drops' in it.",
    "Walk inorder keeping the previous node. At the first drop, the earlier node (`prev`) is misplaced; at the last drop, the later node is. If the two are neighbours there's only one drop, and it involves both. Swap their values.",
    "inorder with prev:\n    if prev.val > node.val:\n        if first is None: first = prev\n        second = node\nswap first.val and second.val",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Copy the inorder values, sort them, and write them back in inorder."],
      code: `def recover_tree(root: TreeNode) -> TreeNode:
    nodes, stack, node = [], [], root
    while node or stack:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        nodes.append(node)
        node = node.right
    for n, v in zip(nodes, sorted(n.val for n in nodes)):
        n.val = v
    return root
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "Rewrites every value.",
    },
    {
      name: "Optimal",
      idea: ["**Find the drops during one inorder walk.** Only two nodes change. (With Morris traversal this even runs in O(1) extra memory.)"],
      code: `def recover_tree(root: TreeNode) -> TreeNode:
    first = second = prev = None
    stack, node = [], root
    while node or stack:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        if prev is not None and prev.val > node.val:  # a drop in the inorder sequence
            if first is None:
                first = prev
            second = node
        prev = node
        node = node.right
    first.val, second.val = second.val, first.val
    return root
`,
      time: "O(n)",
      space: "O(h)",
      why: "Touches exactly the two broken values.",
    },
  ],
  vizInput: "build_tree([3, 1, 4, None, None, 2])",
};

export default content;
