import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s08-deletion-in-doubly-ll",
  kind: "concept",
  story: { title: "a gap in a chain of people holding hands", text: ["In a line of people holding hands with both neighbours, when one person leaves, their left neighbour and right neighbour take each other's hands.", "Deleting from a DLL: the node's neighbours point at each other, in both directions."] },
  idea: [
    "To delete `node`: `node.prev.next = node.next` and `node.next.prev = node.prev`, skipping each line when that neighbour is None.",
    "Deleting the **head**: the new head is `head.next`, and its `prev` must become None. Deleting the **tail**: `tail.prev.next = None`.",
    "Optionally clear the removed node's own pointers (`node.next = node.prev = None`) so stray references can't follow them.",
  ],
  visual: {
    kind: "frames",
    title: "Deleting 2 from 1 ⇄ 2 ⇄ 3",
    frames: [
      { cells: [1, 2, 3], highlight: [1], pointers: {"node": 1}, caption: "We hold node 2." },
      { cells: [1, 2, 3], highlight: [0], dim: [1], pointers: {"node": 1}, caption: "node.prev.next = node.next: 1 now points forward to 3." },
      { cells: [1, 2, 3], highlight: [2], dim: [1], pointers: {"node": 1}, caption: "node.next.prev = node.prev: 3 now points back to 1." },
      { cells: [1, 3], caption: "1 ⇄ 3, consistent in both directions." },
    ],
  },
  keyPoints: [
    "Two re-links: `prev.next = next` and `next.prev = prev`.",
    "Guard each with a None check: the node may be the head or the tail.",
    "If the head goes, return the new head with `prev = None`.",
    "Deleting a held node is **O(1)**; finding it by position is O(n).",
  ],
  mistakes: [
    { title: "Only fixing one direction", text: "`dll_to_array` checks every prev pointer, so a one-sided fix is caught as 'the prev pointer of node 2 is wrong'." },
    { title: "Crashing at the ends", text: "`node.next.prev` fails when node is the tail. Check `if node.next:` first." },
  ],
  template: {
    title: "unlink a node",
    code: `def remove(head, node):
    if node.prev:
        node.prev.next = node.next
    else:
        head = node.next          # node was the head
    if node.next:
        node.next.prev = node.prev
    node.next = node.prev = None
    return head
`,
  },
  quiz: [
    {
      question: "How many pointers change when deleting a middle node of a DLL?",
      options: ["1", "2", "3", "4"],
      answer: 1,
      explanation: "The previous node's next and the following node's prev.",
    },
    {
      question: "After deleting the head of a DLL, what must the new head's prev be?",
      options: ["The old head", "Itself", "None", "The tail"],
      answer: 2,
      explanation: "The head never has a previous node.",
    },
    {
      question: "What does this print?",
      code: `nxt = {1: 2, 2: 3, 3: None}
prv = {1: None, 2: 1, 3: 2}
nxt[prv[2]] = nxt[2]
prv[nxt[2]] = prv[2]
print(nxt[1], prv[3])
`,
      options: ["3 1", "2 2", "3 2", "None None"],
      answer: 0,
      explanation: "1 now points forward to 3, and 3 points back to 1.",
    },
  ],
};

export default content;
