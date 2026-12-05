import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-deletion-of-the-kth-element-of-linked-list",
  story: "Seat k on a bus is freed: everyone behind stays put, the link just skips it.",
  task: [
    "Delete the `k`-th node (1-based) of a singly linked list and return the head. `k` is between 1 and the length.",
  ],
  examples: [
    { input: "head = 1 → 2 → 3 → 4, k = 3", output: "1 → 2 → 4", why: "3 is removed." },
    { input: "head = 1 → 2, k = 1", output: "2", why: "Removing the head." },
    { input: "head = 5, k = 1", output: "None", why: "The list empties." },
  ],
  constraints: ["1 ≤ k ≤ n ≤ 10⁵"],
  starter: `def delete_kth(head: ListNode, k: int) -> ListNode | None:
    # Remove the k-th node (1-based) and return the head.
    pass
`,
  judge: {
    mode: "exact",
    fn: "delete_kth",
    complexity: "O(k)",
    convert: "list",
    reference: `def delete_kth(head: ListNode, k: int) -> ListNode | None:
    dummy = ListNode(0, head)
    prev = dummy
    for _ in range(k - 1):
        prev = prev.next
    prev.next = prev.next.next
    return dummy.next
`,
    tests: [
      { args: "build_list([1, 2, 3, 4]), 3", visible: true, note: "example 1" },
      { args: "build_list([1, 2]), 1", visible: true, note: "example 2 – the head" },
      { args: "build_list([5]), 1", visible: true, note: "example 3" },
      { args: "build_list([1, 2, 3]), 3", note: "the tail" },
      { args: "build_list([1, 2, 3]), 2", note: "the middle" },
      { args: "build_list([8, 8, 8]), 2", note: "equal values" },
      { args: "build_list(range(10)), 10", note: "last of ten" },
      { gen: "args = (build_list(range(10**5)), 99999)", large: true, note: "100,000 nodes, near the end" },
    ],
  },
  hints: [
    "You need the node before position k.",
    "Put a dummy node in front of the head; then walk k − 1 steps from it and skip the next node. That also covers k = 1.",
    "dummy = ListNode(0, head); prev = dummy\nrepeat k - 1 times: prev = prev.next\nprev.next = prev.next.next\nreturn dummy.next",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["Walk k − 1 steps from a dummy node, then unlink the next node. The dummy means deleting the head needs no special case."],
      code: `def delete_kth(head: ListNode, k: int) -> ListNode | None:
    dummy = ListNode(0, head)
    prev = dummy
    for _ in range(k - 1):
        prev = prev.next
    prev.next = prev.next.next
    return dummy.next
`,
      time: "O(k)",
      space: "O(1)",
      why: "Stops as soon as it reaches position k.",
    },
  ],
  vizInput: "build_list([1, 2, 3, 4]), 3",
};

export default content;
