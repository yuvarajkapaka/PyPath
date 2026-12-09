import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s08-clone-a-ll-with-random-and-next-pointer",
  story: "Photocopying a treasure map where each clue also has a 'see also' arrow to any other clue. The copy must point to copied clues, not the originals.",
  task: [
    "Each node has `next` and `random` (pointing to any node in the list, or None). Return a **deep copy**: new nodes with the same values, whose `next` and `random` point to the corresponding **new** nodes.",
    "Inputs are built with `build_random_list(pairs)`, where each pair is `[value, index of the random target or None]`. Your copy must not reuse any original node.",
  ],
  examples: [
    { input: "5 nodes with random arrows", output: "list [[7, None], [13, 0], [11, 4], [10, 2], [1, 0]]", why: "The copy has the same shape." },
    { input: "both randoms point to the second node", output: "list [[1, 1], [2, 1]]", why: "Same in the copy." },
    { input: "empty", output: "None", why: "None." },
  ],
  constraints: ["0 ≤ n ≤ 10⁵"],
  starter: `def copy_random_list(head: RandomListNode | None) -> RandomListNode | None:
    # Return a deep copy of the list (next and random).
    pass
`,
  judge: {
    mode: "exact",
    fn: "copy_random_list",
    fresh: true,
    complexity: "O(n)",
    convert: "random-list",
    reference: `def copy_random_list(head: RandomListNode | None) -> RandomListNode | None:
    if head is None:
        return None
    cur = head
    while cur is not None:  # interleave: A -> A' -> B -> B' ...
        cur.next = RandomListNode(cur.val, cur.next)
        cur = cur.next.next
    cur = head
    while cur is not None:
        cur.next.random = cur.random.next if cur.random is not None else None
        cur = cur.next.next
    new_head = head.next
    cur = head
    while cur is not None:  # unzip the two lists
        copy = cur.next
        cur.next = copy.next
        copy.next = copy.next.next if copy.next is not None else None
        cur = cur.next
    return new_head
`,
    tests: [
      { args: "build_random_list([[7, None], [13, 0], [11, 4], [10, 2], [1, 0]])", visible: true, note: "example 1" },
      { args: "build_random_list([[1, 1], [2, 1]])", visible: true, note: "example 2" },
      { args: "build_random_list([])", visible: true, note: "example 3 – empty" },
      { args: "build_random_list([[5, None]])", note: "one node" },
      { args: "build_random_list([[5, 0]])", note: "random to itself" },
      { args: "build_random_list([[3, None], [3, 0], [3, None]])", note: "equal values" },
      { args: "build_random_list([[1, 3], [2, 2], [3, 1], [4, 0]])", note: "random arrows reversed" },
      { gen: "n = 10**5\nargs = (build_random_list([[i, random.choice([None, random.randrange(n)])] for i in range(n)]),)", large: true, note: "100,000 nodes" },
    ],
  },
  hints: [
    "Copying `next` is easy. The problem is `random`: when you copy node A, the copy of A's random target may not exist yet.",
    "Map every original node to its copy (a dict keyed by node), in a first pass. In a second pass, set `copy.next = map[node.next]` and `copy.random = map[node.random]`. For O(1) extra space, weave each copy right after its original instead.",
    "copy_of = {}\nfor node in list: copy_of[node] = RandomListNode(node.val)\nfor node in list:\n    copy_of[node].next = copy_of.get(node.next)\n    copy_of[node].random = copy_of.get(node.random)\nreturn copy_of.get(head)",
  ],
  approaches: [
    {
      name: "Better",
      idea: ["A dictionary from each original node to its copy, then a second pass to fill in `next` and `random`."],
      code: `def copy_random_list(head: RandomListNode | None) -> RandomListNode | None:
    copy_of = {None: None}
    cur = head
    while cur is not None:
        copy_of[cur] = RandomListNode(cur.val)
        cur = cur.next
    cur = head
    while cur is not None:
        copy_of[cur].next = copy_of[cur.next]
        copy_of[cur].random = copy_of[cur.random]
        cur = cur.next
    return copy_of[head]
`,
      time: "O(n)",
      space: "O(n) for the dict",
      why: "Clear, and the version most people write first.",
    },
    {
      name: "Optimal",
      idea: ["**Interleave, link, unzip.** Insert each copy right after its original (A → A′ → B → B′). Then the copy of `node.random` is simply `node.random.next`. Finally split the woven list back into the original and the copy."],
      code: `def copy_random_list(head: RandomListNode | None) -> RandomListNode | None:
    if head is None:
        return None
    cur = head
    while cur is not None:  # interleave: A -> A' -> B -> B' ...
        cur.next = RandomListNode(cur.val, cur.next)
        cur = cur.next.next
    cur = head
    while cur is not None:
        cur.next.random = cur.random.next if cur.random is not None else None
        cur = cur.next.next
    new_head = head.next
    cur = head
    while cur is not None:  # unzip the two lists
        copy = cur.next
        cur.next = copy.next
        copy.next = copy.next.next if copy.next is not None else None
        cur = cur.next
    return new_head
`,
      time: "O(n)",
      space: "O(1) besides the copy",
      why: "No dictionary: the list itself stores the original → copy mapping.",
    },
  ],
  vizInput: "build_random_list([[7, None], [13, 0], [11, 1]])",
};

export default content;
