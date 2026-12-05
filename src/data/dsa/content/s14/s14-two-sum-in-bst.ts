import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s14-two-sum-in-bst",
  story: "A sorted price list stored as a tree: do any two different items add up to exactly your gift card's value?",
  task: [
    "Return `True` if two **different** nodes in the BST have values adding up to `k`.",
  ],
  examples: [
    { input: "k = 9", output: "True", why: "2 + 7, 3 + 6 or 4 + 5." },
    { input: "k = 28", output: "False", why: "Too big." },
    { input: "root = [2], k = 4", output: "False", why: "2 + 2 would reuse the node: False." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵"],
  starter: `def find_target(root: TreeNode | None, k: int) -> bool:
    # Return True if two nodes sum to k.
    pass
`,
  judge: {
    mode: "exact",
    fn: "find_target",
    complexity: "O(n)",
    reference: `def find_target(root: TreeNode | None, k: int) -> bool:
    def walker(forward: bool):
        stack, node = [], root
        while node or stack:
            while node:
                stack.append(node)
                node = node.left if forward else node.right
            node = stack.pop()
            yield node
            node = node.right if forward else node.left

    small, big = walker(True), walker(False)
    a, b = next(small, None), next(big, None)
    while a is not None and b is not None and a is not b and a.val < b.val:
        s = a.val + b.val
        if s == k:
            return True
        if s < k:
            a = next(small, None)
        else:
            b = next(big, None)
    return False
`,
    tests: [
      { args: "build_tree([5, 3, 6, 2, 4, None, 7]), 9", visible: true, note: "example 1" },
      { args: "build_tree([5, 3, 6, 2, 4, None, 7]), 28", visible: true, note: "example 2" },
      { args: "build_tree([2]), 4", visible: true, note: "example 3 – one node" },
      { args: "build_tree([]), 0", note: "empty" },
      { args: "build_tree([2, 1, 3]), 4", note: "1 + 3" },
      { args: "build_tree([2, 1, 3]), 6", note: "3 + 3 needs one node twice" },
      { args: "build_tree([0, -1, 2, -3, None, None, 4]), -4", note: "negatives" },
      { gen: "def _bal(a, lo, hi):\n    if lo > hi:\n        return None\n    mid = (lo + hi) // 2\n    node = TreeNode(a[mid])\n    node.left = _bal(a, lo, mid - 1)\n    node.right = _bal(a, mid + 1, hi)\n    return node\nkeys = sorted(random.sample(range(1, 10**7), 100000))\nroot = _bal(keys, 0, len(keys) - 1)\nargs = (root, keys[10] + keys[-10])", large: true, note: "a balanced BST of 100,000 nodes" },
      { gen: "def _bal(a, lo, hi):\n    if lo > hi:\n        return None\n    mid = (lo + hi) // 2\n    node = TreeNode(a[mid])\n    node.left = _bal(a, lo, mid - 1)\n    node.right = _bal(a, mid + 1, hi)\n    return node\nkeys = sorted(random.sample(range(1, 10**7), 100000))\nroot = _bal(keys, 0, len(keys) - 1)\nargs = (root, 3 * 10**7)", large: true, note: "a balanced BST of 100,000 nodes" },
      { gen: "keys = list(range(1, 500 + 1))\nroot = build_tree([v for k in keys for v in (k, None)][:-1])\nargs = (root, 999)", large: true, note: "a BST shaped like a 500-node stick" },
    ],
  },
  hints: [
    "With a sorted list you'd use two pointers from both ends. The inorder of a BST is that sorted list.",
    "Without copying the list: run an ascending iterator and a descending iterator (two BST iterators), and move them like the two pointers.",
    "small = ascending iterator; big = descending iterator\nwhile a is not b and a.val < b.val:\n    sum == k: True\n    sum < k: advance small\n    sum > k: advance big",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["A set of seen values during any traversal (like Two Sum on an array)."],
      code: `def find_target(root: TreeNode | None, k: int) -> bool:
    seen = set()
    stack = [root]
    while stack:
        node = stack.pop()
        if node is None:
            continue
        if k - node.val in seen:
            return True
        seen.add(node.val)
        stack += [node.left, node.right]
    return False
`,
      time: "O(n)",
      space: "O(n)",
      why: "Fast and simple, but ignores the BST order.",
    },
    {
      name: "Better",
      idea: ["Copy the inorder traversal to a list and use two pointers."],
      code: `def find_target(root: TreeNode | None, k: int) -> bool:
    vals, stack, node = [], [], root
    while node or stack:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        vals.append(node.val)
        node = node.right
    i, j = 0, len(vals) - 1
    while i < j:
        s = vals[i] + vals[j]
        if s == k:
            return True
        if s < k:
            i += 1
        else:
            j -= 1
    return False
`,
      time: "O(n)",
      space: "O(n)",
      why: "Two pointers on the sorted values.",
    },
    {
      name: "Optimal",
      idea: ["**Two BST iterators moving towards each other.** Same two pointers, with O(h) memory instead of O(n)."],
      code: `def find_target(root: TreeNode | None, k: int) -> bool:
    def walker(forward: bool):
        stack, node = [], root
        while node or stack:
            while node:
                stack.append(node)
                node = node.left if forward else node.right
            node = stack.pop()
            yield node
            node = node.right if forward else node.left

    small, big = walker(True), walker(False)
    a, b = next(small, None), next(big, None)
    while a is not None and b is not None and a is not b and a.val < b.val:
        s = a.val + b.val
        if s == k:
            return True
        if s < k:
            a = next(small, None)
        else:
            b = next(big, None)
    return False
`,
      time: "O(n)",
      space: "O(h)",
      why: "Combines the BST iterator with two-pointer search.",
    },
  ],
  vizInput: "build_tree([5, 3, 6, 2, 4, None, 7]), 9",
};

export default content;
