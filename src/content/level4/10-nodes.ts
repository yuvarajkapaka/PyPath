import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "dsa-nodes",
  level: 4,
  title: "ListNode and TreeNode",
  summary: "The small classes behind linked lists and trees, and how to walk them.",
  glyph: "→",
  topic: "Linked structures",
  minutes: 16,

  visual: VISUALS["dsa-nodes"],
  talk: TALKS["dsa-nodes"],

  idea: {
    text: [
      "In a treasure hunt, each clue tells you where the next clue is hidden. You can't jump to clue 7: you follow them one by one, and the last clue says \"the end\". A **linked list** is exactly that: each `ListNode` holds a value and `next`, the node after it, and the last node's `next` is `None`.",
      "A family tree works the same way, except each person can point to two children. A `TreeNode` holds a value plus `left` and `right` (either can be `None`).",
      "You walk a linked list with `while node: … node = node.next`. Trees are usually walked with recursion: do something with the node, then recurse into `left` and `right`. In PyPath's DSA problems both classes are already defined for you.",
    ],
    example: {
      title: "Changing links, not values",
      text: ["Linked-list problems are about re-pointing `next`. The golden rule: before you change `node.next`, save the old `next` in a variable, or you lose the rest of the list."],
    },
  },

  example: {
    intro: "Build a linked list and a small tree, then walk both.",
    code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build(values):
    head = None
    for v in reversed(values):       # build from the back
        head = ListNode(v, head)
    return head

head = build([3, 1, 4])
node = head
while node:
    print(node.val, end=" -> ")
    node = node.next
print("None")

#        5
#       / \\
#      2   8
#           \\
#            9
root = TreeNode(5, TreeNode(2), TreeNode(8, None, TreeNode(9)))

def total(node):
    if node is None:
        return 0
    return node.val + total(node.left) + total(node.right)

print("tree total:", total(root))
`,
    tryThis: ["Add a node with value 1 to the end of the list: walk to the last node and set its `.next`.", "Write `count(node)` that counts the tree's nodes."],
  },

  keyPoints: [
    "A `ListNode` has `val` and `next`; the last node's `next` is `None`. The list is just its first node, `head`.",
    "Walk a list with `while node: … node = node.next`. Each step is O(1), but reaching position k takes k steps.",
    "A `TreeNode` has `val`, `left` and `right`. Most tree code is \"handle None, then recurse left and right\".",
    "Before re-pointing `node.next`, save the old `next` (`nxt = node.next`) so you don't lose the rest of the list.",
  ],
  mistake: {
    title: "Losing the rest of the list",
    wrong: `prev, curr = None, head
while curr:
    curr.next = prev      # the old next is gone...
    prev = curr
    curr = curr.next      # ...so this walks backwards`,
    right: `prev, curr = None, head
while curr:
    nxt = curr.next       # save it first
    curr.next = prev
    prev = curr
    curr = nxt`,
    why: "After `curr.next = prev`, nothing points at the old next node any more, so the loop can never reach it.",
  },

  predict: {
    code: `class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

head = ListNode(1, ListNode(2, ListNode(3)))
head.next = head.next.next
values = []
node = head
while node:
    values.append(node.val)
    node = node.next
print(values)
`,
    options: ["[1, 3]", "[1, 2, 3]", "[2, 3]", "[1]"],
    answer: 0,
    explanation: "`head.next = head.next.next` makes node 1 point straight at node 3, skipping node 2. That's how you delete from a linked list.",
  },

  exercises: [
    {
      id: "dsapy-nodes-1",
      title: "How long is the list?",
      difficulty: "easy",
      prompt: ["Write `length(head)` that returns how many nodes the linked list has. An empty list (`head` is None) has length 0."],
      starter: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def length(head):
    pass

print(length(ListNode(1, ListNode(2, ListNode(3)))))   # 3
`,
      tests: `
def _build(vals):
    h = None
    for v in reversed(vals):
        h = ListNode(v, h)
    return h
assert length(_build([1, 2, 3])) == 3, f"A 3-node list has length 3, got {length(_build([1, 2, 3]))!r}."
assert length(None) == 0, "An empty list (None) has length 0."
assert length(_build([9])) == 1, "One node: length 1."
_big = _build(list(range(1500)))
assert length(_big) == 1500, "A 1,500-node list: 1500. (Use a loop, not recursion: 1,500 nested calls is too deep.)"
while _big:
    _big.next, _big = None, _big.next
`,
      hints: ["`count = 0`, then `while head: count += 1; head = head.next`.", "Return `count`."],
      solution: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def length(head):
    count = 0
    while head:
        count += 1
        head = head.next
    return count

print(length(ListNode(1, ListNode(2, ListNode(3)))))   # 3
`,
    },
    {
      id: "dsapy-nodes-2",
      title: "Reverse the links",
      difficulty: "medium",
      prompt: [
        "Write `reverse(head)` that reverses a linked list by re-pointing every `next`, and returns the new head.",
        "Keep `prev` and `curr`. In each step: save `nxt = curr.next`, point `curr.next` back at `prev`, then move both one step on.",
      ],
      starter: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverse(head):
    pass

def to_list(node):
    out = []
    while node:
        out.append(node.val)
        node = node.next
    return out

print(to_list(reverse(ListNode(1, ListNode(2, ListNode(3))))))   # [3, 2, 1]
`,
      tests: `
def _build(vals):
    h = None
    for v in reversed(vals):
        h = ListNode(v, h)
    return h
def _vals(n):
    out = []
    while n and len(out) < 10001:
        out.append(n.val)
        n = n.next
    return out
assert _vals(reverse(_build([1, 2, 3]))) == [3, 2, 1], f"Reversing 1 → 2 → 3 should give 3 → 2 → 1, got {_vals(reverse(_build([1, 2, 3])))}."
assert reverse(None) is None, "Reversing an empty list gives None."
assert _vals(reverse(_build([7]))) == [7], "One node stays the same."
_n = _build([1, 2])
_first, _second = _n, _n.next
_r = reverse(_n)
assert _r is _second and _r.next is _first, "Re-point the existing nodes; don't create new ones."
_src = _build(list(range(1500)))
_keep = []
_n = _src
while _n:
    _keep.append(_n)
    _n = _n.next
_rb = reverse(_src)
assert _vals(_rb) == list(range(1499, -1, -1)), "A 1,500-node list should be fully reversed (use a loop, not recursion)."
for _node in _keep:
    _node.next = None
_keep.clear()
`,
      hints: ["`prev, curr = None, head`, then `while curr:` …", "Inside: `nxt = curr.next`, `curr.next = prev`, `prev = curr`, `curr = nxt`. Return `prev`."],
      solution: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverse(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev

def to_list(node):
    out = []
    while node:
        out.append(node.val)
        node = node.next
    return out

print(to_list(reverse(ListNode(1, ListNode(2, ListNode(3))))))   # [3, 2, 1]
`,
    },
    {
      id: "dsapy-nodes-3",
      title: "How tall is the tree?",
      difficulty: "tricky",
      prompt: [
        "Write `height(root)`: the number of nodes on the longest path from the root down to a leaf. An empty tree has height 0, and a single node has height 1.",
        "Think recursively: the height of a tree is 1 plus the taller of its two subtrees.",
      ],
      starter: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def height(root):
    pass

root = TreeNode(5, TreeNode(2), TreeNode(8, None, TreeNode(9)))
print(height(root))   # 3
`,
      tests: `
_t = TreeNode(5, TreeNode(2), TreeNode(8, None, TreeNode(9)))
assert height(_t) == 3, f"The longest path is 5 → 8 → 9: height 3. Got {height(_t)!r}."
assert height(None) == 0, "An empty tree has height 0."
assert height(TreeNode(1)) == 1, "One node: height 1."
_chain = None
for _i in range(300):
    _chain = TreeNode(_i, _chain)
assert height(_chain) == 300, "A tree that only goes left 300 times has height 300."
`,
      hints: ["Base case: `if root is None: return 0`.", "`return 1 + max(height(root.left), height(root.right))`."],
      solution: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def height(root):
    if root is None:
        return 0
    return 1 + max(height(root.left), height(root.right))

root = TreeNode(5, TreeNode(2), TreeNode(8, None, TreeNode(9)))
print(height(root))   # 3
`,
    },
  ],

  quiz: [
    {
      question: "How do you know you've reached the end of a linked list?",
      options: ["node.val is 0", "node.next is None", "node.next is node", "The list has a length field"],
      answer: 1,
      explanation: "The last node points at None. That's why `while node:` loops stop there.",
    },
    {
      question: "How long does it take to reach the k-th node of a linked list?",
      options: ["O(1)", "O(log k)", "O(k)", "O(k²)"],
      answer: 2,
      explanation: "There are no indexes: you follow k links, one at a time.",
    },
    {
      question: "In most tree functions, what's the base case?",
      options: ["The node has two children", "The node is None", "The node's value is 0", "The tree is balanced"],
      answer: 1,
      explanation: "Handling None first means leaves and missing children need no special code.",
    },
  ],
};

export default lesson;
