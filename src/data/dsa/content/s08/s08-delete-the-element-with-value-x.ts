import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-delete-the-element-with-value-x",
  story: "Removing the first song called 'x' from a playlist.",
  task: [
    "Delete the **first** node whose value is `x` and return the head. If no node has value `x`, return the list unchanged.",
  ],
  examples: [
    { input: "head = 1 → 2 → 3 → 2, x = 2", output: "1 → 3 → 2", why: "Only the first 2 goes." },
    { input: "head = 5 → 6, x = 5", output: "6", why: "The head is removed." },
    { input: "head = 1 → 2, x = 9", output: "1 → 2", why: "No 9: unchanged." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵"],
  starter: `def delete_value(head: ListNode | None, x: int) -> ListNode | None:
    # Remove the first node with value x and return the head.
    pass
`,
  judge: {
    mode: "exact",
    fn: "delete_value",
    complexity: "O(n)",
    convert: "list",
    reference: `def delete_value(head: ListNode | None, x: int) -> ListNode | None:
    dummy = ListNode(0, head)
    prev = dummy
    while prev.next is not None and prev.next.val != x:
        prev = prev.next
    if prev.next is not None:
        prev.next = prev.next.next
    return dummy.next
`,
    tests: [
      { args: "build_list([1, 2, 3, 2]), 2", visible: true, note: "example 1" },
      { args: "build_list([5, 6]), 5", visible: true, note: "example 2 – the head" },
      { args: "build_list([1, 2]), 9", visible: true, note: "example 3 – missing" },
      { args: "build_list([]), 1", note: "empty list" },
      { args: "build_list([4]), 4", note: "only node" },
      { args: "build_list([1, 2, 3]), 3", note: "the tail" },
      { args: "build_list([7, 7, 7]), 7", note: "all equal" },
      { gen: "args = (build_list(range(10**5)), 99999)", large: true, note: "100,000 nodes, x at the end" },
      { gen: "args = (build_list(range(10**5)), -1)", large: true, note: "100,000 nodes, x missing" },
    ],
  },
  hints: [
    "Walk with the node *before* the candidate so you can unlink it.",
    "With a dummy in front, look at `prev.next.val`; stop when it equals x or you run out of nodes.",
    "dummy = ListNode(0, head); prev = dummy\nwhile prev.next and prev.next.val != x: prev = prev.next\nif prev.next: prev.next = prev.next.next\nreturn dummy.next",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["Look one node ahead from a dummy node; unlink the first match."],
      code: `def delete_value(head: ListNode | None, x: int) -> ListNode | None:
    dummy = ListNode(0, head)
    prev = dummy
    while prev.next is not None and prev.next.val != x:
        prev = prev.next
    if prev.next is not None:
        prev.next = prev.next.next
    return dummy.next
`,
      time: "O(n)",
      space: "O(1)",
      why: "One pass, no special case for the head.",
    },
  ],
  vizInput: "build_list([1, 2, 3, 2]), 2",
};

export default content;
