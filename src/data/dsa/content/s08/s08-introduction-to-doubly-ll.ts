import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s08-introduction-to-doubly-ll",
  kind: "concept",
  story: { title: "a browser's back and forward buttons", text: ["Your browser remembers the page before and the page after the one you're on, so you can step either way.", "A doubly linked list gives every node both pointers: `next` and `prev`."] },
  idea: [
    "A DLL node has `val`, `next` and `prev`. The head's `prev` and the tail's `next` are `None`. Here it's `DLLNode(val, next=None, prev=None)`, with `build_dll` and `dll_to_array` helpers.",
    "Because a node knows its predecessor, you can delete a node you hold in **O(1)** without walking, and you can traverse backwards from the tail.",
    "The price: twice the links to keep correct. Every insert or delete touches up to four pointers, and `dll_to_array` checks every `prev` for you.",
  ],
  visual: {
    "kind": "scene",
    "title": "Links in both directions",
    "frames": [
      {
        "caption": "Each node has `prev` and `next`. `head = 1`, and `head.prev` is None.",
        "panels": [
          {
            "kind": "chain",
            "id": "c",
            "nodes": [
              {
                "v": 1,
                "tone": "hi"
              },
              {
                "v": 2
              },
              {
                "v": 3
              }
            ],
            "title": "doubly linked list",
            "doubly": true,
            "pointers": {
              "head": 0
            }
          }
        ]
      },
      {
        "caption": "From 2, `cur.prev` is 1 and `cur.next` is 3.",
        "panels": [
          {
            "kind": "chain",
            "id": "c",
            "nodes": [
              {
                "v": 1,
                "tone": "ok"
              },
              {
                "v": 2,
                "tone": "hi"
              },
              {
                "v": 3,
                "tone": "ok"
              }
            ],
            "title": "doubly linked list",
            "doubly": true,
            "pointers": {
              "cur": 1
            }
          }
        ]
      },
      {
        "caption": "`tail = 3` and `tail.next` is None. You can walk back to the head with `prev`.",
        "panels": [
          {
            "kind": "chain",
            "id": "c",
            "nodes": [
              {
                "v": 1
              },
              {
                "v": 2
              },
              {
                "v": 3,
                "tone": "hi"
              }
            ],
            "title": "doubly linked list",
            "doubly": true,
            "pointers": {
              "head": 0,
              "tail": 2
            }
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Each node has `next` **and** `prev`.",
    "Deleting a node you already hold is **O(1)**: no need to find its predecessor.",
    "You can traverse in both directions.",
    "Every change must keep both directions consistent.",
  ],
  mistakes: [
    { title: "Updating only next", text: "If you set `a.next = c` but forget `c.prev = a`, walking backwards gives the wrong list." },
    { title: "Forgetting the head's prev", text: "When a node becomes the new head, set its `prev` to None." },
  ],
  template: {
    title: "build and walk a DLL",
    code: `head = build_dll([1, 2, 3])
cur = head
while cur.next:          # forward to the tail
    cur = cur.next
while cur:               # and back again
    print(cur.val)
    cur = cur.prev
`,
  },
  quiz: [
    {
      question: "What does a DLL node have that a singly linked node doesn't?",
      options: ["A val", "A prev pointer", "An index", "A length"],
      answer: 1,
      explanation: "The prev pointer links back to the previous node.",
    },
    {
      question: "Why is deleting a known node O(1) in a DLL?",
      options: ["Nodes are sorted", "The node knows its previous node, so no walk is needed", "Python frees it instantly", "It isn't O(1)"],
      answer: 1,
      explanation: "node.prev gives you the predecessor directly.",
    },
    {
      question: "What is the head's prev pointer?",
      options: ["The tail", "Itself", "None", "The second node"],
      answer: 2,
      explanation: "Nothing comes before the head.",
    },
  ],
};

export default content;
