import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s08-insertion-in-dll",
  kind: "concept",
  story: { title: "squeezing into a queue politely", text: ["Joining a line between two people, you need both to acknowledge you: the person in front knows you're behind them, and the person behind knows you're in front.", "Inserting into a DLL sets four pointers: two on the new node and one on each neighbour."] },
  idea: [
    "To insert `new` between `a` and `b` (where `a.next is b`): `new.prev = a`, `new.next = b`, then `a.next = new`, `b.prev = new`.",
    "Set the new node's own pointers first; they don't break anything. Then update the neighbours.",
    "Before the head: `new.next = head; head.prev = new; return new`. After the tail: `tail.next = new; new.prev = tail`.",
  ],
  visual: {
    "kind": "scene",
    "title": "Inserting 5 between 4 and 6",
    "frames": [
      {
        "caption": "a = 4 and b = 6 are neighbours.",
        "panels": [
          {
            "kind": "chain",
            "id": "c",
            "nodes": [
              {
                "v": 4,
                "key": 4
              },
              {
                "v": 6,
                "key": 6
              }
            ],
            "title": "doubly linked list",
            "doubly": true,
            "pointers": {
              "a": 0,
              "b": 1
            }
          }
        ]
      },
      {
        "caption": "Set the new node's own links first: `new.prev = a` and `new.next = b`. Nothing points to 5 yet.",
        "panels": [
          {
            "kind": "chain",
            "id": "c",
            "nodes": [
              {
                "v": 4,
                "key": 4
              },
              {
                "v": 6,
                "key": 6
              }
            ],
            "title": "doubly linked list",
            "doubly": true,
            "pointers": {
              "a": 0,
              "b": 1
            }
          },
          {
            "kind": "flow",
            "id": "n",
            "steps": [
              {
                "label": "4",
                "tone": "dim"
              },
              {
                "label": "← prev · 5 · next →",
                "tone": "hi"
              },
              {
                "label": "6",
                "tone": "dim"
              }
            ],
            "title": "new node"
          }
        ]
      },
      {
        "caption": "Then `a.next = new` and `b.prev = new`. Now 4 ⇄ 5 ⇄ 6, consistent both ways.",
        "panels": [
          {
            "kind": "chain",
            "id": "c",
            "nodes": [
              {
                "v": 4,
                "key": 4
              },
              {
                "v": 5,
                "key": 5,
                "tone": "ok"
              },
              {
                "v": 6,
                "key": 6
              }
            ],
            "title": "doubly linked list",
            "doubly": true,
            "pointers": {
              "a": 0,
              "new": 1,
              "b": 2
            }
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Four pointers: `new.prev`, `new.next`, `a.next`, `b.prev`.",
    "Set the new node's pointers first, then its neighbours'.",
    "Inserting before the head changes the head: return it.",
    "With a node in hand, inserting next to it is **O(1)**.",
  ],
  mistakes: [
    { title: "Overwriting a.next too early", text: "If you do `a.next = new` before reading `b = a.next`, you've lost b. Save the neighbour first." },
    { title: "Forgetting b.prev", text: "The forward list looks right but walking backwards skips the new node." },
  ],
  template: {
    title: "insert before a given node",
    code: `def insert_before(head, node, val):
    new = DLLNode(val, node, node.prev)
    if node.prev:
        node.prev.next = new
    else:
        head = new                 # inserted before the head
    node.prev = new
    return head
`,
  },
  quiz: [
    {
      question: "How many pointers are set when inserting between two nodes of a DLL?",
      options: ["2", "3", "4", "6"],
      answer: 2,
      explanation: "Two on the new node, one on each neighbour.",
    },
    {
      question: "Inserting before the head, which statement is needed?",
      options: ["head.prev = new", "head.next = new", "new.prev = head", "head = None"],
      answer: 0,
      explanation: "The old head must point back to the new head.",
    },
    {
      question: "What does this print?",
      code: `nxt = {4: 6, 6: None}
prv = {4: None, 6: 4}
nxt[5], prv[5] = 6, 4
nxt[4], prv[6] = 5, 5
node, out = 4, []
while node is not None:
    out.append(node)
    node = nxt[node]
print(out)
`,
      options: ["[4, 5, 6]", "[4, 6]", "[4, 6, 5]", "[5, 4, 6]"],
      answer: 0,
      explanation: "4 → 5 → 6 after the four updates.",
    },
  ],
};

export default content;
