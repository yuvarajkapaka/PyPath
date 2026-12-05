import type { ConceptContent } from "../../content-types.ts";

const content: ConceptContent = {
  id: "s12-implementation-using-different-ds",
  kind: "concept",
  story: { title: "plates and queues", text: ["A stack of plates in a canteen: you put clean plates on top and take from the top. The last plate in is the first out (**LIFO**).", "A queue at a ticket office: people join at the back and leave from the front. The first in is the first out (**FIFO**). Most of this step is about using these two simple rules cleverly."] },
  idea: [
    "A **stack** supports `push` (add on top), `pop` (remove the top) and `top`/`peek`, all in O(1). In Python a plain list is a stack: `append` and `pop()` work on the end.",
    "A **queue** supports `enqueue` at the back and `dequeue` from the front. Don't use `list.pop(0)`: it shifts every item, O(n). Use `collections.deque` (`append` / `popleft`, both O(1)).",
    "Either can be built from an array (with indexes; a **circular** array for queues so the space is reused) or from a linked list (push and pop at the head; a queue also keeps a tail pointer).",
    "You can even build one from the other: a queue from two stacks, or a stack from a queue by rotating it. These puzzles test whether you really understand the order each structure gives.",
  ],
  visual: {
    kind: "frames",
    title: "push 1, 2, 3 then pop, on a stack",
    frames: [
      { cells: [1], highlight: [0], caption: "push(1): the stack is [1]." },
      { cells: [1, 2], highlight: [1], caption: "push(2): 2 sits on top." },
      { cells: [1, 2, 3], highlight: [2], caption: "push(3): 3 is the top." },
      { cells: [1, 2], highlight: [1], caption: "pop() returns 3, the last one in. A queue would have returned 1." },
    ],
  },
  keyPoints: [
    "Stack = LIFO; queue = FIFO.",
    "Python list: `append` / `pop()` make an O(1) stack.",
    "`collections.deque`: `append` / `popleft` make an O(1) queue; avoid `list.pop(0)`.",
    "A circular array queue wraps its indexes with `% capacity`.",
    "Linked versions grow without a fixed capacity.",
  ],
  mistakes: [
    { title: "Popping an empty stack", text: "`[].pop()` raises IndexError. Check `if stack:` first (or return a sentinel when the problem says so)." },
    { title: "Using list.pop(0) as a queue", text: "It's O(n) per call, so a loop of n dequeues becomes O(n²). Use deque.popleft()." },
    { title: "Forgetting to wrap around", text: "In a circular array, `rear = (rear + 1) % capacity`, never just `rear + 1`." },
  ],
  template: {
    title: "Python's stack and queue",
    code: `from collections import deque

stack = []
stack.append(1); stack.append(2)
print(stack.pop())       # 2  (last in, first out)

queue = deque()
queue.append(1); queue.append(2)
print(queue.popleft())   # 1  (first in, first out)
`,
    note: "`stack[-1]` peeks at the top; `queue[0]` peeks at the front.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `s = []
for x in [4, 7, 1]:
    s.append(x)
s.pop()
print(s[-1])
`,
      options: ["7", "1", "4", "[4, 7]"],
      answer: 0,
      explanation: "After pushing 4, 7, 1 and popping the 1, the top is 7.",
    },
    {
      question: "What does this print?",
      code: `from collections import deque
q = deque([4, 7, 1])
q.append(9)
q.popleft()
print(q[0])
`,
      options: ["7", "4", "9", "1"],
      answer: 0,
      explanation: "popleft removes the front (4), so 7 is now at the front.",
    },
    {
      question: "Why is `list.pop(0)` a poor way to dequeue?",
      options: ["It shifts every remaining item, so it's O(n)", "It removes the wrong item", "It only works on strings", "It raises an error"],
      answer: 0,
      explanation: "Lists are arrays; removing the first slot moves all the others down.",
    },
  ],
};

export default content;
