import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-convert-array-to-doubly-linked-list",
  story: "Turning a printed itinerary into one you can step through forwards and backwards.",
  task: [
    "Given a list `arr`, build a doubly linked list of `DLLNode`s with the same values in order, and return its head (`None` for an empty list).",
    "Every `prev` pointer must be right: the judge checks them.",
  ],
  examples: [
    { input: "arr = [1, 2, 3]", output: "1 ⇄ 2 ⇄ 3", why: "1 ⇄ 2 ⇄ 3." },
    { input: "arr = []", output: "None", why: "No nodes." },
    { input: "arr = [7]", output: "7", why: "One node, both pointers None." },
  ],
  constraints: ["0 ≤ len(arr) ≤ 10⁵"],
  starter: `def array_to_dll(arr: list[int]) -> DLLNode | None:
    # Build a DLL from arr and return its head.
    pass
`,
  judge: {
    mode: "exact",
    fn: "array_to_dll",
    complexity: "O(n)",
    convert: "dll",
    reference: `def array_to_dll(arr: list[int]) -> DLLNode | None:
    head = prev = None
    for v in arr:
        node = DLLNode(v, None, prev)
        if prev is None:
            head = node
        else:
            prev.next = node
        prev = node
    return head
`,
    tests: [
      { args: "[1, 2, 3]", visible: true, note: "example 1" },
      { args: "[]", visible: true, note: "example 2 – empty" },
      { args: "[7]", visible: true, note: "example 3" },
      { args: "[4, 4]", note: "equal values" },
      { args: "[-1, 0, 1]", note: "negatives" },
      { args: "list(range(10))", note: "ten values" },
      { args: "[3, 1, 2]", note: "unsorted" },
      { gen: "args = (list(range(10**5)),)", large: true, note: "100,000 values" },
    ],
  },
  hints: [
    "Create nodes one at a time, remembering the previous node.",
    "Each new node gets `prev = previous node`, and the previous node's `next` becomes the new node. The first node is the head.",
    "head = prev = None\nfor v in arr:\n    node = DLLNode(v, None, prev)\n    if prev is None: head = node\n    else: prev.next = node\n    prev = node\nreturn head",
  ],
  approaches: [
    {
      name: "Optimal",
      idea: ["One pass that links each new node to the previous one in both directions."],
      code: `def array_to_dll(arr: list[int]) -> DLLNode | None:
    head = prev = None
    for v in arr:
        node = DLLNode(v, None, prev)
        if prev is None:
            head = node
        else:
            prev.next = node
        prev = node
    return head
`,
      time: "O(n)",
      space: "O(n) for the nodes",
      why: "Every value needs its node.",
    },
  ],
  vizInput: "[1, 2, 3]",
};

export default content;
