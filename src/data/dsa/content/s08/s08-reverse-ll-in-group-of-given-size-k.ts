import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-reverse-ll-in-group-of-given-size-k",
  story: "A bus loads passengers in groups of k; each group boards in reverse order of arrival. Stragglers at the end board in their original order.",
  task: [
    "Reverse the nodes of the list `k` at a time and return the head. If the number of nodes left at the end is less than `k`, leave them as they are. Move nodes, don't just swap values.",
  ],
  examples: [
    { input: "head = 1 → 2 → 3 → 4 → 5, k = 2", output: "2 → 1 → 4 → 3 → 5", why: "2 → 1 → 4 → 3 → 5." },
    { input: "k = 3", output: "3 → 2 → 1 → 4 → 5", why: "3 → 2 → 1 → 4 → 5." },
    { input: "k = 1", output: "1 → 2", why: "Unchanged." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵", "1 ≤ k ≤ max(1, n)"],
  starter: `def reverse_k_group(head: ListNode | None, k: int) -> ListNode | None:
    # Reverse each full group of k nodes; leave a short tail as is.
    pass
`,
  judge: {
    mode: "exact",
    fn: "reverse_k_group",
    complexity: "O(n)",
    convert: "list",
    reference: `def reverse_k_group(head: ListNode | None, k: int) -> ListNode | None:
    dummy = ListNode(0, head)
    group_prev = dummy
    while True:
        kth = group_prev
        for _ in range(k):
            kth = kth.next
            if kth is None:
                return dummy.next
        group_next = kth.next
        prev, cur = group_next, group_prev.next
        while cur is not group_next:
            cur.next, prev, cur = prev, cur, cur.next
        first = group_prev.next
        group_prev.next = kth
        group_prev = first
`,
    tests: [
      { args: "build_list([1, 2, 3, 4, 5]), 2", visible: true, note: "example 1" },
      { args: "build_list([1, 2, 3, 4, 5]), 3", visible: true, note: "example 2" },
      { args: "build_list([1, 2]), 1", visible: true, note: "example 3 – k = 1" },
      { args: "build_list([]), 1", note: "empty" },
      { args: "build_list([1, 2, 3]), 3", note: "exactly one group" },
      { args: "build_list([1, 2, 3, 4]), 4", note: "whole list" },
      { args: "build_list(range(10)), 4", note: "two groups and a tail" },
      { args: "build_list([1, 2]), 2", note: "two nodes" },
      { gen: "args = (build_list(range(10**5)), 7)", large: true, note: "100,000 nodes, k = 7" },
      { gen: "args = (build_list(range(10**5)), 10**5)", large: true, note: "100,000 nodes, one big group" },
    ],
  },
  hints: [
    "Handle one group at a time: check that k nodes remain, reverse them, and reconnect both ends.",
    "Keep `group_prev` (the node before the group). Find the k-th node; if it doesn't exist, stop. Reverse the group with the usual three pointers, starting `prev` at the node *after* the group so the reversed group links on.",
    "group_prev = dummy\nloop:\n    kth = k steps from group_prev (stop if None)\n    group_next = kth.next\n    reverse nodes from group_prev.next up to kth, with prev starting at group_next\n    first = group_prev.next; group_prev.next = kth; group_prev = first",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Copy the values to a Python list, reverse each full chunk of k, and write the values back."],
      code: `def reverse_k_group(head: ListNode | None, k: int) -> ListNode | None:
    vals = []
    cur = head
    while cur is not None:
        vals.append(cur.val)
        cur = cur.next
    for i in range(0, len(vals) - len(vals) % k, k):
        vals[i:i + k] = vals[i:i + k][::-1]
    cur = head
    for v in vals:
        cur.val = v
        cur = cur.next
    return head
`,
      time: "O(n)",
      space: "O(n)",
      why: "Correct output, but it swaps values instead of nodes and uses O(n) memory.",
    },
    {
      name: "Optimal",
      idea: ["**Reverse group by group, in place.** For each full group, reverse its links (with the node after the group as the starting `prev`), then attach the group's new first node to the previous part. The group's old first node becomes the next `group_prev`."],
      code: `def reverse_k_group(head: ListNode | None, k: int) -> ListNode | None:
    dummy = ListNode(0, head)
    group_prev = dummy
    while True:
        kth = group_prev
        for _ in range(k):
            kth = kth.next
            if kth is None:
                return dummy.next
        group_next = kth.next
        prev, cur = group_next, group_prev.next
        while cur is not group_next:
            cur.next, prev, cur = prev, cur, cur.next
        first = group_prev.next
        group_prev.next = kth
        group_prev = first
`,
      time: "O(n)",
      space: "O(1)",
      why: "Each node is visited about twice, and no extra memory or recursion is used.",
    },
  ],
  vizInput: "build_list([1, 2, 3, 4, 5]), 2",
};

export default content;
