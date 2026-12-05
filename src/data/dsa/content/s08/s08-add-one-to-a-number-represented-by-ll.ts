import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-add-one-to-a-number-represented-by-ll",
  story: "An odometer stored digit by digit, most significant first, ticks up by one.",
  task: [
    "A non-negative number is stored as a linked list of digits, **most significant digit first**. Add 1 to it and return the head of the result.",
  ],
  examples: [
    { input: "head = 1 → 2 → 3", output: "1 → 2 → 4", why: "123 + 1 = 124." },
    { input: "head = 9 → 9", output: "1 → 0 → 0", why: "99 + 1 = 100: a new leading digit." },
    { input: "head = 0", output: "1", why: "1." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "no leading zeros except the number 0"],
  starter: `def add_one(head: ListNode) -> ListNode:
    # Add 1 to the number (most significant digit first).
    pass
`,
  judge: {
    mode: "exact",
    fn: "add_one",
    complexity: "O(n)",
    convert: "list",
    reference: `def add_one(head: ListNode) -> ListNode:
    last_not_nine = None
    cur = head
    while cur is not None:
        if cur.val != 9:
            last_not_nine = cur
        cur = cur.next
    if last_not_nine is None:
        head = ListNode(0, head)
        last_not_nine = head
    last_not_nine.val += 1
    cur = last_not_nine.next
    while cur is not None:
        cur.val = 0
        cur = cur.next
    return head
`,
    tests: [
      { args: "build_list([1, 2, 3])", visible: true, note: "example 1" },
      { args: "build_list([9, 9])", visible: true, note: "example 2 – all nines" },
      { args: "build_list([0])", visible: true, note: "example 3" },
      { args: "build_list([9])", note: "one nine" },
      { args: "build_list([1, 9, 9])", note: "carry through two digits" },
      { args: "build_list([1, 9, 8])", note: "no carry" },
      { args: "build_list([2, 9, 0, 9])", note: "a nine before the end" },
      { gen: "args = (build_list([9] * 10**5),)", large: true, note: "100,000 nines" },
      { gen: "args = (build_list([random.randint(1, 9)] + [random.randint(0, 9) for _ in range(10**5 - 1)]),)", large: true, note: "a 100,000-digit number" },
    ],
  },
  hints: [
    "The +1 starts at the **last** digit, but the list starts at the first. Where does a carry stop?",
    "The carry stops at the **last digit that isn't 9**: that digit goes up by one and every digit after it becomes 0. If every digit is 9, add a new leading 1.",
    "last = None\nfor each node: if node.val != 9: last = node\nif last is None: head = ListNode(0, head); last = head\nlast.val += 1\nset every node after last to 0\nreturn head",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["**Reverse twice.** Reverse the list, add 1 with a carry from the (new) head, then reverse back."],
      code: `def add_one(head: ListNode) -> ListNode:
    def reverse(node: ListNode | None) -> ListNode | None:
        prev = None
        while node is not None:
            node.next, prev, node = prev, node, node.next
        return prev

    head = reverse(head)
    cur, carry = head, 1
    while cur is not None and carry:
        cur.val += carry
        carry, cur.val = divmod(cur.val, 10)
        if carry and cur.next is None:
            cur.next = ListNode(0)
        cur = cur.next
    return reverse(head)
`,
      time: "O(n)",
      space: "O(1)",
      why: "A solid answer that reuses list reversal.",
    },
    {
      name: "Optimal",
      idea: ["**Find the last non-9 digit.** Everything after it is a run of 9s that turns into 0s; it gains 1. No reversal needed, and no recursion (which could hit Python's depth limit on 100,000 digits)."],
      code: `def add_one(head: ListNode) -> ListNode:
    last_not_nine = None
    cur = head
    while cur is not None:
        if cur.val != 9:
            last_not_nine = cur
        cur = cur.next
    if last_not_nine is None:
        head = ListNode(0, head)
        last_not_nine = head
    last_not_nine.val += 1
    cur = last_not_nine.next
    while cur is not None:
        cur.val = 0
        cur = cur.next
    return head
`,
      time: "O(n)",
      space: "O(1)",
      why: "Two simple passes, and the list is never rearranged.",
    },
  ],
  vizInput: "build_list([1, 9, 9])",
};

export default content;
