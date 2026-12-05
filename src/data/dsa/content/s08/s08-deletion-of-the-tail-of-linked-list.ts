import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-deletion-of-the-tail-of-linked-list",
  story: "The last carriage is uncoupled from a train.",
  task: [
    "Delete the last node of a non-empty singly linked list and return the head (`None` if the list becomes empty).",
  ],
  examples: [
    { input: "head = 1 → 2 → 3", output: "1 → 2", why: "2 becomes the last node." },
    { input: "head = 7", output: "None", why: "Nothing is left." },
    { input: "head = 4 → 5", output: "4", why: "Just 4 remains." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵"],
  starter: `def delete_tail(head: ListNode) -> ListNode | None:
    # Remove the last node and return the head.
    pass
`,
  judge: {
    mode: "exact",
    fn: "delete_tail",
    complexity: "O(n)",
    convert: "list",
    reference: `def delete_tail(head: ListNode) -> ListNode | None:
    if head.next is None:
        return None
    cur = head
    while cur.next.next is not None:
        cur = cur.next
    cur.next = None
    return head
`,
    tests: [
      { args: "build_list([1, 2, 3])", visible: true, note: "example 1" },
      { args: "build_list([7])", visible: true, note: "example 2 – one node" },
      { args: "build_list([4, 5])", visible: true, note: "example 3" },
      { args: "build_list([9, 9, 9])", note: "equal values" },
      { args: "build_list(range(6))", note: "six nodes" },
      { args: "build_list([-1, 0])", note: "negatives" },
      { args: "build_list([3, 1, 2])", note: "unsorted" },
      { gen: "args = (build_list(range(10**5)),)", large: true, note: "100,000 nodes" },
    ],
  },
  hints: [
    "You need the node **before** the tail.",
    "Walk until `cur.next.next` is None; then `cur` is the second-last node. Set `cur.next = None`. Handle the one-node list separately.",
    "if head.next is None: return None\ncur = head\nwhile cur.next.next: cur = cur.next\ncur.next = None\nreturn head",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["Walk to the second-last node and cut its `next`. A single-node list becomes empty."],
      code: `def delete_tail(head: ListNode) -> ListNode | None:
    if head.next is None:
        return None
    cur = head
    while cur.next.next is not None:
        cur = cur.next
    cur.next = None
    return head
`,
      time: "O(n)",
      space: "O(1)",
      why: "A singly linked list can't step backwards, so the walk is unavoidable.",
    },
  ],
  vizInput: "build_list([1, 2, 3])",
};

export default content;
