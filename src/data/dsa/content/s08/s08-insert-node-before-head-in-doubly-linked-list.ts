import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-insert-node-before-head-in-doubly-linked-list",
  story: "A new first chapter is added to a book you can page through both ways.",
  task: [
    "Insert a node with value `val` before the head of a doubly linked list and return the new head.",
  ],
  examples: [
    { input: "head = 2 ⇄ 3, val = 1", output: "1 ⇄ 2 ⇄ 3", why: "1 ⇄ 2 ⇄ 3." },
    { input: "empty, val = 5", output: "5", why: "Just 5." },
    { input: "head = 9, val = 8", output: "8 ⇄ 9", why: "8 ⇄ 9." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵"],
  starter: `def dll_insert_head(head: DLLNode | None, val: int) -> DLLNode:
    # Put val in front and return the new head.
    pass
`,
  judge: {
    mode: "exact",
    fn: "dll_insert_head",
    complexity: "O(1)",
    convert: "dll",
    reference: `def dll_insert_head(head: DLLNode | None, val: int) -> DLLNode:
    node = DLLNode(val, head, None)
    if head is not None:
        head.prev = node
    return node
`,
    tests: [
      { args: "build_dll([2, 3]), 1", visible: true, note: "example 1" },
      { args: "build_dll([]), 5", visible: true, note: "example 2 – empty" },
      { args: "build_dll([9]), 8", visible: true, note: "example 3" },
      { args: "build_dll([1, 1]), 1", note: "equal values" },
      { args: "build_dll(range(5)), -1", note: "five nodes" },
      { args: "build_dll([0]), 0", note: "zeros" },
      { args: "build_dll([3, 2]), 4", note: "unsorted" },
      { gen: "args = (build_dll(range(10**5)), 7)", large: true, note: "100,000 nodes" },
    ],
  },
  hints: [
    "The new node points forward to the old head. What must the old head point back to?",
    "`head.prev = new`. If the list was empty, the new node is the whole list.",
    "new = DLLNode(val, head, None)\nif head: head.prev = new\nreturn new",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["Create the node pointing at the old head, set the old head's `prev`, return the new node."],
      code: `def dll_insert_head(head: DLLNode | None, val: int) -> DLLNode:
    node = DLLNode(val, head, None)
    if head is not None:
        head.prev = node
    return node
`,
      time: "O(1)",
      space: "O(1)",
      why: "Two pointer updates.",
    },
  ],
  vizInput: "build_dll([2, 3]), 1",
};

export default content;
