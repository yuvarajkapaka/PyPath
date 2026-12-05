import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-merge-two-sorted-lists",
  story: "Two sorted stacks of exam papers merge into one sorted pile.",
  task: [
    "Merge two sorted linked lists into one sorted list by relinking their nodes, and return its head.",
  ],
  examples: [
    { input: "a = 1 → 2 → 4, b = 1 → 3 → 4", output: "1 → 1 → 2 → 3 → 4 → 4", why: "1 → 1 → 2 → 3 → 4 → 4." },
    { input: "both empty", output: "None", why: "Empty." },
    { input: "a empty", output: "0", why: "0." },
  ],
  constraints: ["0 ≤ lengths ≤ 10⁵", "both sorted"],
  starter: `def merge_two_lists(a: ListNode | None, b: ListNode | None) -> ListNode | None:
    # Merge two sorted lists into one sorted list.
    pass
`,
  judge: {
    mode: "exact",
    fn: "merge_two_lists",
    complexity: "O(m + n)",
    convert: "list",
    reference: `def merge_two_lists(a: ListNode | None, b: ListNode | None) -> ListNode | None:
    dummy = tail = ListNode(0)
    while a is not None and b is not None:
        if a.val <= b.val:
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a if a is not None else b
    return dummy.next
`,
    tests: [
      { args: "build_list([1, 2, 4]), build_list([1, 3, 4])", visible: true, note: "example 1" },
      { args: "build_list([]), build_list([])", visible: true, note: "example 2 – both empty" },
      { args: "build_list([]), build_list([0])", visible: true, note: "example 3" },
      { args: "build_list([5]), build_list([1, 2, 3])", note: "one list entirely after" },
      { args: "build_list([1, 1]), build_list([1])", note: "all equal" },
      { args: "build_list([-3, 0, 7]), build_list([-5, 8])", note: "negatives" },
      { args: "build_list([1, 3, 5, 7]), build_list([2, 4, 6, 8])", note: "perfect interleave" },
      { gen: "args = (build_list(sorted(random.randint(0, 10**6) for _ in range(10**5))), build_list(sorted(random.randint(0, 10**6) for _ in range(10**5))))", large: true, note: "two lists of 100,000" },
    ],
  },
  hints: [
    "Repeatedly take the smaller of the two front nodes.",
    "Build the result behind a dummy node with a `tail` pointer. When one list runs out, attach the rest of the other in one step.",
    "dummy = tail = ListNode(0)\nwhile a and b:\n    take the smaller front node onto tail; advance that list; tail = tail.next\ntail.next = a or b\nreturn dummy.next",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Collect all values, sort them, and build a new list."],
      code: `def merge_two_lists(a: ListNode | None, b: ListNode | None) -> ListNode | None:
    vals = []
    for head in (a, b):
        while head is not None:
            vals.append(head.val)
            head = head.next
    return build_list(sorted(vals))
`,
      time: "O((m + n) log(m + n))",
      space: "O(m + n)",
      why: "Ignores that the inputs are already sorted.",
    },
    {
      name: "Optimal",
      idea: ["**Two-pointer merge with a dummy head.** Each step attaches the smaller front node, and the leftover tail is attached in one go. No new nodes are created."],
      code: `def merge_two_lists(a: ListNode | None, b: ListNode | None) -> ListNode | None:
    dummy = tail = ListNode(0)
    while a is not None and b is not None:
        if a.val <= b.val:
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a if a is not None else b
    return dummy.next
`,
      time: "O(m + n)",
      space: "O(1)",
      why: "The merge step of merge sort, and the base of merging k lists and sorting a linked list.",
    },
  ],
  vizInput: "build_list([1, 2, 4]), build_list([1, 3, 4])",
};

export default content;
