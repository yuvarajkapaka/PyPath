import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-insertion-at-the-head-of-linked-list",
  story: "A VIP joins the front of the queue.",
  task: [
    "Insert a node with value `val` at the start of the list and return the new head.",
  ],
  examples: [
    { input: "head = 2 → 3, val = 1", output: "1 → 2 → 3", why: "1 → 2 → 3." },
    { input: "empty list, val = 5", output: "5", why: "The new node is the whole list." },
    { input: "head = 4, val = 4", output: "4 → 4", why: "4 → 4." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵"],
  starter: `def insert_head(head: ListNode | None, val: int) -> ListNode:
    # Put val in front and return the new head.
    pass
`,
  judge: {
    mode: "exact",
    fn: "insert_head",
    complexity: "O(1)",
    convert: "list",
    reference: `def insert_head(head: ListNode | None, val: int) -> ListNode:
    return ListNode(val, head)
`,
    tests: [
      { args: "build_list([2, 3]), 1", visible: true, note: "example 1" },
      { args: "build_list([]), 5", visible: true, note: "example 2 – empty" },
      { args: "build_list([4]), 4", visible: true, note: "example 3" },
      { args: "build_list([1, 2, 3]), -1", note: "negative value" },
      { args: "build_list([0]), 0", note: "zeros" },
      { args: "build_list(range(5)), 9", note: "five nodes" },
      { args: "build_list([8, 9]), 7", note: "two nodes" },
      { gen: "args = (build_list(range(10**5)), 7)", large: true, note: "100,000 nodes" },
    ],
  },
  hints: [
    "The new node becomes the head. What should its `next` be?",
    "The old head.",
    "return ListNode(val, head)",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["Create `ListNode(val, head)` and return it."],
      code: `def insert_head(head: ListNode | None, val: int) -> ListNode:
    return ListNode(val, head)
`,
      time: "O(1)",
      space: "O(1)",
      why: "No walking: the head is right there.",
    },
  ],
  vizInput: "build_list([2, 3]), 1",
};

export default content;
