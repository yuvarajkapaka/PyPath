import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-insertion-at-the-tail-of-linked-list",
  story: "A late guest joins the end of the dinner queue.",
  task: [
    "Insert a node with value `val` at the end of the list and return the head.",
  ],
  examples: [
    { input: "head = 1 → 2, val = 3", output: "1 → 2 → 3", why: "1 → 2 → 3." },
    { input: "empty list, val = 5", output: "5", why: "The new node is the head." },
    { input: "head = 7, val = 8", output: "7 → 8", why: "7 → 8." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵"],
  starter: `def insert_tail(head: ListNode | None, val: int) -> ListNode:
    # Append val at the end and return the head.
    pass
`,
  judge: {
    mode: "exact",
    fn: "insert_tail",
    complexity: "O(n)",
    convert: "list",
    reference: `def insert_tail(head: ListNode | None, val: int) -> ListNode:
    node = ListNode(val)
    if head is None:
        return node
    cur = head
    while cur.next is not None:
        cur = cur.next
    cur.next = node
    return head
`,
    tests: [
      { args: "build_list([1, 2]), 3", visible: true, note: "example 1" },
      { args: "build_list([]), 5", visible: true, note: "example 2 – empty" },
      { args: "build_list([7]), 8", visible: true, note: "example 3" },
      { args: "build_list([1, 1]), 1", note: "equal values" },
      { args: "build_list(range(6)), 6", note: "six nodes" },
      { args: "build_list([-5]), -6", note: "negatives" },
      { args: "build_list([3, 2, 1]), 0", note: "unsorted" },
      { gen: "args = (build_list(range(10**5)), 7)", large: true, note: "100,000 nodes" },
    ],
  },
  hints: [
    "Find the last node: the one whose `next` is None.",
    "Walk until `cur.next is None`, then attach the new node. An empty list is a special case: the new node is the head.",
    "if head is None: return ListNode(val)\ncur = head\nwhile cur.next: cur = cur.next\ncur.next = ListNode(val)\nreturn head",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["Walk to the last node and attach the new one. (Keeping a tail pointer would make repeated appends O(1).)"],
      code: `def insert_tail(head: ListNode | None, val: int) -> ListNode:
    node = ListNode(val)
    if head is None:
        return node
    cur = head
    while cur.next is not None:
        cur = cur.next
    cur.next = node
    return head
`,
      time: "O(n)",
      space: "O(1)",
      why: "One walk to the end.",
    },
  ],
  vizInput: "build_list([1, 2]), 3",
};

export default content;
