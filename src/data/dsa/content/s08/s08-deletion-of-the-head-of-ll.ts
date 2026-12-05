import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-deletion-of-the-head-of-ll",
  story: "The first customer in line is served and leaves. Who's at the front now?",
  task: [
    "Delete the head of a non-empty singly linked list and return the new head (`None` if the list becomes empty).",
  ],
  examples: [
    { input: "head = 1 → 2 → 3", output: "2 → 3", why: "2 becomes the head." },
    { input: "head = 7", output: "None", why: "The list becomes empty." },
    { input: "head = 4 → 4", output: "4", why: "Only the first 4 goes." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵"],
  starter: `def delete_head(head: ListNode) -> ListNode | None:
    # Remove the first node and return the new head.
    pass
`,
  judge: {
    mode: "exact",
    fn: "delete_head",
    complexity: "O(1)",
    convert: "list",
    reference: `def delete_head(head: ListNode) -> ListNode | None:
    return head.next
`,
    tests: [
      { args: "build_list([1, 2, 3])", visible: true, note: "example 1" },
      { args: "build_list([7])", visible: true, note: "example 2 – one node" },
      { args: "build_list([4, 4])", visible: true, note: "example 3" },
      { args: "build_list([0, 1])", note: "two nodes" },
      { args: "build_list([-1, -2, -3, -4])", note: "negatives" },
      { args: "build_list(range(10))", note: "ten nodes" },
      { args: "build_list([5, 6])", note: "two nodes again" },
      { gen: "args = (build_list(range(10**5)),)", large: true, note: "100,000 nodes" },
    ],
  },
  hints: [
    "Which node becomes the head?",
    "The second node, `head.next`. Nothing else has to change.",
    "return head.next",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["Return `head.next`. The old head is no longer referenced, so Python frees it."],
      code: `def delete_head(head: ListNode) -> ListNode | None:
    return head.next
`,
      time: "O(1)",
      space: "O(1)",
      why: "No walking at all.",
    },
  ],
  vizInput: "build_list([1, 2, 3])",
};

export default content;
