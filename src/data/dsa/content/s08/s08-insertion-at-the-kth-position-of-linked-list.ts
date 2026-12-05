import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-insertion-at-the-kth-position-of-linked-list",
  story: "Slotting a new song into a playlist so it plays k-th.",
  task: [
    "Insert a node with value `val` so it becomes the `k`-th node (1-based), and return the head. `k` is between 1 and n + 1.",
  ],
  examples: [
    { input: "head = 1 → 2 → 4, k = 3, val = 3", output: "1 → 2 → 3 → 4", why: "1 → 2 → 3 → 4." },
    { input: "head = 5, k = 1, val = 0", output: "0 → 5", why: "A new head." },
    { input: "head = 5, k = 2, val = 6", output: "5 → 6", why: "At the end (k = n + 1)." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵", "1 ≤ k ≤ n + 1"],
  starter: `def insert_at(head: ListNode | None, k: int, val: int) -> ListNode:
    # Insert val as the k-th node (1-based) and return the head.
    pass
`,
  judge: {
    mode: "exact",
    fn: "insert_at",
    complexity: "O(k)",
    convert: "list",
    reference: `def insert_at(head: ListNode | None, k: int, val: int) -> ListNode:
    dummy = ListNode(0, head)
    prev = dummy
    for _ in range(k - 1):
        prev = prev.next
    prev.next = ListNode(val, prev.next)
    return dummy.next
`,
    tests: [
      { args: "build_list([1, 2, 4]), 3, 3", visible: true, note: "example 1" },
      { args: "build_list([5]), 1, 0", visible: true, note: "example 2 – new head" },
      { args: "build_list([5]), 2, 6", visible: true, note: "example 3 – at the end" },
      { args: "build_list([]), 1, 9", note: "empty list" },
      { args: "build_list([1, 2, 3]), 2, 7", note: "second position" },
      { args: "build_list([1, 2, 3]), 4, 7", note: "after the tail" },
      { args: "build_list([0, 0]), 2, 0", note: "zeros" },
      { gen: "args = (build_list(range(10**5)), 50000, -1)", large: true, note: "100,000 nodes, the middle" },
    ],
  },
  hints: [
    "Stop at the node that will come right before the new one: position k − 1.",
    "A dummy node in front makes k = 1 normal: walk k − 1 steps from the dummy, then link `prev.next = ListNode(val, prev.next)`.",
    "dummy = ListNode(0, head); prev = dummy\nrepeat k - 1 times: prev = prev.next\nprev.next = ListNode(val, prev.next)\nreturn dummy.next",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["Walk to position k − 1 from a dummy, then link the new node in (new node first points forward, then prev points to it)."],
      code: `def insert_at(head: ListNode | None, k: int, val: int) -> ListNode:
    dummy = ListNode(0, head)
    prev = dummy
    for _ in range(k - 1):
        prev = prev.next
    prev.next = ListNode(val, prev.next)
    return dummy.next
`,
      time: "O(k)",
      space: "O(1)",
      why: "Stops at the insert point.",
    },
  ],
  vizInput: "build_list([1, 2, 4]), 3, 3",
};

export default content;
