import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-insertion-before-the-value-x-in-linked-list",
  story: "Seat a new guest just before the first person named 'x'.",
  task: [
    "Insert a node with value `val` just **before the first node with value `x`**, and return the head. If no node has value `x`, return the list unchanged.",
  ],
  examples: [
    { input: "head = 1 → 2 → 3, x = 3, val = 9", output: "1 → 2 → 9 → 3", why: "1 → 2 → 9 → 3." },
    { input: "head = 1 → 2, x = 1, val = 0", output: "0 → 1 → 2", why: "Before the head." },
    { input: "x = 5 is missing", output: "1 → 2", why: "Unchanged." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵"],
  starter: `def insert_before_value(head: ListNode | None, x: int, val: int) -> ListNode | None:
    # Insert val before the first node holding x; return the head.
    pass
`,
  judge: {
    mode: "exact",
    fn: "insert_before_value",
    complexity: "O(n)",
    convert: "list",
    reference: `def insert_before_value(head: ListNode | None, x: int, val: int) -> ListNode | None:
    dummy = ListNode(0, head)
    prev = dummy
    while prev.next is not None and prev.next.val != x:
        prev = prev.next
    if prev.next is not None:
        prev.next = ListNode(val, prev.next)
    return dummy.next
`,
    tests: [
      { args: "build_list([1, 2, 3]), 3, 9", visible: true, note: "example 1" },
      { args: "build_list([1, 2]), 1, 0", visible: true, note: "example 2 – before the head" },
      { args: "build_list([1, 2]), 5, 0", visible: true, note: "example 3 – missing" },
      { args: "build_list([]), 1, 2", note: "empty list" },
      { args: "build_list([4, 4]), 4, 3", note: "first of two equal" },
      { args: "build_list([1, 2, 3, 2]), 2, 8", note: "first occurrence only" },
      { args: "build_list([6]), 6, 5", note: "one node" },
      { gen: "args = (build_list(range(10**5)), 99999, -1)", large: true, note: "100,000 nodes, at the end" },
    ],
  },
  hints: [
    "You need the node before the first x.",
    "Walk from a dummy, looking at `prev.next.val`; when it's x, link the new node between `prev` and `prev.next`.",
    "dummy = ListNode(0, head); prev = dummy\nwhile prev.next and prev.next.val != x: prev = prev.next\nif prev.next: prev.next = ListNode(val, prev.next)\nreturn dummy.next",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["Look one node ahead from a dummy; insert when the next value is x."],
      code: `def insert_before_value(head: ListNode | None, x: int, val: int) -> ListNode | None:
    dummy = ListNode(0, head)
    prev = dummy
    while prev.next is not None and prev.next.val != x:
        prev = prev.next
    if prev.next is not None:
        prev.next = ListNode(val, prev.next)
    return dummy.next
`,
      time: "O(n)",
      space: "O(1)",
      why: "One pass, and the head needs no special case.",
    },
  ],
  vizInput: "build_list([1, 2, 3]), 3, 9",
};

export default content;
