import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s08-deletion-in-linked-list",
  kind: "concept",
  story: { title: "leaving a conga line", text: ["When someone leaves a conga line, the person behind them simply grabs the shoulders of the person in front. Nobody else moves.", "Deleting from a linked list is the same: the node *before* the one you remove re-points its `next` past it."] },
  idea: [
    "To delete the node after `prev`: `prev.next = prev.next.next`. The removed node is no longer reachable, so Python frees it.",
    "Deleting the **head** has no 'previous' node: just return `head.next` as the new head.",
    "To delete by position or value, walk with `prev` and `cur` together until `cur` is the one to remove. A **dummy node** in front of the head removes the special case: then every real node, the head included, has a previous node.",
  ],
  visual: {
    "kind": "scene",
    "title": "Deleting 20 from 10 → 20 → 30",
    "frames": [
      {
        "caption": "Walk until `cur` is the node to delete (20). `prev` is just before it.",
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
                "tone": "bad"
              },
              {
                "v": 30,
                "key": 30
              }
            ],
            "title": "list",
            "pointers": {
              "prev": 0,
              "cur": 1
            }
          }
        ]
      },
      {
        "caption": "`prev.next = cur.next`: 10 now points straight to 30, skipping 20.",
        "panels": [
          {
            "kind": "chain",
            "id": "c",
            "nodes": [
              {
                "v": 10,
                "key": 10,
                "tone": "hi"
              },
              {
                "v": 20,
                "key": 20,
                "tone": "dim"
              },
              {
                "v": 30,
                "key": 30
              }
            ],
            "title": "list",
            "pointers": {
              "prev": 0,
              "cur": 1
            }
          },
          {
            "kind": "note",
            "id": "n",
            "text": "10's arrow now skips over 20."
          }
        ]
      },
      {
        "caption": "20 is unreachable and gone. The list is 10 → 30.",
        "panels": [
          {
            "kind": "chain",
            "id": "c",
            "nodes": [
              {
                "v": 10,
                "key": 10,
                "tone": "ok"
              },
              {
                "v": 30,
                "key": 30,
                "tone": "ok"
              }
            ],
            "title": "list",
            "pointers": {
              "head": 0
            }
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Delete after `prev`: `prev.next = prev.next.next`, which is **O(1)**.",
    "Delete the head: `return head.next`.",
    "Finding the node to delete costs **O(n)**; the unlink itself is O(1).",
    "A dummy node before the head makes head-deletion an ordinary case.",
  ],
  mistakes: [
    { title: "Losing track of the previous node", text: "Once you're standing on the node to delete, you can't go back (no prev pointer). Stop one node early, or carry `prev`." },
    { title: "Forgetting to return the new head", text: "If the head itself was deleted, the caller needs the new head. Always return it." },
  ],
  template: {
    title: "delete with a dummy node",
    code: `def delete_value(head, x):
    dummy = ListNode(0, head)
    prev = dummy
    while prev.next and prev.next.val != x:
        prev = prev.next
    if prev.next:
        prev.next = prev.next.next
    return dummy.next
`,
    note: "dummy.next is the head, whether or not the original head was removed.",
  },
  quiz: [
    {
      question: "Which line removes the node after `prev`?",
      options: ["prev = prev.next", "prev.next = prev.next.next", "prev.next = None", "del prev"],
      answer: 1,
      explanation: "Skipping over the node unlinks it.",
    },
    {
      question: "How do you delete the head of a list?",
      options: ["head = None", "head.val = 0", "Return head.next as the new head", "It can't be done"],
      answer: 2,
      explanation: "The second node becomes the new head.",
    },
    {
      question: "What does this print?",
      code: `vals = [10, 20, 30]
nxt = {10: 20, 20: 30, 30: None}
nxt[10] = nxt[20]   # unlink 20
node, out = 10, []
while node is not None:
    out.append(node)
    node = nxt[node]
print(out)
`,
      options: ["[10, 30]", "[10, 20, 30]", "[20, 30]", "[10]"],
      answer: 0,
      explanation: "10 now points past 20, straight to 30.",
    },
  ],
};

export default content;
