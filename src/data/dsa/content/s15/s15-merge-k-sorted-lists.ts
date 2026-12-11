import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s15-merge-k-sorted-lists",
  story: "Several queues at a ticket counter each sorted by arrival time. Merge them into one line in time order.",
  task: [
    "You get a list of `k` sorted linked lists. Merge them into one sorted linked list and return its head.",
  ],
  examples: [
    { input: "lists = [1 → 4 → 5, 1 → 3 → 4, 2 → 6]", output: "1 → 1 → 2 → 3 → 4 → 4 → 5 → 6", why: "Always take the smallest head." },
    { input: "lists = []", output: "None", why: "Nothing to merge." },
    { input: "lists = [None, 0]", output: "0", why: "Empty lists are skipped." },
  ],
  constraints: ["0 ≤ k ≤ 10⁴", "total nodes ≤ 10⁵", "each list is sorted"],
  starter: `def merge_k_lists(lists: list[ListNode | None]) -> ListNode | None:
    # Merge the k sorted lists into one.
    pass
`,
  judge: {
    mode: "exact",
    fn: "merge_k_lists",
    complexity: "O(N log k)",
    convert: "list",
    reference: `def merge_k_lists(lists: list[ListNode | None]) -> ListNode | None:
    heap = [(node.val, i, node) for i, node in enumerate(lists) if node is not None]
    heapq.heapify(heap)  # i breaks ties so nodes are never compared
    dummy = tail = ListNode(0)
    while heap:
        val, i, node = heapq.heappop(heap)
        tail.next = node
        tail = node
        if node.next is not None:
            heapq.heappush(heap, (node.next.val, i, node.next))
    tail.next = None
    return dummy.next
`,
    tests: [
      { args: "[build_list([1, 4, 5]), build_list([1, 3, 4]), build_list([2, 6])]", visible: true, note: "example 1" },
      { args: "[]", visible: true, note: "example 2 – no lists" },
      { args: "[build_list([]), build_list([0])]", visible: true, note: "example 3" },
      { args: "[build_list([1, 2, 3])]", note: "one list" },
      { args: "[build_list([]), build_list([])]", note: "all empty" },
      { args: "[build_list([5]), build_list([1]), build_list([3])]", note: "single nodes" },
      { args: "[build_list([-2, -1]), build_list([-3, 0, 4])]", note: "negatives" },
      { args: "[build_list([1, 1]), build_list([1, 1])]", note: "all equal" },
      { gen: "args = ([build_list(sorted(random.randint(0, 10**9) for _ in range(10))) for _ in range(10**4)],)", large: true, note: "10,000 lists of 10 nodes" },
      { gen: "args = ([build_list(range(i, 10**5, 2)) for i in range(2)],)", large: true, note: "two lists of 50,000 nodes" },
      { gen: "args = ([build_list([i]) for i in range(10**4, 0, -1)],)", large: true, note: "10,000 one-node lists" },
    ],
  },
  hints: [
    "With two lists you compare two heads. With k lists, how do you find the smallest head quickly?",
    "Put every list's head in a min-heap (with the list index as a tie-breaker). Pop the smallest, attach it, and push that node's `next`.",
    "heap = [(head.val, i, head) for each non-empty list]\nwhile heap:\n    val, i, node = pop\n    attach node\n    if node.next: push (node.next.val, i, node.next)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Merge the lists one at a time into a growing result."],
      code: `def merge_k_lists(lists: list[ListNode | None]) -> ListNode | None:
    def merge(a, b):
        dummy = tail = ListNode(0)
        while a and b:
            if a.val <= b.val:
                tail.next, a = a, a.next
            else:
                tail.next, b = b, b.next
            tail = tail.next
        tail.next = a or b
        return dummy.next

    result = None
    for head in lists:
        result = merge(result, head)
    return result
`,
      time: "O(N · k)",
      space: "O(1)",
      why: "The growing result is walked again for every list.",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["**Divide and conquer.** Merge the lists in pairs, then the pairs in pairs, like merge sort."],
      code: `def merge_k_lists(lists: list[ListNode | None]) -> ListNode | None:
    def merge(a, b):
        dummy = tail = ListNode(0)
        while a and b:
            if a.val <= b.val:
                tail.next, a = a, a.next
            else:
                tail.next, b = b, b.next
            tail = tail.next
        tail.next = a or b
        return dummy.next

    if not lists:
        return None
    while len(lists) > 1:
        lists = [merge(lists[i], lists[i + 1] if i + 1 < len(lists) else None) for i in range(0, len(lists), 2)]
    return lists[0]
`,
      time: "O(N log k)",
      space: "O(k)",
      why: "Same complexity as the heap, no heap needed.",
    },
    {
      name: "Optimal",
      idea: ["**Min-heap of the k heads.** The heap always holds at most one node per list."],
      code: `def merge_k_lists(lists: list[ListNode | None]) -> ListNode | None:
    heap = [(node.val, i, node) for i, node in enumerate(lists) if node is not None]
    heapq.heapify(heap)  # i breaks ties so nodes are never compared
    dummy = tail = ListNode(0)
    while heap:
        val, i, node = heapq.heappop(heap)
        tail.next = node
        tail = node
        if node.next is not None:
            heapq.heappush(heap, (node.next.val, i, node.next))
    tail.next = None
    return dummy.next
`,
      time: "O(N log k)",
      space: "O(k)",
      why: "The standard answer, and the same idea as external merge sort.",
    },
  ],
  vizInput: "[build_list([1, 4, 5]), build_list([1, 3, 4]), build_list([2, 6])]",
};

export default content;
