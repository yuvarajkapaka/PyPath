import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s14-bst-iterator",
  story: "A 'next please' button that shows a sorted catalogue one item at a time, without loading the whole catalogue first.",
  task: [
    "Implement `BSTIterator(root)`: `next()` returns the next smallest value, and `has_next()` says whether one remains. `next()` is only called when a value remains.",
    "Aim for O(1) amortised per call and O(h) memory, not a full copy of the tree.",
  ],
  examples: [
    { input: "root = [7, 3, 15, None, None, 9, 20]", output: "[None, 3, 7, True, 9, True, 15, 20, False]", why: "3, 7, True, 9, True, 15, 20, False." },
    { input: "BSTIterator(None); has_next()", output: "[None, False]", why: "False." },
    { input: "BSTIterator(tree [1]); next(); has_next()", output: "[None, 1, False]", why: "1, False." },
  ],
  constraints: ["0 ≤ nodes ≤ 10⁵"],
  starter: `class BSTIterator:
    # Yield the BST's values in increasing order, one per next() call.
    def __init__(self, root: TreeNode | None):
        pass

    def next(self) -> int:
        pass

    def has_next(self) -> bool:
        pass
`,
  judge: {
    mode: "ops",
    cls: "BSTIterator",
    complexity: "O(1) amortised per call",
    reference: `class BSTIterator:
    def __init__(self, root: TreeNode | None):
        self.stack = []
        self._push_left(root)

    def _push_left(self, node: TreeNode | None) -> None:
        while node is not None:
            self.stack.append(node)
            node = node.left

    def next(self) -> int:
        node = self.stack.pop()
        self._push_left(node.right)
        return node.val

    def has_next(self) -> bool:
        return bool(self.stack)
`,
    tests: [
      { args: "[\"BSTIterator\", \"next\", \"next\", \"has_next\", \"next\", \"has_next\", \"next\", \"next\", \"has_next\"], [[build_tree([7, 3, 15, None, None, 9, 20])], [], [], [], [], [], [], [], []]", visible: true, note: "example 1" },
      { args: "[\"BSTIterator\", \"has_next\"], [[build_tree([])], []]", visible: true, note: "example 2 – empty" },
      { args: "[\"BSTIterator\", \"next\", \"has_next\"], [[build_tree([1])], [], []]", visible: true, note: "example 3" },
      { args: "[\"BSTIterator\"] + [\"next\", \"has_next\"] * 9, [[build_tree([8, 3, 10, 1, 6, None, 14, None, None, 4, 7, 13])]] + [[], []] * 9", note: "a full walk" },
      { args: "[\"BSTIterator\", \"has_next\", \"has_next\", \"next\", \"has_next\"], [[build_tree([2, 1])], [], [], [], []]", note: "has_next twice" },
      { args: "[\"BSTIterator\", \"next\", \"next\", \"next\"], [[build_tree([1, None, 2, None, 3])], [], [], []]", note: "a right stick" },
      { args: "[\"BSTIterator\", \"next\", \"next\", \"next\"], [[build_tree([3, 2, None, 1])], [], [], []]", note: "a left stick" },
      { gen: "def _bal(a, lo, hi):\n    if lo > hi:\n        return None\n    mid = (lo + hi) // 2\n    node = TreeNode(a[mid])\n    node.left = _bal(a, lo, mid - 1)\n    node.right = _bal(a, mid + 1, hi)\n    return node\nkeys = sorted(random.sample(range(1, 10**7), 100000))\nroot = _bal(keys, 0, len(keys) - 1)\nops = ['BSTIterator'] + ['next', 'has_next'] * len(keys)\nparams = [[root]] + [[], []] * len(keys)\nargs = (ops, params)", large: true, note: "a full walk over 100,000 nodes" },
      { gen: "keys = list(range(1, 500 + 1))\nroot = build_tree([v for k in keys for v in (k, None)][:-1])\nops = ['BSTIterator'] + ['next'] * 500 + ['has_next']\nparams = [[root]] + [[]] * 501\nargs = (ops, params)", large: true, note: "a 500-node stick" },
    ],
  },
  hints: [
    "The simplest version copies the inorder traversal into a list. Can you produce it lazily?",
    "Simulate the iterative inorder: keep a stack of the left spine. `next()` pops a node, then pushes the left spine of its right child.",
    "init: push the left spine of root\nnext: node = stack.pop(); push left spine of node.right; return node.val\nhas_next: return bool(stack)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Copy the whole inorder into a list at the start and hand it out with an index."],
      code: `class BSTIterator:
    def __init__(self, root: TreeNode | None):
        self.vals = []
        stack, node = [], root
        while node or stack:
            while node:
                stack.append(node)
                node = node.left
            node = stack.pop()
            self.vals.append(node.val)
            node = node.right
        self.i = 0

    def next(self) -> int:
        self.i += 1
        return self.vals[self.i - 1]

    def has_next(self) -> bool:
        return self.i < len(self.vals)
`,
      time: "O(1) per call, O(n) set-up",
      space: "O(n)",
      why: "Simple, but stores the whole tree.",
    },
    {
      name: "Optimal",
      idea: ["**Lazy inorder with a stack of the left spine.** Each node is pushed and popped once over the whole iteration."],
      code: `class BSTIterator:
    def __init__(self, root: TreeNode | None):
        self.stack = []
        self._push_left(root)

    def _push_left(self, node: TreeNode | None) -> None:
        while node is not None:
            self.stack.append(node)
            node = node.left

    def next(self) -> int:
        node = self.stack.pop()
        self._push_left(node.right)
        return node.val

    def has_next(self) -> bool:
        return bool(self.stack)
`,
      time: "O(1) amortised",
      space: "O(h)",
      why: "Memory proportional to the height, not the size.",
    },
  ],
  vizInput: "[\"BSTIterator\", \"next\", \"next\", \"has_next\", \"next\"], [[build_tree([7, 3, 15, None, None, 9, 20])], [], [], [], []]",
};

export default content;
