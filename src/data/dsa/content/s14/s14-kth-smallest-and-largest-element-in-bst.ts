import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s14-kth-smallest-and-largest-element-in-bst",
  story: "A sorted leaderboard stored as a tree: who's k-th from the bottom, and k-th from the top?",
  task: [
    "Return `[k-th smallest, k-th largest]` value in the BST (1-indexed). `k` is at most the number of nodes.",
  ],
  examples: [
    { input: "k = 1", output: "[1, 4]", why: "The minimum 1 and the maximum 4." },
    { input: "k = 3", output: "[3, 4]", why: "3rd smallest 3, 3rd largest 4." },
    { input: "root = [7], k = 1", output: "[7, 7]", why: "One node: [7, 7]." },
  ],
  constraints: ["1 ≤ k ≤ nodes ≤ 10⁵"],
  starter: `def kth_smallest_largest(root: TreeNode, k: int) -> list[int]:
    # Return [k-th smallest, k-th largest].
    pass
`,
  judge: {
    mode: "exact",
    fn: "kth_smallest_largest",
    complexity: "O(h + k)",
    reference: `def kth_smallest_largest(root: TreeNode, k: int) -> list[int]:
    def kth(forward: bool) -> int:
        stack, node, count = [], root, 0
        while node or stack:
            while node:
                stack.append(node)
                node = node.left if forward else node.right
            node = stack.pop()
            count += 1
            if count == k:
                return node.val
            node = node.right if forward else node.left
        return -1

    return [kth(True), kth(False)]
`,
    tests: [
      { args: "build_tree([3, 1, 4, None, 2]), 1", visible: true, note: "example 1" },
      { args: "build_tree([5, 3, 6, 2, 4, None, None, 1]), 3", visible: true, note: "example 2" },
      { args: "build_tree([7]), 1", visible: true, note: "example 3" },
      { args: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]), 9", note: "k = n" },
      { args: "build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13]), 5", note: "the median" },
      { args: "build_tree([2, 1, 3]), 2", note: "three nodes" },
      { args: "build_tree([1, None, 2, None, 3, None, 4]), 2", note: "a stick" },
      { gen: "def _bal(a, lo, hi):\n    if lo > hi:\n        return None\n    mid = (lo + hi) // 2\n    node = TreeNode(a[mid])\n    node.left = _bal(a, lo, mid - 1)\n    node.right = _bal(a, mid + 1, hi)\n    return node\nkeys = sorted(random.sample(range(1, 10**7), 100000))\nroot = _bal(keys, 0, len(keys) - 1)\nargs = (root, 12345)", large: true, note: "a balanced BST of 100,000 nodes" },
      { gen: "keys = list(range(1, 500 + 1))\nroot = build_tree([v for k in keys for v in (k, None)][:-1])\nargs = (root, 499)", large: true, note: "a BST shaped like a 500-node stick" },
    ],
  },
  hints: [
    "Inorder traversal visits values in increasing order. So the k-th visited is the k-th smallest.",
    "Stop the inorder walk after k nodes. For the k-th largest, do a 'reverse inorder' (right, node, left). An explicit stack lets you stop early.",
    "iterative inorder; count nodes as they're popped; return when count == k\n(k-th largest: the same, with left and right swapped)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Collect all values with a traversal, sort, and index."],
      code: `def kth_smallest_largest(root: TreeNode, k: int) -> list[int]:
    vals, stack = [], [root]
    while stack:
        node = stack.pop()
        if node:
            vals.append(node.val)
            stack += [node.left, node.right]
    vals.sort()
    return [vals[k - 1], vals[-k]]
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "Ignores that inorder is already sorted.",
    },
    {
      name: "Optimal",
      idea: ["**Early-stopping inorder (and reverse inorder).** Only the first k nodes in order, plus one path down, are touched."],
      code: `def kth_smallest_largest(root: TreeNode, k: int) -> list[int]:
    def kth(forward: bool) -> int:
        stack, node, count = [], root, 0
        while node or stack:
            while node:
                stack.append(node)
                node = node.left if forward else node.right
            node = stack.pop()
            count += 1
            if count == k:
                return node.val
            node = node.right if forward else node.left
        return -1

    return [kth(True), kth(False)]
`,
      time: "O(h + k)",
      space: "O(h)",
      why: "Uses the sorted order for free.",
    },
  ],
  vizInput: "build_tree([5, 3, 6, 2, 4, None, None, 1]), 3",
};

export default content;
