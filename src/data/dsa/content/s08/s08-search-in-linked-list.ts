import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-search-in-linked-list",
  story: "Checking whether a station is on a train's route by reading the stops one after another.",
  task: [
    "Given the `head` of a singly linked list and a value `key`, return True if some node holds `key`, otherwise False.",
  ],
  examples: [
    { input: "head = 1 → 2 → 3 → 4, key = 3", output: "True", why: "The third node holds 3." },
    { input: "head = 7 → 7 → 9, key = 8", output: "False", why: "No node holds 8." },
    { input: "head = None, key = 1", output: "False", why: "An empty list holds nothing." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵"],
  starter: `def search_list(head: ListNode | None, key: int) -> bool:
    # Return True if key is in the list.
    pass
`,
  judge: {
    mode: "exact",
    fn: "search_list",
    complexity: "O(n)",
    reference: `def search_list(head: ListNode | None, key: int) -> bool:
    cur = head
    while cur is not None:
        if cur.val == key:
            return True
        cur = cur.next
    return False
`,
    tests: [
      { args: "build_list([1, 2, 3, 4]), 3", visible: true, note: "example 1" },
      { args: "build_list([7, 7, 9]), 8", visible: true, note: "example 2 – missing" },
      { args: "build_list([]), 1", visible: true, note: "example 3 – empty" },
      { args: "build_list([5]), 5", note: "one node, found" },
      { args: "build_list([5]), 6", note: "one node, missing" },
      { args: "build_list([1, 2, 3]), 1", note: "at the head" },
      { args: "build_list([1, 2, 3]), 3", note: "at the tail" },
      { args: "build_list([-4, 0, 4]), -4", note: "negative key" },
      { gen: "args = (build_list(range(10**5)), 10**5 - 1)", large: true, note: "100,000 nodes, key at the end" },
      { gen: "args = (build_list(range(10**5)), -1)", large: true, note: "100,000 nodes, key missing" },
    ],
  },
  hints: [
    "You can only move forward from the head. When can you stop early?",
    "Walk the list; return True the moment a node matches. If you fall off the end, return False.",
    "cur = head\nwhile cur:\n    if cur.val == key: return True\n    cur = cur.next\nreturn False",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Copy the values into a Python list, then use `in`."],
      code: `def search_list(head: ListNode | None, key: int) -> bool:
    values = []
    cur = head
    while cur is not None:
        values.append(cur.val)
        cur = cur.next
    return key in values
`,
      time: "O(n)",
      space: "O(n)",
      why: "Always walks the whole list and stores it.",
    },
    {
      name: "Optimal",
      idea: ["**Walk and stop at the first match.**"],
      code: `def search_list(head: ListNode | None, key: int) -> bool:
    cur = head
    while cur is not None:
        if cur.val == key:
            return True
        cur = cur.next
    return False
`,
      time: "O(n)",
      space: "O(1)",
      why: "Linked lists have no index, so a linear scan is the best possible.",
    },
  ],
  vizInput: "build_list([1, 2, 3, 4]), 3",
};

export default content;
