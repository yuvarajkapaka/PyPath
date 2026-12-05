import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-remove-nth-node-from-the-back-of-the-ll",
  story: "'Cancel the booking three from the end' when you can only read the list from the front.",
  task: [
    "Remove the `n`-th node **from the end** of the list and return the head. `n` is between 1 and the length.",
  ],
  examples: [
    { input: "head = 1 → 2 → 3 → 4 → 5, n = 2", output: "1 → 2 → 3 → 5", why: "4 is second from the end." },
    { input: "head = 1, n = 1", output: "None", why: "Empty." },
    { input: "head = 1 → 2, n = 2", output: "2", why: "The head goes." },
  ],
  constraints: ["1 ≤ n ≤ length ≤ 10⁵"],
  starter: `def remove_nth_from_end(head: ListNode, n: int) -> ListNode | None:
    # Remove the n-th node from the end and return the head.
    pass
`,
  judge: {
    mode: "exact",
    fn: "remove_nth_from_end",
    complexity: "O(length)",
    convert: "list",
    reference: `def remove_nth_from_end(head: ListNode, n: int) -> ListNode | None:
    dummy = ListNode(0, head)
    fast = slow = dummy
    for _ in range(n):
        fast = fast.next
    while fast.next is not None:
        fast = fast.next
        slow = slow.next
    slow.next = slow.next.next
    return dummy.next
`,
    tests: [
      { args: "build_list([1, 2, 3, 4, 5]), 2", visible: true, note: "example 1" },
      { args: "build_list([1]), 1", visible: true, note: "example 2" },
      { args: "build_list([1, 2]), 2", visible: true, note: "example 3 – the head" },
      { args: "build_list([1, 2]), 1", note: "the tail" },
      { args: "build_list([1, 2, 3]), 3", note: "head of three" },
      { args: "build_list([7, 7, 7, 7]), 2", note: "equal values" },
      { args: "build_list(range(10)), 5", note: "middle of ten" },
      { gen: "args = (build_list(range(10**5)), 1)", large: true, note: "100,000 nodes, the tail" },
      { gen: "args = (build_list(range(10**5)), 10**5)", large: true, note: "100,000 nodes, the head" },
    ],
  },
  hints: [
    "Counting the length first, then walking to position length − n, takes two passes. Can one pass do it?",
    "Two pointers with a gap: move `fast` n steps ahead, then move both until `fast` is on the last node. `slow` is then just before the node to delete. Start both at a dummy so deleting the head works.",
    "dummy = ListNode(0, head); fast = slow = dummy\nrepeat n times: fast = fast.next\nwhile fast.next: fast = fast.next; slow = slow.next\nslow.next = slow.next.next\nreturn dummy.next",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Count the nodes, then walk to the one before position length − n + 1 and unlink."],
      code: `def remove_nth_from_end(head: ListNode, n: int) -> ListNode | None:
    length = 0
    cur = head
    while cur is not None:
        length += 1
        cur = cur.next
    dummy = ListNode(0, head)
    prev = dummy
    for _ in range(length - n):
        prev = prev.next
    prev.next = prev.next.next
    return dummy.next
`,
      time: "O(length), two passes",
      space: "O(1)",
      why: "Perfectly fine; the interview follow-up asks for one pass.",
    },
    {
      name: "Optimal",
      idea: ["**Fixed-gap two pointers.** With `fast` exactly n nodes ahead of `slow`, when `fast` reaches the end, `slow` is n nodes from the end, right where you need it."],
      code: `def remove_nth_from_end(head: ListNode, n: int) -> ListNode | None:
    dummy = ListNode(0, head)
    fast = slow = dummy
    for _ in range(n):
        fast = fast.next
    while fast.next is not None:
        fast = fast.next
        slow = slow.next
    slow.next = slow.next.next
    return dummy.next
`,
      time: "O(length), one pass",
      space: "O(1)",
      why: "A pattern you'll reuse: two pointers moving at the same speed, a fixed distance apart.",
    },
  ],
  vizInput: "build_list([1, 2, 3, 4, 5]), 2",
};

export default content;
