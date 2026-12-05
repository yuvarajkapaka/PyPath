import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-rotate-a-ll",
  story: "A carousel turns k places: the last horses come round to the front.",
  task: [
    "Rotate the list to the **right** by `k` places and return the new head. `k` may be larger than the length.",
  ],
  examples: [
    { input: "head = 1 → 2 → 3 → 4 → 5, k = 2", output: "4 → 5 → 1 → 2 → 3", why: "4 → 5 → 1 → 2 → 3." },
    { input: "k = 4 (= 1 after full turns)", output: "2 → 0 → 1", why: "2 → 0 → 1." },
    { input: "empty", output: "None", why: "Still empty." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵", "0 ≤ k ≤ 2 × 10⁹"],
  starter: `def rotate_right(head: ListNode | None, k: int) -> ListNode | None:
    # Rotate right by k places and return the new head.
    pass
`,
  judge: {
    mode: "exact",
    fn: "rotate_right",
    complexity: "O(n)",
    convert: "list",
    reference: `def rotate_right(head: ListNode | None, k: int) -> ListNode | None:
    if head is None:
        return None
    n, tail = 1, head
    while tail.next is not None:
        tail = tail.next
        n += 1
    k %= n
    if k == 0:
        return head
    new_tail = head
    for _ in range(n - k - 1):
        new_tail = new_tail.next
    new_head = new_tail.next
    new_tail.next = None
    tail.next = head
    return new_head
`,
    tests: [
      { args: "build_list([1, 2, 3, 4, 5]), 2", visible: true, note: "example 1" },
      { args: "build_list([0, 1, 2]), 4", visible: true, note: "example 2 – k bigger than n" },
      { args: "build_list([]), 3", visible: true, note: "example 3 – empty" },
      { args: "build_list([1]), 99", note: "one node" },
      { args: "build_list([1, 2]), 2", note: "a full turn" },
      { args: "build_list([1, 2, 3]), 0", note: "k = 0" },
      { args: "build_list([1, 2, 3]), 1", note: "one step" },
      { gen: "args = (build_list(range(10**5)), 2 * 10**9)", large: true, note: "100,000 nodes, huge k" },
      { gen: "args = (build_list(range(10**5)), 1)", large: true, note: "100,000 nodes, k = 1" },
    ],
  },
  hints: [
    "Rotating by n changes nothing. So only `k % n` matters.",
    "Find the length and the tail. The new tail is the node at position `n - k - 1`. Cut after it, and connect the old tail to the old head.",
    "count n and find tail\nk %= n; if k == 0: return head\nnew_tail = walk n - k - 1 steps\nnew_head = new_tail.next; new_tail.next = None\ntail.next = head\nreturn new_head",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Rotate one step at a time, k times: move the last node to the front."],
      code: `def rotate_right(head: ListNode | None, k: int) -> ListNode | None:
    if head is None or head.next is None:
        return head
    for _ in range(k):
        prev, cur = None, head
        while cur.next is not None:
            prev, cur = cur, cur.next
        prev.next = None
        cur.next = head
        head = cur
    return head
`,
      time: "O(n · k)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Length, then one cut.** Reduce k modulo n, find the new tail at position n − k − 1, cut there, and hook the old tail onto the old head (you could also close the list into a ring first and break it at the right place)."],
      code: `def rotate_right(head: ListNode | None, k: int) -> ListNode | None:
    if head is None:
        return None
    n, tail = 1, head
    while tail.next is not None:
        tail = tail.next
        n += 1
    k %= n
    if k == 0:
        return head
    new_tail = head
    for _ in range(n - k - 1):
        new_tail = new_tail.next
    new_head = new_tail.next
    new_tail.next = None
    tail.next = head
    return new_head
`,
      time: "O(n)",
      space: "O(1)",
      why: "Two walks, whatever k is.",
    },
  ],
  vizInput: "build_list([1, 2, 3, 4, 5]), 2",
};

export default content;
