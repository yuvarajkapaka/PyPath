import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s13-count-total-nodes-in-a-complete-bt",
  story: "A theatre fills seats row by row, left to right, without gaps. Count the audience without checking every seat.",
  task: [
    "The tree is **complete**: every level is full except possibly the last, which is filled from the left. Return the number of nodes, ideally in less than O(n).",
  ],
  examples: [
    { input: "root = [1, 2, 3, 4, 5, 6]", output: "6", why: "6 nodes: 6." },
    { input: "root = []", output: "0", why: "Empty: 0." },
    { input: "root = [1]", output: "1", why: "One node: 1." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵", "complete tree"],
  starter: `def count_nodes(root: TreeNode | None) -> int:
    # Return the number of nodes in a complete tree.
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_nodes",
    complexity: "O(log² n)",
    reference: `def count_nodes(root: TreeNode | None) -> int:
    if root is None:
        return 0
    lh, node = 0, root
    while node is not None:
        lh += 1
        node = node.left
    rh, node = 0, root
    while node is not None:
        rh += 1
        node = node.right
    if lh == rh:  # perfect tree
        return 2**lh - 1
    return 1 + count_nodes(root.left) + count_nodes(root.right)
`,
    tests: [
      { args: "build_tree([1, 2, 3, 4, 5, 6])", visible: true, note: "example 1" },
      { args: "build_tree([])", visible: true, note: "example 2 – empty" },
      { args: "build_tree([1])", visible: true, note: "example 3" },
      { args: "build_tree([1, 2])", note: "two nodes" },
      { args: "build_tree([1, 2, 3])", note: "perfect" },
      { args: "build_tree(list(range(1, 16)))", note: "15 nodes, perfect" },
      { args: "build_tree(list(range(1, 13)))", note: "12 nodes" },
      { gen: "args = (build_tree(list(range(1, 10**5 + 1))),)", large: true, note: "100,000 nodes" },
      { gen: "args = (build_tree(list(range(1, 2**16))),)", large: true, note: "65,535 nodes, perfect" },
    ],
  },
  hints: [
    "Counting every node is O(n). When is the count obvious without looking inside?",
    "If the leftmost path and the rightmost path have the same length h, the tree is perfect: 2ʰ − 1 nodes. Otherwise count 1 + left + right recursively; at least one of the two subtrees is perfect, so the recursion is short.",
    "lh = length of the leftmost path; rh = rightmost\nif lh == rh: return 2**lh - 1\nreturn 1 + count(left) + count(right)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Count every node with any traversal."],
      code: `def count_nodes(root: TreeNode | None) -> int:
    count = 0
    stack = [root]
    while stack:
        node = stack.pop()
        if node is not None:
            count += 1
            stack += [node.left, node.right]
    return count
`,
      time: "O(n)",
      space: "O(height)",
      why: "Ignores the 'complete' guarantee.",
    },
    {
      name: "Optimal",
      idea: ["**Detect perfect subtrees.** Measuring two edge paths costs O(log n), and only one branch per level needs to recurse, for O(log² n) in total."],
      code: `def count_nodes(root: TreeNode | None) -> int:
    if root is None:
        return 0
    lh, node = 0, root
    while node is not None:
        lh += 1
        node = node.left
    rh, node = 0, root
    while node is not None:
        rh += 1
        node = node.right
    if lh == rh:  # perfect tree
        return 2**lh - 1
    return 1 + count_nodes(root.left) + count_nodes(root.right)
`,
      time: "O(log² n)",
      space: "O(log n)",
      why: "Uses the tree's shape to skip almost every node.",
    },
  ],
  vizInput: "build_tree([1, 2, 3, 4, 5, 6])",
};

export default content;
