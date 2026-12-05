import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-flattening-of-ll",
  story: "Several sorted piles of index cards sit side by side; merge them into one sorted line.",
  task: [
    "Each node has a `next` pointer to the next **column** and a `child` pointer down its own column. Every column is sorted top to bottom.",
    "Flatten everything into **one sorted list linked by `next`** (set every `child` to `None`) and return its head. Inputs come from `build_flat(columns)`.",
  ],
  examples: [
    { input: "four sorted columns", output: "5 → 7 → 8 → 10 → 19 → 20 → 22 → 28 → 30 → 35 → 40 → 45 → 50", why: "5 → 7 → 8 → 10 → 19 → 20 → 22 → 28 → 30 → 35 → 40 → 45 → 50." },
    { input: "one column", output: "1 → 2 → 3", why: "1 → 2 → 3." },
    { input: "three one-node columns", output: "1 → 2 → 3", why: "1 → 2 → 3." },
  ],
  constraints: ["0 ≤ total nodes ≤ 10⁵", "each column sorted"],
  starter: `def flatten(head: ListNode | None) -> ListNode | None:
    # Return one sorted list (linked by next) of every node.
    pass
`,
  judge: {
    mode: "exact",
    fn: "flatten",
    complexity: "O(N log k)",
    convert: "list",
    setup: `def build_flat(columns):
    # columns: a list of sorted lists. Each column is a chain linked by \`child\`; the column heads are linked by \`next\`.
    heads = []
    for col in columns:
        head = None
        for v in reversed(col):
            node = ListNode(v)
            node.child = head
            head = node
        heads.append(head)
    for x, y in zip(heads, heads[1:]):
        x.next = y
    return heads[0] if heads else None
`,
    reference: `def flatten(head: ListNode | None) -> ListNode | None:
    import heapq
    heap = []
    col = head
    while col is not None:
        heap.append((col.val, id(col), col))
        col = col.next
    heapq.heapify(heap)
    dummy = tail = ListNode(0)
    while heap:
        _, _, node = heapq.heappop(heap)
        if node.child is not None:
            heapq.heappush(heap, (node.child.val, id(node.child), node.child))
        node.child = None
        tail.next = node
        tail = node
    tail.next = None
    return dummy.next
`,
    tests: [
      { args: "build_flat([[5, 7, 8, 30], [10, 20], [19, 22, 50], [28, 35, 40, 45]])", visible: true, note: "example 1" },
      { args: "build_flat([[1, 2, 3]])", visible: true, note: "example 2 – one column" },
      { args: "build_flat([[3], [1], [2]])", visible: true, note: "example 3" },
      { args: "build_flat([])", note: "nothing" },
      { args: "build_flat([[1], [1], [1]])", note: "equal values" },
      { args: "build_flat([[1, 4], [2, 5], [3, 6]])", note: "interleaved" },
      { args: "build_flat([[-5, 0], [-10, 10]])", note: "negatives" },
      { gen: "args = (build_flat([sorted(random.randint(0, 10**6) for _ in range(1000)) for _ in range(100)]),)", large: true, note: "100 columns of 1000" },
      { gen: "args = (build_flat([[i] for i in range(1, 15001)]),)", large: true, note: "15,000 single-node columns, increasing" },
    ],
  },
  hints: [
    "Merging two sorted chains is easy. How do you fold that over many columns?",
    "Option 1: merge the columns one after another (or from the right). Option 2: a min-heap of the current top of every column; repeatedly pop the smallest and push its `child`.",
    "heap = [(col.val, col) for every column head]\nwhile heap:\n    node = pop smallest\n    if node.child: push node.child\n    node.child = None; tail.next = node; tail = node\ntail.next = None",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Collect every value, sort, and build a fresh list."],
      code: `def flatten(head: ListNode | None) -> ListNode | None:
    vals = []
    col = head
    while col is not None:
        node = col
        while node is not None:
            vals.append(node.val)
            node = node.child
        col = col.next
    return build_list(sorted(vals))
`,
      time: "O(N log N)",
      space: "O(N)",
      why: "Easy, but builds new nodes instead of relinking.",
    },
    {
      name: "Better",
      idea: ["Merge columns one by one into a growing sorted list (merge two sorted lists, repeated)."],
      code: `def flatten(head: ListNode | None) -> ListNode | None:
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

    result = None
    col = head
    while col is not None:
        nxt = col.next
        node = col
        while node is not None:  # relink this column by next
            node.next, node = node.child, node.child
        node = col
        while node is not None:
            node.child, node = None, node.next
        result = merge(result, col)
        col = nxt
    return result
`,
      time: "O(N · k) for k columns",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**k-way merge with a min-heap.** The heap always holds the smallest unused node of each column, so each pop is the next node of the answer: O(log k) per node."],
      code: `def flatten(head: ListNode | None) -> ListNode | None:
    import heapq
    heap = []
    col = head
    while col is not None:
        heap.append((col.val, id(col), col))
        col = col.next
    heapq.heapify(heap)
    dummy = tail = ListNode(0)
    while heap:
        _, _, node = heapq.heappop(heap)
        if node.child is not None:
            heapq.heappush(heap, (node.child.val, id(node.child), node.child))
        node.child = None
        tail.next = node
        tail = node
    tail.next = None
    return dummy.next
`,
      time: "O(N log k)",
      space: "O(k)",
      why: "Scales to many columns; repeated pairwise merging becomes quadratic when there are thousands of them.",
    },
  ],
  vizInput: "build_flat([[5, 7, 8, 30], [10, 20], [19, 22, 50]])",
  vizCall: `def build_flat(columns):
    # columns: a list of sorted lists. Each column is a chain linked by \`child\`; the column heads are linked by \`next\`.
    heads = []
    for col in columns:
        head = None
        for v in reversed(col):
            node = ListNode(v)
            node.child = head
            head = node
        heads.append(head)
    for x, y in zip(heads, heads[1:]):
        x.next = y
    return heads[0] if heads else None

result = flatten(build_flat([[5, 7, 8, 30], [10, 20], [19, 22, 50]]))
print(pretty(result))
`,
};

export default content;
