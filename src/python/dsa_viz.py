"""Data-structure snapshots for the DSA Visualize tab.

At every traced step the harness calls `snapshot(frame_vars)`. It looks at the
learner's variables and returns a small, JSON-friendly list of "structures"
the UI knows how to draw:

  array   a list of plain values, with pointer variables (i, j, lo, hi, mid, ...)
  grid    a list of equal-ish lists (a matrix or a DP table)
  map     a dict
  set     a set
  stack / queue / heap   lists or deques named that way (heap = a valid min-heap)
  linked  every ListNode / DLLNode reachable from the variables, with pointer labels
  tree    every TreeNode reachable from the variables, with pointer labels
  trie    a trie (nodes with a `children` dict)
  graph   an adjacency list (dict or list named adj / graph), with visited / queue highlights

Node objects get stable small ids for the whole run, so the UI can animate them.
"""

import math
from collections import deque

POINTERS = ("i", "j", "k", "l", "r", "left", "right", "lo", "hi", "low", "high", "mid", "start", "end",
            "slow", "fast", "p", "q", "pos", "neg", "write", "read", "top", "bottom", "col", "row", "idx", "pivot")
HEAP_NAMES = {"heap", "pq", "h", "minheap", "maxheap", "min_heap", "max_heap", "hp"}
STACK_NAMES = {"stack", "st", "stk", "s_stack", "ops", "call_stack"}
QUEUE_NAMES = {"queue", "q", "dq", "frontier", "bfs"}
GRAPH_NAMES = {"adj", "graph", "g", "adj_list", "adjacency", "neighbors", "neighbours"}
VISITED_NAMES = ("visited", "vis", "seen", "done", "color", "colour")

MAX_ARRAY = 40
MAX_GRID = 14
MAX_MAP = 24
MAX_NODES = 40
MAX_TREE = 63

_ids = {}


def reset():
    _ids.clear()


def _nid(obj):
    key = id(obj)
    if key not in _ids:
        _ids[key] = len(_ids) + 1
    return _ids[key]


def _scalar(v):
    return v is None or isinstance(v, (bool, int, float, str))


def _txt(v, width=8):
    if isinstance(v, float):
        if v in (float("inf"), float("-inf")):
            return "∞" if v > 0 else "-∞"
        s = f"{v:.4g}"
    elif isinstance(v, str):
        s = repr(v) if len(v) != 1 else v
    else:
        s = repr(v)
    return s if len(s) <= width else s[: width - 1] + "…"


def _is_listnode(v):
    return hasattr(v, "next") and hasattr(v, "val") and not hasattr(v, "left")


def _is_treenode(v):
    return hasattr(v, "left") and hasattr(v, "right") and hasattr(v, "val")


def _is_trienode(v):
    return isinstance(getattr(v, "children", None), (dict, list)) and not _is_treenode(v)


def _numeric(items):
    # Finite numbers only: inf/nan can't go into JSON (they'd crash the run), and can't be drawn as bars anyway.
    return bool(items) and all(isinstance(x, (int, float)) and not isinstance(x, bool) and (isinstance(x, int) or math.isfinite(x)) for x in items)


