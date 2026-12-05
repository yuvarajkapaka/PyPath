"""
Ready-made classes and helpers for DSA problems. They are already loaded in every
DSA editor, so learners can use ListNode, TreeNode, ... without defining them.
Shared by the browser (Pyodide) and `npm run verify:dsa` (local Python 3).
"""

__all__ = [
    "ListNode", "DLLNode", "TreeNode", "RandomListNode",
    "build_list", "list_to_array", "build_cycle_list",
    "build_dll", "dll_to_array",
    "build_tree", "tree_to_list",
    "build_random_list", "random_list_to_pairs",
    "pretty",
]
# dismantle() is used by the judge only, so it isn't put into learners' namespaces.

_MAX_NODES = 200_000

# Every helper node is remembered here until the judge (or the runner) dismantles it. Without this,
# a learner's function that drops a long chain (say, the reversed half of a 100,000-node list) frees it
# node by node in nested C calls, which overflows Pyodide's small stack and kills Python.
_live = []


class ListNode:
    """A node in a singly linked list."""
    def __init__(self, val=0, next=None):
        _live.append(self)
        self.val = val
        self.next = next

    def __repr__(self):
        return f"ListNode({self.val!r})"


class DLLNode:
    """A node in a doubly linked list."""
    def __init__(self, val=0, next=None, prev=None):
        _live.append(self)
        self.val = val
        self.next = next
        self.prev = prev

    def __repr__(self):
        return f"DLLNode({self.val!r})"


class TreeNode:
    """A node in a binary tree."""
    def __init__(self, val=0, left=None, right=None):
        _live.append(self)
        self.val = val
        self.left = left
        self.right = right

    def __repr__(self):
        return f"TreeNode({self.val!r})"


class RandomListNode:
    """A linked-list node with an extra `random` pointer (to any node, or None)."""
    def __init__(self, val=0, next=None, random=None):
        _live.append(self)
        self.val = val
        self.next = next
        self.random = random

    def __repr__(self):
        return f"RandomListNode({self.val!r})"


# ---------------------------------------------------------------- singly linked lists
def build_list(values):
    """[1, 2, 3] -> 1 -> 2 -> 3. Returns the head (None for an empty list)."""
    head = None
    for v in reversed(list(values)):
        head = ListNode(v, head)
    return head


def list_to_array(head):
    """1 -> 2 -> 3 -> [1, 2, 3]. Raises ValueError if the list loops forever."""
    out = []
    seen = set()
    node = head
    while node is not None:
        if id(node) in seen or len(out) > _MAX_NODES:
            raise ValueError("the linked list has a loop, so it never ends")
        seen.add(id(node))
        out.append(node.val)
        node = node.next
    return out


def build_cycle_list(values, pos):
    """Build a list whose last node points back to the node at index `pos` (-1: no loop)."""
    nodes = [ListNode(v) for v in values]
    for a, b in zip(nodes, nodes[1:]):
        a.next = b
    if nodes and pos is not None and pos >= 0:
        nodes[-1].next = nodes[pos]
    return nodes[0] if nodes else None


# ---------------------------------------------------------------- doubly linked lists
def build_dll(values):
    """[1, 2, 3] -> 1 <-> 2 <-> 3. Returns the head."""
    head = prev = None
    for v in values:
        node = DLLNode(v, None, prev)
        if prev is None:
            head = node
        else:
            prev.next = node
        prev = node
    return head


def dll_to_array(head):
    """1 <-> 2 <-> 3 -> [1, 2, 3], checking that every prev pointer is right."""
    out = []
    prev = None
    node = head
    seen = set()
    if head is not None and head.prev is not None:
        raise ValueError("the head's prev pointer should be None")
    while node is not None:
        if id(node) in seen or len(out) > _MAX_NODES:
            raise ValueError("the doubly linked list has a loop")
        seen.add(id(node))
        if node.prev is not prev:
            raise ValueError(f"the prev pointer of node {len(out) + 1} (value {node.val!r}) is wrong")
        out.append(node.val)
        prev = node
        node = node.next
    return out


# ---------------------------------------------------------------- binary trees
def build_tree(values):
    """Level-order list with None for gaps, LeetCode style: [1, None, 2, 3]."""
    values = list(values)
    if not values or values[0] is None:
        return None
    root = TreeNode(values[0])
    queue = [root]
    i = 1
    qi = 0
    while qi < len(queue) and i < len(values):
        node = queue[qi]
        qi += 1
        if i < len(values) and values[i] is not None:
            node.left = TreeNode(values[i])
            queue.append(node.left)
        i += 1
        if i < len(values) and values[i] is not None:
            node.right = TreeNode(values[i])
            queue.append(node.right)
        i += 1
    return root


