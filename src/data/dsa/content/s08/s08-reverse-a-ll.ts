import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-reverse-a-ll",
  story: "Reversing a train: every coupling now points the other way, and the last carriage leads.",
  task: [
    "Reverse a singly linked list and return the new head.",
  ],
  examples: [
    { input: "head = 1 → 2 → 3 → 4 → 5", output: "5 → 4 → 3 → 2 → 1", why: "5 → 4 → 3 → 2 → 1." },
    { input: "head = 1 → 2", output: "2 → 1", why: "2 → 1." },
    { input: "head = None", output: "None", why: "Still empty." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵"],
  starter: `def reverse_list(head: ListNode | None) -> ListNode | None:
    # Reverse the list and return the new head.
    pass
`,
  judge: {
    mode: "exact",
    fn: "reverse_list",
    complexity: "O(n)",
    convert: "list",
    reference: `def reverse_list(head: ListNode | None) -> ListNode | None:
    prev = None
    cur = head
    while cur is not None:
        nxt = cur.next
        cur.next = prev
        prev = cur
        cur = nxt
    return prev
`,
    tests: [
      { args: "build_list([1, 2, 3, 4, 5])", visible: true, note: "example 1" },
      { args: "build_list([1, 2])", visible: true, note: "example 2" },
      { args: "build_list([])", visible: true, note: "example 3 – empty" },
      { args: "build_list([7])", note: "one node" },
      { args: "build_list([3, 3, 3])", note: "equal values" },
      { args: "build_list([-1, 0, 1])", note: "negatives" },
      { args: "build_list(range(20))", note: "twenty nodes" },
      { gen: "args = (build_list([random.randint(0, 10**6) for _ in range(10**5)]),)", large: true, note: "100,000 nodes" },
    ],
  },
  hints: [
    "Every `next` arrow has to point backwards. What do you lose when you flip one?",
    "Walk with three pointers: `prev` (the reversed part), `cur`, and `nxt` (saved before you overwrite `cur.next`). Flip, then step all three forward.",
    "prev, cur = None, head\nwhile cur:\n    nxt = cur.next\n    cur.next = prev\n    prev, cur = cur, nxt\nreturn prev",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Push the values onto a stack, then walk again writing them back in reverse order."],
      code: `def reverse_list(head: ListNode | None) -> ListNode | None:
    stack = []
    cur = head
    while cur is not None:
        stack.append(cur.val)
        cur = cur.next
    cur = head
    while cur is not None:
        cur.val = stack.pop()
        cur = cur.next
    return head
`,
      time: "O(n)",
      space: "O(n)",
      why: "Easy, but uses O(n) memory and rewrites values instead of reversing links.",
    },
    {
      name: "Optimal",
      idea: ["**Iterative three-pointer reversal.** Save `cur.next`, point `cur.next` back at `prev`, then advance. `prev` ends as the new head.", "A recursive version (`rest = reverse(head.next); head.next.next = head; head.next = None`) is elegant, but 100,000 nodes would blow Python's recursion limit."],
      code: `def reverse_list(head: ListNode | None) -> ListNode | None:
    prev = None
    cur = head
    while cur is not None:
        nxt = cur.next
        cur.next = prev
        prev = cur
        cur = nxt
    return prev
`,
      time: "O(n)",
      space: "O(1)",
      why: "Probably the most important linked-list technique: it shows up inside palindrome checks, k-group reversal and more.",
    },
  ],
  vizInput: "build_list([1, 2, 3, 4, 5])",
};

export default content;
