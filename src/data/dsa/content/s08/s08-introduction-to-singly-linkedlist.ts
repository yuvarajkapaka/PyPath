import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s08-introduction-to-singly-linkedlist",
  kind: "concept",
  story: { title: "a treasure hunt", text: ["In a treasure hunt, each clue tells you where the next clue is hidden. You can't jump to clue 7; you follow the chain from clue 1.", "A linked list is exactly that: each node holds a value and a pointer to the next node. The list is just a reference to the first node, the **head**."] },
  idea: [
    "A **node** has two parts: `val` (the data) and `next` (a reference to the next node, or `None` at the end). In Python: `class ListNode: def __init__(self, val=0, next=None)`. It's ready-made in every DSA editor here.",
    "Unlike a Python list, nodes don't sit side by side in memory. That makes reaching the k-th item O(k) (you walk), but inserting or removing next to a node you already hold is O(1) (you only re-point arrows).",
    "Use `build_list([1, 2, 3])` to make a list and `list_to_array(head)` to read one back. The judge uses the same helpers.",
  ],
  visual: {
    "kind": "scene",
    "title": "Following next pointers",
    "frames": [
      {
        "caption": "`head` refers to the first node, 10. Each node holds a value and a `next` arrow.",
        "panels": [
          {
            "kind": "chain",
            "id": "c",
            "nodes": [
              {
                "v": 10,
                "tone": "hi"
              },
              {
                "v": 20
              },
              {
                "v": 30
              }
            ],
            "title": "linked list",
            "pointers": {
              "head": 0
            }
          }
        ]
      },
      {
        "caption": "`cur = head.next` reaches 20. There's no index: you follow the arrow.",
        "panels": [
          {
            "kind": "chain",
            "id": "c",
            "nodes": [
              {
                "v": 10,
                "tone": "dim"
              },
              {
                "v": 20,
                "tone": "hi"
              },
              {
                "v": 30
              }
            ],
            "title": "linked list",
            "pointers": {
              "head": 0,
              "cur": 1
            }
          }
        ]
      },
      {
        "caption": "`cur = cur.next` reaches 30.",
        "panels": [
          {
            "kind": "chain",
            "id": "c",
            "nodes": [
              {
                "v": 10,
                "tone": "dim"
              },
              {
                "v": 20,
                "tone": "dim"
              },
              {
                "v": 30,
                "tone": "hi"
              }
            ],
            "title": "linked list",
            "pointers": {
              "head": 0,
              "cur": 2
            }
          }
        ]
      },
      {
        "caption": "One more step and `cur` is None: the end of the list. Reaching the k-th node costs k steps.",
        "panels": [
          {
            "kind": "chain",
            "id": "c",
            "nodes": [
              {
                "v": 10,
                "tone": "dim"
              },
              {
                "v": 20,
                "tone": "dim"
              },
              {
                "v": 30,
                "tone": "dim"
              }
            ],
            "title": "linked list",
            "pointers": {
              "head": 0,
              "cur": 3
            }
          }
        ]
      }
    ]
  },
  keyPoints: [
    "A node = `val` + `next`. The last node's `next` is `None`.",
    "The **head** is your only way in. Lose it and the list is gone.",
    "Access by position is **O(n)**; insert or delete after a known node is **O(1)**.",
    "Always ask: what if the list is empty (`head is None`) or has one node?",
  ],
  mistakes: [
    { title: "Moving head while walking", text: "Walk with a separate `cur = head`. If you advance `head` itself, you've thrown away the start of the list." },
    { title: "Reading .next of None", text: "`cur.next.val` crashes when `cur.next` is None. Check before you step." },
  ],
  template: {
    title: "walk a linked list",
    code: `cur = head
while cur is not None:
    print(cur.val)   # do something with the node
    cur = cur.next
`,
    note: "Almost every linked-list solution starts from this loop.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `class ListNode:
    def __init__(self, val, next=None):
        self.val, self.next = val, next

head = ListNode(1, ListNode(2, ListNode(3)))
print(head.next.next.val)
`,
      options: ["3", "2", "1", "None"],
      answer: 0,
      explanation: "head is 1, head.next is 2, head.next.next is 3.",
    },
    {
      question: "How long does it take to reach the k-th node of a linked list?",
      options: ["O(1)", "O(log n)", "O(k)", "O(n²)"],
      answer: 2,
      explanation: "You must follow k next pointers from the head.",
    },
    {
      question: "What marks the end of a singly linked list?",
      options: ["A node with val 0", "A node whose next is None", "The head", "A node pointing to itself"],
      answer: 1,
      explanation: "The last node's next is None.",
    },
  ],
};

export default content;
