import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-insert-before-given-node-in-doubly-linked-list",
  story: "You're standing next to a guest and pull up a chair just in front of them.",
  task: [
    "Given the `head` of a doubly linked list, a reference to one of its nodes `node`, and a value `val`, insert a new node with `val` just **before** `node`. Return the head.",
  ],
  examples: [
    { input: "head = 1 ⇄ 2 ⇄ 3, node = the 3, val = 9", output: "1 ⇄ 2 ⇄ 9 ⇄ 3", why: "1 ⇄ 2 ⇄ 9 ⇄ 3." },
    { input: "node = the head", output: "0 ⇄ 1 ⇄ 2", why: "0 ⇄ 1 ⇄ 2." },
    { input: "the only node", output: "4 ⇄ 5", why: "4 ⇄ 5." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "node is in the list"],
  starter: `def insert_before_node(head: DLLNode, node: DLLNode, val: int) -> DLLNode:
    # Insert val just before node and return the head.
    pass
`,
  judge: {
    mode: "exact",
    fn: "insert_before_node",
    complexity: "O(1)",
    convert: "dll",
    reference: `def insert_before_node(head: DLLNode, node: DLLNode, val: int) -> DLLNode:
    new = DLLNode(val, node, node.prev)
    if node.prev is not None:
        node.prev.next = new
    else:
        head = new
    node.prev = new
    return head
`,
    tests: [
      { args: "(h := build_dll([1, 2, 3])), h.next.next, 9", visible: true, note: "example 1" },
      { args: "(h := build_dll([1, 2])), h, 0", visible: true, note: "example 2 – before the head" },
      { args: "(h := build_dll([5])), h, 4", visible: true, note: "example 3" },
      { args: "(h := build_dll([1, 2, 3])), h.next, 7", note: "the middle" },
      { args: "(h := build_dll([2, 2])), h.next, 2", note: "equal values" },
      { args: "(h := build_dll(range(5))), h.next.next.next.next, -1", note: "before the tail" },
      { args: "(h := build_dll([8, 9])), h.next, 0", note: "two nodes" },
      { gen: "h = build_dll(range(10**5))\nnode = h\nfor _ in range(50000):\n    node = node.next\nargs = (h, node, -1)", large: true, note: "100,000 nodes" },
    ],
  },
  hints: [
    "The node knows its predecessor, so no walk is needed.",
    "New node: `prev = node.prev`, `next = node`. Then `node.prev.next = new` (or it's the new head) and `node.prev = new`.",
    "new = DLLNode(val, node, node.prev)\nif node.prev: node.prev.next = new  else: head = new\nnode.prev = new\nreturn head",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["Splice the new node in between `node.prev` and `node`: four pointer updates."],
      code: `def insert_before_node(head: DLLNode, node: DLLNode, val: int) -> DLLNode:
    new = DLLNode(val, node, node.prev)
    if node.prev is not None:
        node.prev.next = new
    else:
        head = new
    node.prev = new
    return head
`,
      time: "O(1)",
      space: "O(1)",
      why: "Constant time, the DLL's big advantage.",
    },
  ],
  vizInput: "(h := build_dll([1, 2, 3])), h.next.next, 9",
};

export default content;