def _valid_heap(a):
    return all(a[(i - 1) // 2] <= a[i] for i in range(1, len(a)))


# --------------------------------------------------------------------------
# builders
# --------------------------------------------------------------------------
def _array(name, seq, ints):
    items = list(seq)
    ptr = {p: v for p, v in ints.items() if -1 <= v <= len(items)}
    return {"k": "array", "name": name, "items": [_txt(x) for x in items[:MAX_ARRAY]],
            "nums": [x for x in items[:MAX_ARRAY]] if _numeric(items[:MAX_ARRAY]) else None,
            "len": len(items), "ptr": ptr}


def _grid(name, rows, ints):
    shown = [list(r)[:MAX_GRID] for r in rows[:MAX_GRID]]
    cell = None
    rp = next((ints[p] for p in ("i", "r", "row") if p in ints), None)
    cp = next((ints[p] for p in ("j", "c", "col") if p in ints), None)
    if rp is not None and cp is not None:
        cell = [rp, cp]
    dp = any(t in name.lower() for t in ("dp", "memo", "table", "prev", "cur", "best", "cost"))
    return {"k": "grid", "name": name, "rows": [[_txt(x, 6) for x in r] for r in shown], "dp": dp, "cell": cell,
            "nrows": len(rows), "ncols": max((len(r) for r in rows), default=0)}


def _keyed(name, d):
    pairs = list(d.items())
    return {"k": "map", "name": name, "pairs": [[_txt(k, 10), _txt(v, 12) if _scalar(v) else _short(v)] for k, v in pairs[:MAX_MAP]],
            "len": len(d)}


def _short(v):
    try:
        if isinstance(v, (list, tuple)):
            body = ", ".join(_txt(x, 5) for x in list(v)[:5])
            return "[" + body + (", …" if len(v) > 5 else "") + "]"
        if isinstance(v, (set, frozenset)):
            return "{" + ", ".join(_txt(x, 5) for x in sorted(v, key=repr)[:5]) + (", …" if len(v) > 5 else "") + "}"
        if _is_listnode(v) or _is_treenode(v):
            return f"node({_txt(v.val, 6)})"
    except Exception:
        pass
    return type(v).__name__


def _linked(roots, labels):
    nodes, edges, prev_edges, seen = [], [], [], set()
    order = []
    for r in roots:
        cur, steps = r, 0
        while cur is not None and id(cur) not in seen and steps < MAX_NODES and len(order) < MAX_NODES:
            seen.add(id(cur))
            order.append(cur)
            cur = getattr(cur, "next", None)
            steps += 1
    for n in order:
        nodes.append({"id": _nid(n), "v": _txt(n.val)})
        nxt = getattr(n, "next", None)
        if nxt is not None:
            edges.append([_nid(n), _nid(nxt)])
        prv = getattr(n, "prev", None)
        if prv is not None:
            prev_edges.append([_nid(n), _nid(prv)])
    shown = {x["id"] for x in nodes}
    ptr = {name: _nid(obj) for name, obj in labels if _nid(obj) in shown}
    return {"k": "linked", "nodes": nodes, "edges": edges, "prev": prev_edges, "ptr": ptr}


def _tree(roots, labels):
    nodes, seen = [], set()
    for r in roots:
        stack = [(r, 0)]
        while stack and len(nodes) < MAX_TREE:
            n, depth = stack.pop()
            if n is None or id(n) in seen:
                continue
            seen.add(id(n))
            left, right = getattr(n, "left", None), getattr(n, "right", None)
            nodes.append({"id": _nid(n), "v": _txt(n.val), "l": _nid(left) if left is not None else 0,
                          "r": _nid(right) if right is not None else 0})
            stack.append((right, depth + 1))
            stack.append((left, depth + 1))
    shown = {x["id"] for x in nodes}
    ptr = {name: _nid(obj) for name, obj in labels if _nid(obj) in shown}
    return {"k": "tree", "nodes": nodes, "roots": [_nid(r) for r in roots], "ptr": ptr}


def _trie(name, root):
    nodes, stack = [], [(root, "")]
    while stack and len(nodes) < MAX_NODES:
        n, ch = stack.pop()
        kids = n.children.items() if isinstance(n.children, dict) else [(chr(97 + i), c) for i, c in enumerate(n.children) if c]
        kid_list = sorted(kids, key=lambda kv: str(kv[0]))
        end = bool(getattr(n, "end", False) or getattr(n, "is_end", False) or getattr(n, "is_word", False)
                   or getattr(n, "end_of_word", False) or getattr(n, "word", None))
        nodes.append({"id": _nid(n), "ch": str(ch), "end": end, "kids": [_nid(c) for _, c in kid_list]})
        for c_ch, c in reversed(kid_list):
            stack.append((c, c_ch))
    return {"k": "trie", "name": name, "nodes": nodes, "root": _nid(root)}


def _graph(name, adj, variables):
    if isinstance(adj, dict):
        keys = list(adj.keys())[:MAX_NODES]
        nbrs = {k: list(adj[k]) for k in keys}
    else:
        keys = list(range(min(len(adj), MAX_NODES)))
        nbrs = {k: list(adj[k]) for k in keys}
    edges, nodeset = [], list(keys)
    for k in keys:
        for e in nbrs[k]:
            to = e[0] if isinstance(e, (list, tuple)) and e else e
            w = e[1] if isinstance(e, (list, tuple)) and len(e) > 1 else None
            if not _scalar(to):
                continue
            if to not in nodeset and len(nodeset) < MAX_NODES:
                nodeset.append(to)
            edges.append([_txt(k), _txt(to), None if w is None else _txt(w)])
    visited = []
    for vn in VISITED_NAMES:
        v = variables.get(vn)
        if isinstance(v, (set, frozenset)):
            visited = [_txt(x) for x in v]
        elif isinstance(v, list):
            visited = [_txt(i) for i, x in enumerate(v) if x not in (False, 0, None, -1)]
        elif isinstance(v, dict):
            visited = [_txt(x) for x in v]
        if visited:
            break
    frontier = []
    for qn in ("q", "queue", "dq", "stack", "st", "pq", "heap", "frontier"):
        v = variables.get(qn)
        if isinstance(v, (list, deque)):
            for x in list(v)[:MAX_NODES]:
                frontier.append(_txt(x[-1] if isinstance(x, (list, tuple)) and x else x))
            break
    current = None
    for cn in ("node", "u", "cur", "curr", "v"):
        v = variables.get(cn)
        if _scalar(v) and v is not None and not isinstance(v, bool):
            current = _txt(v)
            break
    directed = any([b, a] not in [[e[0], e[1]] for e in edges] for a, b, _ in edges)
    return {"k": "graph", "name": name, "nodes": [_txt(x) for x in nodeset], "edges": edges, "directed": directed,
            "visited": visited, "frontier": frontier, "current": current}


# --------------------------------------------------------------------------
# entry point
# --------------------------------------------------------------------------
def snapshot(variables):
    """Structures worth drawing for one frame's variables (a dict name -> value)."""
    out = []
    try:
        ints = {k: v for k, v in variables.items() if k in POINTERS and isinstance(v, int) and not isinstance(v, bool)}
        flat = dict(variables)
        selfobj = variables.get("self")
        if selfobj is not None and isinstance(getattr(selfobj, "__dict__", None), dict) and not _is_listnode(selfobj) and not _is_treenode(selfobj):
            for k, v in list(selfobj.__dict__.items())[:12]:
                flat.setdefault(f"self.{k}", v)
        list_roots, list_labels, tree_roots, tree_labels = [], [], [], []
        is_graph = set()
        for name, v in flat.items():
            base = name.split(".")[-1].lower()
            if base in GRAPH_NAMES and (isinstance(v, dict) and v and all(isinstance(x, (list, set, tuple)) for x in v.values())
                                        or isinstance(v, list) and v and all(isinstance(x, (list, set, tuple)) for x in v)
                                        and not all(len(x) == len(v[0]) and all(isinstance(y, (int, float)) and not isinstance(y, bool) and y in (0, 1) for y in x) for x in v)):
                out.append(_graph(name, v, flat))
                is_graph.add(name)
        for name, v in flat.items():
            if name in is_graph or name == "self":
                continue
            base = name.split(".")[-1].lower()
            if _is_listnode(v):
                list_labels.append((name, v))
                list_roots.append(v)
            elif _is_treenode(v):
                tree_labels.append((name, v))
                tree_roots.append(v)
            elif _is_trienode(v):
                out.append(_trie(name, v))
            elif isinstance(v, deque):
                kind = "stack" if base in STACK_NAMES else "queue"
                out.append({"k": kind, "name": name, "items": [_txt(x) if _scalar(x) else _short(x) for x in list(v)[:MAX_ARRAY]], "len": len(v)})
            elif isinstance(v, list):
                if v and all(isinstance(x, (list, tuple)) for x in v) and all(all(_scalar(y) for y in x) for x in v[:MAX_GRID]) \
                        and base not in STACK_NAMES | QUEUE_NAMES | HEAP_NAMES:
                    out.append(_grid(name, v, ints))
                elif base in HEAP_NAMES and all(_scalar(x) or isinstance(x, tuple) for x in v):
                    try:
                        ok = _valid_heap(v)
                    except TypeError:
                        ok = False
                    if ok:
                        out.append({"k": "heap", "name": name, "items": [_txt(x if _scalar(x) else x[0]) if _scalar(x) or x else "()" for x in v[:31]], "len": len(v)})
                    else:
                        out.append(_array(name, v, ints))
                elif base in STACK_NAMES:
                    out.append({"k": "stack", "name": name, "items": [_txt(x) if _scalar(x) else _short(x) for x in v[:MAX_ARRAY]], "len": len(v)})
                elif base in QUEUE_NAMES:
                    out.append({"k": "queue", "name": name, "items": [_txt(x) if _scalar(x) else _short(x) for x in v[:MAX_ARRAY]], "len": len(v)})
                elif all(_scalar(x) for x in v[:MAX_ARRAY]):
                    out.append(_array(name, v, ints))
                elif v and all(_is_listnode(x) or x is None for x in v[:MAX_ARRAY]):
                    for x in v:
                        if x is not None:
                            list_roots.append(x)
            elif isinstance(v, str) and 1 < len(v) <= MAX_ARRAY and ints:
                out.append(_array(name, v, ints))
            elif isinstance(v, dict) and base not in ("memo_unused",):
                if v and all(_is_trienode(x) for x in list(v.values())[:3]):
                    continue
                out.append(_keyed(name, v))
            elif isinstance(v, (set, frozenset)):
                out.append({"k": "set", "name": name, "items": [_txt(x) for x in sorted(v, key=repr)[:MAX_MAP]], "len": len(v)})
        if list_roots:
            out.insert(0, _linked(list_roots, list_labels))
        if tree_roots:
            # draw from the topmost roots: drop roots that are inside another root's tree
            inside = set()
            for r in tree_roots:
                st = [r.left, r.right]
                while st and len(inside) < 400:
                    n = st.pop()
                    if n is not None and id(n) not in inside:
                        inside.add(id(n))
                        st.extend((n.left, n.right))
            tops = []
            for r in tree_roots:
                if id(r) not in inside and all(r is not t for t in tops):
                    tops.append(r)
            out.insert(0, _tree(tops or tree_roots[:1], tree_labels))
    except Exception as e:  # a drawing problem must never break the learner's run
        return [{"k": "note", "text": f"Couldn't draw the data structures here ({type(e).__name__})."}]
    return out
