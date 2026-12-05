import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-insert-node-before-tail-in-doubly-linked-list",
  story: "Adding a stop just before the last one on a route.",
  task: [
    "Insert a node with value `val` just **before the last node** of a non-empty doubly linked list, and return the head. (For a one-node list, the new node becomes the head.)",
  ],
  examples: [
    { input: "head = 1 ⇄ 2 ⇄ 3, val = 9", output: "1 ⇄ 2 ⇄ 9 ⇄ 3", why: "1 ⇄ 2 ⇄ 9 ⇄ 3." },
    { input: "head = 5, val = 4", output: "4 ⇄ 5", why: "4 ⇄ 5: a new head." },
    { input: "head = 1 ⇄ 2, val = 0", output: "1 ⇄ 0 ⇄ 2", why: "1 ⇄ 0 ⇄ 2." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵"],
  starter: `def dll_insert_before_tail(head: DLLNode, val: int) -> DLLNode:
    # Insert val just before the tail and return the head.
    pass
`,
  judge: {
    mode: "exact",
    fn: "dll_insert_before_tail",
    complexity: "O(n)",
    convert: "dll",
    reference: `def dll_insert_before_tail(head: DLLNode, val: int) -> DLLNode:
    tail = head
    while tail.next is not None:
        tail = tail.next
    node = DLLNode(val, tail, tail.prev)
    if tail.prev is not None:
        tail.prev.next = node
    else:
        head = node
    tail.prev = node
    return head
`,
    tests: [
      { args: "build_dll([1, 2, 3]), 9", visible: true, note: "example 1" },
      { args: "build_dll([5]), 4", visible: true, note: "example 2 – one node" },
      { args: "build_dll([1, 2]), 0", visible: true, note: "example 3" },
      { args: "build_dll([7, 7]), 7", note: "equal values" },
      { args: "build_dll(range(6)), 10", note: "six nodes" },
      { args: "build_dll([-1, -2, -3]), -9", note: "negatives" },
      { args: "build_dll([4, 8]), 6", note: "two nodes" },
      { gen: "args = (build_dll(range(10**5)), -5)", large: true, note: "100,000 nodes" },
    ],
  },
  hints: [
    "Find the tail, then insert before it, just like inserting before any node.",
    "New node: `next = tail`, `prev = tail.prev`. Then `tail.prev.next = new` (or the new node becomes the head) and `tail.prev = new`.",
    "walk to tail\nnew = DLLNode(val, tail, tail.prev)\nif tail.prev: tail.prev.next = new  else: head = new\ntail.prev = new\nreturn head",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["Walk to the tail, then link the new node between the tail and its predecessor (four pointers)."],
      code: `def dll_insert_before_tail(head: DLLNode, val: int) -> DLLNode:
    tail = head
    while tail.next is not None:
        tail = tail.next
    node = DLLNode(val, tail, tail.prev)
    if tail.prev is not None:
        tail.prev.next = node
    else:
        head = node
    tail.prev = node
    return head
`,
      time: "O(n)",
      space: "O(1)",
      why: "The walk is the only cost.",
    },
  ],
  vizInput: "build_dll([1, 2, 3]), 9",
};

export default content;