def tree_to_list(root):
    """The reverse of build_tree: level order with None for gaps, trailing Nones removed."""
    if root is None:
        return []
    out = []
    queue = [root]
    qi = 0
    seen = set()
    while qi < len(queue):
        node = queue[qi]
        qi += 1
        if node is None:
            out.append(None)
            continue
        if id(node) in seen or len(out) > _MAX_NODES:
            raise ValueError("the tree has a cycle (a node is reachable twice)")
        seen.add(id(node))
        out.append(node.val)
        queue.append(node.left)
        queue.append(node.right)
    while out and out[-1] is None:
        out.pop()
    return out


# ---------------------------------------------------------------- lists with random pointers
def build_random_list(pairs):
    """[[7, None], [13, 0]] -> nodes 7 -> 13, where 13.random points to node 0."""
    nodes = [RandomListNode(v) for v, _ in pairs]
    for a, b in zip(nodes, nodes[1:]):
        a.next = b
    for node, (_, r) in zip(nodes, pairs):
        node.random = nodes[r] if r is not None else None
    return nodes[0] if nodes else None


def random_list_to_pairs(head):
    """The reverse of build_random_list."""
    nodes = []
    index = {}
    node = head
    while node is not None:
        if id(node) in index or len(nodes) > _MAX_NODES:
            raise ValueError("the list has a loop")
        index[id(node)] = len(nodes)
        nodes.append(node)
        node = node.next
    out = []
    for n in nodes:
        if n.random is not None and id(n.random) not in index:
            raise ValueError(f"node {n.val!r}'s random pointer points outside the list")
        out.append([n.val, index[id(n.random)] if n.random is not None else None])
    return out


# ---------------------------------------------------------------- readable values for test results
def pretty(value, limit=240):
    """A short, readable text for any value (linked lists as arrows, trees as level lists)."""
    try:
        if isinstance(value, ListNode):
            text = " → ".join(repr(v) for v in list_to_array(value)) or "None"
        elif isinstance(value, DLLNode):
            text = " ⇄ ".join(repr(v) for v in _dll_forward(value))
        elif isinstance(value, TreeNode):
            text = "tree " + repr(tree_to_list(value))
        elif isinstance(value, RandomListNode):
            text = "list " + repr(random_list_to_pairs(value))
        elif isinstance(value, str):
            text = repr(value)
        else:
            text = repr(value)
    except ValueError as e:
        text = f"<{e}>"
    if len(text) > limit:
        text = text[: limit - 1] + "…"
    return text


def _dll_forward(head):
    out, node, seen = [], head, set()
    while node is not None and id(node) not in seen and len(out) <= _MAX_NODES:
        seen.add(id(node))
        out.append(node.val)
        node = node.next
    return out


# ------------------------------------------------------------------------- freeing big structures safely
_LINKS = ("next", "prev", "left", "right", "random", "child", "children", "neighbors", "parent", "bottom", "down")
_SCALARS = (int, float, complex, str, bytes, bool, type(None))
_CONTAINERS = (list, tuple, set, frozenset)
_LINKSET = frozenset(_LINKS)


def dismantle(*roots):
    """
    Break every node link reachable from `roots`, one node at a time.
    Freeing a 100,000-node linked list normally frees node after node in nested C calls, which
    overflows Pyodide's small stack and kills Python. After this, each node is freed on its own.
    Only node-like objects (instances with link attributes) are changed; modules, classes and
    functions are never touched.
    """
    import collections
    import types

    skip = (types.ModuleType, type, types.FunctionType, types.BuiltinFunctionType, types.MethodType)
    containers = _CONTAINERS + (collections.deque,)
    links = _LINKSET
    scalars = _SCALARS
    stack = [r for r in roots if not isinstance(r, scalars)]
    stack.extend(_live)  # every helper node made since the last dismantle, reachable or not
    _live.clear()
    seen = set()
    held = []
    cut = []  # (instance dict, key) pairs to clear
    slotted = []
    while stack:
        o = stack.pop()
        if id(o) in seen:
            continue
        seen.add(id(o))
        held.append(o)
        if isinstance(o, containers):
            stack.extend(x for x in o if not isinstance(x, scalars))
            continue
        if isinstance(o, dict):
            stack.extend(x for x in o.values() if not isinstance(x, scalars))
            continue
        if isinstance(o, skip):
            continue
        d = getattr(o, "__dict__", None)
        if d is not None:
            for k, v in d.items():
                if k in links and not isinstance(v, scalars) and not callable(v):
                    stack.append(v)
                    cut.append((d, k))
        elif hasattr(type(o), "__slots__"):
            for k in _LINKS:
                v = getattr(o, k, None)
                if v is not None and not isinstance(v, scalars) and not callable(v):
                    stack.append(v)
                    slotted.append((o, k))
    for d, k in cut:
        d[k] = None
    for o, k in slotted:
        try:
            setattr(o, k, None)
        except Exception:  # noqa: BLE001
            pass
    del cut, slotted
    held.clear()
