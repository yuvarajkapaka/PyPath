import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-add-two-numbers-in-linked-list",
  story: "An old adding machine stores numbers digit by digit, ones digit first. Add two of them.",
  task: [
    "Two non-negative numbers are stored as linked lists of digits in **reverse order** (the head is the ones digit). Return their sum as a linked list in the same format.",
  ],
  examples: [
    { input: "l1 = 2 → 4 → 3, l2 = 5 → 6 → 4", output: "7 → 0 → 8", why: "342 + 465 = 807, stored as 7 → 0 → 8." },
    { input: "l1 = 0, l2 = 0", output: "0", why: "0." },
    { input: "l1 = 9 → 9 → 9, l2 = 1", output: "0 → 0 → 0 → 1", why: "999 + 1 = 1000: the carry adds a digit." },
  ],
  constraints: ["1 ≤ length of each list ≤ 10⁵", "no leading zeros except the number 0"],
  starter: `def add_two_numbers(l1: ListNode, l2: ListNode) -> ListNode:
    # Add two reversed-digit numbers and return the reversed-digit sum.
    pass
`,
  judge: {
    mode: "exact",
    fn: "add_two_numbers",
    complexity: "O(max(m, n))",
    convert: "list",
    reference: `def add_two_numbers(l1: ListNode, l2: ListNode) -> ListNode:
    dummy = tail = ListNode(0)
    carry = 0
    while l1 is not None or l2 is not None or carry:
        total = carry
        if l1 is not None:
            total += l1.val
            l1 = l1.next
        if l2 is not None:
            total += l2.val
            l2 = l2.next
        carry, digit = divmod(total, 10)
        tail.next = ListNode(digit)
        tail = tail.next
    return dummy.next
`,
    tests: [
      { args: "build_list([2, 4, 3]), build_list([5, 6, 4])", visible: true, note: "example 1" },
      { args: "build_list([0]), build_list([0])", visible: true, note: "example 2" },
      { args: "build_list([9, 9, 9]), build_list([1])", visible: true, note: "example 3 – carry grows the number" },
      { args: "build_list([1, 8]), build_list([0])", note: "adding zero" },
      { args: "build_list([5]), build_list([5])", note: "5 + 5 = 10" },
      { args: "build_list([9, 9, 9, 9, 9, 9, 9]), build_list([9, 9, 9, 9])", note: "different lengths" },
      { args: "build_list([1]), build_list([9, 9])", note: "short plus long" },
      { gen: "args = (build_list([random.randint(0, 9) for _ in range(10**5 - 1)] + [1]), build_list([random.randint(0, 9) for _ in range(10**5 - 1)] + [1]))", large: true, note: "two 100,000-digit numbers" },
      { gen: "args = (build_list([9] * 10**5), build_list([1]))", large: true, note: "100,000 nines plus one" },
    ],
  },
  hints: [
    "Do what you'd do on paper: add column by column from the ones digit, carrying 1 when needed. The lists already start at the ones digit.",
    "Walk both lists together; missing digits count as 0. Keep going while either list has nodes **or** there's a carry. Build the answer behind a dummy node.",
    "dummy = tail = ListNode(0); carry = 0\nwhile l1 or l2 or carry:\n    total = carry + (l1.val if l1) + (l2.val if l2)\n    carry, digit = divmod(total, 10)\n    tail.next = ListNode(digit); tail = tail.next\n    advance l1, l2\nreturn dummy.next",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["**Grade-school addition along both lists.** One pass, digit by digit, carrying as you go. The `or carry` in the loop condition creates the extra leading digit (999 + 1)."],
      code: `def add_two_numbers(l1: ListNode, l2: ListNode) -> ListNode:
    dummy = tail = ListNode(0)
    carry = 0
    while l1 is not None or l2 is not None or carry:
        total = carry
        if l1 is not None:
            total += l1.val
            l1 = l1.next
        if l2 is not None:
            total += l2.val
            l2 = l2.next
        carry, digit = divmod(total, 10)
        tail.next = ListNode(digit)
        tail = tail.next
    return dummy.next
`,
      time: "O(max(m, n))",
      space: "O(1) besides the answer",
      why: "Linear, and it never needs a number bigger than 19.",
    },
  ],
  vizInput: "build_list([2, 4, 3]), build_list([5, 6, 4])",
};

export default content;
