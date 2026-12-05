import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-lca-in-bt",
  story: "Two cousins want to know their closest common ancestor in the family tree.",
  task: [
    "All values in the tree are distinct, and `p` and `q` are values of two different nodes in it. Return the value of their **lowest common ancestor**: the deepest node that has both as descendants (a node counts as its own descendant).",
  ],
  examples: [
    { input: "p = 5, q = 1", output: "3", why: "Their parent is 3." },
    { input: "p = 5, q = 4", output: "5", why: "4 is below 5, so 5 itself." },
    { input: "p = 1, q = 2", output: "1", why: "1." },
  ],
  constraints: ["2 ≤ nodes ≤ 10⁵", "distinct values", "height ≤ 500"],
  starter: `def lowest_common_ancestor(root: TreeNode, p: int, q: int) -> int:
    # Return the LCA's value.
    pass
`,
  judge: {
    mode: "exact",
    fn: "lowest_common_ancestor",
    complexity: "O(n)",
    reference: `def lowest_common_ancestor(root: TreeNode, p: int, q: int) -> int:
    def find(node: TreeNode | None) -> TreeNode | None:
        if node is None or node.val == p or node.val == q:
            return node
        left = find(node.left)
        right = find(node.right)
        if left is not None and right is not None:
            return node  # p and q are on different sides
        return left if left is not None else right

    return find(root).val
`,
    tests: [
      { args: "build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 5, 1", visible: true, note: "example 1" },
      { args: "build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 5, 4", visible: true, note: "example 2 – an ancestor" },
      { args: "build_tree([1, 2]), 1, 2", visible: true, note: "example 3" },
      { args: "build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 7, 8", note: "far apart" },
      { args: "build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 6, 4", note: "same subtree" },
      { args: "build_tree([1, 2, None, 3, None, 4]), 4, 2", note: "a stick" },
      { args: "build_tree([1, 2, 3]), 3, 2", note: "p and q swapped" },
      { gen: "vals = random.sample(range(1, 10**6), 100000)\nfor i in range(1, 100000):\n    if random.random() < 0.15:\n        vals[i] = None\nroot = build_tree(vals)\npresent = [v for v in tree_to_list(root) if v is not None]\np, q = random.sample(present, 2)\nargs = (root, p, q)", large: true, note: "about 85,000 nodes" },
      { gen: "vals = []\nfor i in range(1, 501):\n    vals += [i, None]\nargs = (build_tree(vals[:-1]), 500, 499)", large: true, note: "deep in a 500-node stick" },
    ],
  },
  hints: [
    "Find the path from the root to p and to q; the last node they share is the answer. Can you do it in one pass?",
    "Recurse: return the node if it is p or q, otherwise ask both subtrees. If both return something, p and q split here: this node is the LCA. Otherwise pass up whichever side found something.",
    "find(node):\n    if node is None or node.val in (p, q): return node\n    l, r = find(left), find(right)\n    if l and r: return node\n    return l or r",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["Record the root-to-p and root-to-q paths, then take the last common node."],
      code: `def lowest_common_ancestor(root: TreeNode, p: int, q: int) -> int:
    def path_to(target: int) -> list[int]:
        stack = [(root, [root.val])]
        while stack:
            node, path = stack.pop()
            if node.val == target:
                return path
            for child in (node.left, node.right):
                if child is not None:
                    stack.append((child, path + [child.val]))
        return []

    a, b = path_to(p), path_to(q)
    answer = root.val
    for x, y in zip(a, b):
        if x != y:
            break
        answer = x
    return answer
`,
      time: "O(n · height)",
      space: "O(n · height)",
      why: "Easy to follow; copies paths.",
    },
    {
      name: "Optimal",
      idea: ["**One recursion that reports what each subtree found.** The first node where both sides report a hit is the lowest one that holds both."],
      code: `def lowest_common_ancestor(root: TreeNode, p: int, q: int) -> int:
    def find(node: TreeNode | None) -> TreeNode | None:
        if node is None or node.val == p or node.val == q:
            return node
        left = find(node.left)
        right = find(node.right)
        if left is not None and right is not None:
            return node  # p and q are on different sides
        return left if left is not None else right

    return find(root).val
`,
      time: "O(n)",
      space: "O(height)",
      why: "One of the most asked tree questions.",
    },
  ],
  vizInput: "build_tree([3, 5, 1, 6, 2, 0, 8, None, None, 7, 4]), 7, 4",
};

export default content;
