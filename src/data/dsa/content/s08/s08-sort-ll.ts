import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-sort-ll",
  story: "Putting a shuffled linked list of race times in order without copying it into an array.",
  task: [
    "Sort a linked list in ascending order and return its head. Aim for O(n log n) time.",
  ],
  examples: [
    { input: "head = 4 → 2 → 1 → 3", output: "1 → 2 → 3 → 4", why: "1 → 2 → 3 → 4." },
    { input: "head = -1 → 5 → 3 → 4 → 0", output: "-1 → 0 → 3 → 4 → 5", why: "-1 → 0 → 3 → 4 → 5." },
    { input: "empty", output: "None", why: "Empty." },
  ],
  constraints: ["0 ≤ n ≤ 5 × 10⁴"],
  starter: `def sort_list(head: ListNode | None) -> ListNode | None:
    # Return the list sorted ascending.
    pass
`,
  judge: {
    mode: "exact",
    fn: "sort_list",
    complexity: "O(n log n)",
    timeLimitMs: 3000,
    convert: "list",
    reference: `def sort_list(head: ListNode | None) -> ListNode | None:
    def merge(a: ListNode | None, b: ListNode | None) -> ListNode | None:
        dummy = tail = ListNode(0)
        while a is not None and b is not None:
            if a.val <= b.val:
                tail.next, a = a, a.next
            else:
                tail.next, b = b, b.next
            tail = tail.next
        tail.next = a if a is not None else b
        return dummy.next

    if head is None or head.next is None:
        return head
    slow, fast = head, head.next
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
    right = slow.next
    slow.next = None
    return merge(sort_list(head), sort_list(right))
`,
    tests: [
      { args: "build_list([4, 2, 1, 3])", visible: true, note: "example 1" },
      { args: "build_list([-1, 5, 3, 4, 0])", visible: true, note: "example 2" },
      { args: "build_list([])", visible: true, note: "example 3 – empty" },
      { args: "build_list([1])", note: "one node" },
      { args: "build_list([2, 1])", note: "two nodes" },
      { args: "build_list([3, 3, 1, 1])", note: "duplicates" },
      { args: "build_list(range(10))", note: "already sorted" },
      { gen: "args = (build_list([random.randint(-10**6, 10**6) for _ in range(5 * 10**4)]),)", large: true, note: "50,000 random values" },
      { gen: "args = (build_list(range(5 * 10**4, 0, -1)),)", large: true, note: "50,000 in reverse" },
    ],
  },
  hints: [
    "Which O(n log n) sort doesn't need random access? Think of what you just did with two sorted lists.",
    "**Merge sort:** split the list in half with slow/fast pointers, sort each half recursively, then merge the halves. The recursion is only log n deep.",
    "sort(head):\n    if head is None or head.next is None: return head\n    find the middle (slow/fast); cut the list there\n    return merge(sort(left), sort(right))",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Insertion sort on the list: take each node and insert it into a growing sorted list."],
      code: `def sort_list(head: ListNode | None) -> ListNode | None:
    dummy = ListNode(float("-inf"))
    cur = head
    while cur is not None:
        nxt = cur.next
        prev = dummy
        while prev.next is not None and prev.next.val <= cur.val:
            prev = prev.next
        cur.next = prev.next
        prev.next = cur
        cur = nxt
    return dummy.next
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["Copy values to a Python list, sort, write them back."],
      code: `def sort_list(head: ListNode | None) -> ListNode | None:
    vals = []
    cur = head
    while cur is not None:
        vals.append(cur.val)
        cur = cur.next
    vals.sort()
    cur = head
    for v in vals:
        cur.val = v
        cur = cur.next
    return head
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "Fast in practice, but it's not really sorting the list.",
    },
    {
      name: "Optimal",
      idea: ["**Merge sort on the list.** Finding the middle and merging are both O(n) and need no indexing, which makes merge sort the natural fit for linked lists.", "Recursion depth is only about log₂ n, about 16 for 50,000 nodes."],
      code: `def sort_list(head: ListNode | None) -> ListNode | None:
    def merge(a: ListNode | None, b: ListNode | None) -> ListNode | None:
        dummy = tail = ListNode(0)
        while a is not None and b is not None:
            if a.val <= b.val:
                tail.next, a = a, a.next
            else:
                tail.next, b = b, b.next
            tail = tail.next
        tail.next = a if a is not None else b
        return dummy.next

    if head is None or head.next is None:
        return head
    slow, fast = head, head.next
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
    right = slow.next
    slow.next = None
    return merge(sort_list(head), sort_list(right))
`,
      time: "O(n log n)",
      space: "O(log n) for the recursion",
      why: "Sorts the nodes themselves with no array.",
    },
  ],
  vizInput: "build_list([4, 2, 1, 3])",
};

export default content;
