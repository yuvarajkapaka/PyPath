import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s08-insertion-in-linked-list",
  kind: "concept",
  story: { title: "a new carriage on a train", text: ["To add a carriage between two others, you couple the new carriage to the one behind first, then couple the one in front to the new carriage. Do it in the other order and the back half rolls away.", "Inserting into a linked list has the same rule: link the new node forward first, then re-point the previous node."] },
  idea: [
    "To insert `new` after `prev`: first `new.next = prev.next`, then `prev.next = new`. Swap those two lines and you lose the rest of the list.",
    "Inserting at the **head** is O(1): `return ListNode(val, head)`. Inserting at the **tail** needs a walk to the last node (O(n)), unless you keep a tail pointer.",
    "Inserting at position k means stopping at node k − 1. Again, a dummy node in front makes 'insert at position 1' like every other position.",
  ],
  visual: {
    "kind": "scene",
    "title": "Inserting 25 between 20 and 30",
    "frames": [
      {
        "caption": "Walk to the node **before** the insert point (20).",
        "panels": [
          {
            "kind": "chain",
            "id": "c",
            "nodes": [
              {
                "v": 10,
                "key": 10
              },
              {
                "v": 20,
                "key": 20,
                "tone": "hi"
              },
              {
                "v": 30,
                "key": 30
              }
            ],
            "title": "list",
            "pointers": {
              "prev": 1
            }
          }
        ]
      },
      {
        "caption": "`new.next = prev.next`: 25 points to 30 first, so we don't lose the rest of the list.",
        "panels": [
          {
            "kind": "chain",
            "id": "c",
            "nodes": [
              {
                "v": 10,
                "key": 10
              },
              {
                "v": 20,
                "key": 20,
                "tone": "hi"
              },
              {
                "v": 30,
                "key": 30
              }
            ],
            "title": "list",
            "pointers": {
              "prev": 1
            }
          },
          {
            "kind": "flow",
            "id": "n",
            "steps": [
              {
                "label": "new 25"
              },
              {
                "label": "next →"
              },
              {
                "label": "30",
                "tone": "ok"
              }
            ],
            "title": "the new node"
          }
        ]
      },
      {
        "caption": "`prev.next = new`: 20 now points to 25. Done: 10 → 20 → 25 → 30. Only two arrows changed: O(1).",
        "panels": [
          {
            "kind": "chain",
            "id": "c",
            "nodes": [
              {
                "v": 10,
                "key": 10
              },
              {
                "v": 20,
                "key": 20
              },
              {
                "v": 25,
                "key": 25,
                "tone": "ok"
              },
              {
                "v": 30,
                "key": 30
              }
            ],
            "title": "list",
            "pointers": {
              "prev": 1,
              "new": 2
            }
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Order matters: `new.next = prev.next` **before** `prev.next = new`.",
    "At the head: `ListNode(val, head)` becomes the new head, O(1).",
    "At the tail or position k: walk first (O(n)), then link (O(1)).",
    "Return the head, which may have changed.",
  ],
  mistakes: [
    { title: "Re-pointing prev first", text: "`prev.next = new` first overwrites the only reference to the rest of the list. Link the new node forward first." },
    { title: "Off-by-one when walking to position k", text: "To insert at position k you need node k − 1. Walk k − 2 steps from the head, or k − 1 steps from a dummy." },
  ],
  template: {
    title: "insert at position k (1-based)",
    code: `def insert_at(head, k, val):
    dummy = ListNode(0, head)
    prev = dummy
    for _ in range(k - 1):
        prev = prev.next
    prev.next = ListNode(val, prev.next)
    return dummy.next
`,
  },
  quiz: [
    {
      question: "Which order is correct for inserting `new` after `prev`?",
      options: ["prev.next = new, then new.next = prev.next", "new.next = prev.next, then prev.next = new", "Either order works", "new.next = prev, then prev.next = new"],
      answer: 1,
      explanation: "Hook the new node onto the rest of the list first, otherwise it's lost.",
    },
    {
      question: "What is the cost of inserting at the head?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
      answer: 0,
      explanation: "One new node pointing at the old head.",
    },
    {
      question: "What does this print?",
      code: `order = [10, 20, 30]
order.insert(1, 15)   # a Python list, for comparison
print(order)
`,
      options: ["[10, 15, 20, 30]", "[15, 10, 20, 30]", "[10, 20, 15, 30]", "[10, 20, 30, 15]"],
      answer: 0,
      explanation: "Position 1 is after the first item. A Python list shifts everything after it (O(n)); a linked list just re-points two arrows.",
    },
  ],
};

export default content;
