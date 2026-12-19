/** "Picture it" visuals for Level 4 (Python for DSA). See src/content/visual.ts for the panel kinds. */
import type { SceneVisual } from "../visual.ts";
import { withChats } from "../chat.ts";
import CHATS from "./chats.ts";

const V: Record<string, SceneVisual> = {
  "dsa-big-o-timing": {
    kind: "scene",
    title: "Double n and watch the work",
    frames: [
      {
        caption: "`linear(n)` does one step per item. `quadratic(n)` does n steps **for each** item.",
        panels: [
          {
            kind: "grid",
            id: "g",
            title: "steps",
            colLabels: ["O(n)", "O(n²)"],
            rowLabels: ["n = 200"],
            cells: [[200, "40,000"]],
          },
        ],
      },
      {
        caption: "Double n to 400: the linear work doubles, the quadratic work **quadruples**.",
        panels: [
          {
            kind: "grid",
            id: "g",
            title: "steps",
            colLabels: ["O(n)", "O(n²)"],
            rowLabels: ["n = 200", "n = 400"],
            cells: [
              [200, "40,000"],
              [400, "160,000"],
            ],
            hi: [[1, 0]],
            bad: [[1, 1]],
          },
        ],
      },
      {
        caption: "Keep doubling. At n = 1600 the quadratic one does 64× the work of n = 200, while linear does only 8×.",
        panels: [
          {
            kind: "grid",
            id: "g",
            title: "steps",
            colLabels: ["O(n)", "O(n²)"],
            rowLabels: ["n = 200", "n = 400", "n = 800", "n = 1600"],
            cells: [
              [200, "40,000"],
              [400, "160,000"],
              [800, "640,000"],
              ["1,600", "2,560,000"],
            ],
            ok: [[3, 0]],
            bad: [[3, 1]],
          },
        ],
      },
      {
        caption: "Rule of thumb: Python does about 10 million simple steps a second. Check the constraints before you pick an approach.",
        panels: [
          {
            kind: "table",
            id: "t",
            title: "n up to … → aim for",
            rows: [
              { k: "10", v: "O(n!) or O(2ⁿ) is fine" },
              { k: "1,000", v: "O(n²)" },
              { k: "100,000", v: "O(n log n) or O(n)", tone: "hi" },
              { k: "10⁹", v: "O(log n) or O(1)" },
            ],
          },
        ],
      },
    ],
  },

  "dsa-lists-arrays": {
    kind: "scene",
    title: "What's cheap and what's costly",
    frames: [
      {
        caption: "A list stores its items in numbered slots side by side, so `nums[i]` jumps straight to slot i: **O(1)**.",
        panels: [{ kind: "row", id: "r", title: "nums", cells: [5, 3, 8, 1], hi: [0, 3], pointers: { "[0]": 0, "[-1]": 3 } }],
      },
      {
        caption: "`append` adds at the end: nothing else moves, **O(1)**. `pop()` from the end is O(1) too.",
        panels: [{ kind: "row", id: "r", title: "nums", cells: [5, 3, 8, 1, 9], keys: [5, 3, 8, 1, 9], ok: [4] }],
      },
      {
        caption: "`insert(0, x)` or `pop(0)` must **shift every item** one slot: **O(n)**. Avoid them in loops.",
        panels: [
          { kind: "row", id: "r", title: "nums.insert(0, 7)", cells: [7, 5, 3, 8, 1, 9], keys: [7, 5, 3, 8, 1, 9], bad: [1, 2, 3, 4, 5], hi: [0] },
          { kind: "note", id: "n", text: "Need a fast front? Use `collections.deque`." },
        ],
      },
      {
        caption: "A function that changes `arr[i]` changes the **caller's** list: both names point at the same list.",
        panels: [
          {
            kind: "vars",
            id: "v",
            title: "double_all(nums)",
            items: [
              { name: "nums", to: "L" },
              { name: "arr", to: "L" },
            ],
            objects: [{ id: "L", value: "[10, 16, 6, 2, 18]", type: "list" }],
          },
        ],
      },
    ],
  },

  "dsa-strings-join": {
    kind: "scene",
    title: "Strings can't change, so build a list",
    frames: [
      {
        caption: "A string is fixed. `word[0] = \"L\"` is a TypeError.",
        panels: [
          { kind: "row", id: "s", title: "word = \"level\"", cells: ["l", "e", "v", "e", "l"], bad: [0] },
          { kind: "note", id: "n", text: "TypeError: 'str' object does not support item assignment", tone: "bad" },
        ],
      },
      {
        caption: "Turn it into a list of characters, change that, then join it back into a new string.",
        panels: [
          { kind: "row", id: "s", title: "chars = list(word)", cells: ["L", "e", "v", "e", "l"], ok: [0] },
          { kind: "flow", id: "f", steps: [{ label: "\"\".join(chars)" }, { label: "'Level'", tone: "ok" }] },
        ],
      },
      {
        caption: "Adding to a string in a loop copies the whole thing every time: O(n²) overall. Collect pieces in a list instead.",
        panels: [
          { kind: "row", id: "s", title: "pieces", cells: ["'1'", "'4'", "'9'", "'16'", "'25'"], ok: [0, 1, 2, 3, 4] },
          { kind: "flow", id: "f", steps: [{ label: "\"-\".join(pieces)", tone: "hi" }, { label: "'1-4-9-16-25'", tone: "ok" }] },
        ],
      },
      {
        caption: "`ord` gives a letter's number and `chr` turns it back. `ord(ch) - ord('a')` maps a–z to 0–25.",
        panels: [{ kind: "table", id: "t", title: "ord / chr", rows: [{ k: "ord('a')", v: 97 }, { k: "ord('b')", v: 98 }, { k: "chr(97 + 2)", v: "'c'", tone: "ok" }] }],
      },
    ],
  },

  "dsa-hash-maps": {
    kind: "scene",
    title: "Two-sum with a dictionary",
    frames: [
      {
        caption: "Find two numbers that add to 10. For each `x`, ask: have I already seen `10 - x`? Start with 3: need 7, not seen. Store 3.",
        panels: [
          { kind: "row", id: "r", title: "nums", cells: [3, 9, 4, 6], hi: [0], pointers: { i: 0 } },
          { kind: "table", id: "t", title: "seen (value → index)", rows: [{ k: 3, v: 0, tone: "ok" }] },
        ],
      },
      {
        caption: "9 needs 1: not seen. 4 needs 6: not seen. Store both.",
        panels: [
          { kind: "row", id: "r", title: "nums", cells: [3, 9, 4, 6], dim: [0, 1], hi: [2], pointers: { i: 2 } },
          {
            kind: "table",
            id: "t",
            title: "seen (value → index)",
            rows: [
              { k: 3, v: 0 },
              { k: 9, v: 1 },
              { k: 4, v: 2, tone: "ok" },
            ],
          },
        ],
      },
      {
        caption: "6 needs 4, and 4 **is** in `seen`, at index 2. One O(1) lookup instead of checking every pair.",
        panels: [
          { kind: "row", id: "r", title: "nums", cells: [3, 9, 4, 6], ok: [2, 3], dim: [0, 1], pointers: { i: 3 } },
          {
            kind: "table",
            id: "t",
            title: "seen (value → index)",
            rows: [
              { k: 3, v: 0 },
              { k: 9, v: 1 },
              { k: 4, v: 2, tone: "ok" },
            ],
          },
          { kind: "output", id: "o", title: "Output", lines: ["pair at 2 3"] },
        ],
      },
      {
        caption: "How it's instant: `hash(key)` picks a bucket, so Python checks one spot, not the whole table.",
        panels: [{ kind: "flow", id: "f", steps: [{ label: "key 'ana'" }, { label: "hash()", tone: "hi" }, { label: "bucket 5" }, { label: "value 3", tone: "ok" }] }],
      },
    ],
  },

  "dsa-collections": {
    kind: "scene",
    title: "deque, Counter, defaultdict",
    frames: [
      {
        caption: "A `deque` is a line with two open ends: `append` at the back and `popleft` from the front, both O(1).",
        panels: [{ kind: "row", id: "q", title: "line", cells: ["ana", "ben", "cy"], keys: ["a", "b", "c"], hi: [0], ok: [2], pointers: { front: 0, back: 2 }, indexes: false }],
      },
      {
        caption: "`popleft()` takes \"ana\" from the front without shifting the rest.",
        panels: [{ kind: "row", id: "q", title: "line", cells: ["ben", "cy"], keys: ["b", "c"], pointers: { front: 0, back: 1 }, indexes: false }],
      },
      {
        caption: "`Counter` counts everything in one go. A missing key counts as 0 instead of raising an error.",
        panels: [
          {
            kind: "table",
            id: "t",
            title: "Counter('mississippi')",
            rows: [
              { k: "'i'", v: 4, tone: "hi" },
              { k: "'s'", v: 4, tone: "hi" },
              { k: "'p'", v: 2 },
              { k: "'m'", v: 1 },
            ],
          },
        ],
      },
      {
        caption: "`defaultdict(list)` makes an empty list the first time you touch a key, so you can `append` straight away.",
        panels: [
          {
            kind: "table",
            id: "t",
            title: "by_length",
            rows: [
              { k: 2, v: "['hi', 'go']" },
              { k: 3, v: "['sky', 'sun']" },
              { k: 4, v: "['tree']", tone: "ok" },
            ],
          },
        ],
      },
      {
        caption: "`deque(maxlen=3)` keeps only the newest 3: adding a 4th pushes the oldest out.",
        panels: [{ kind: "row", id: "q", title: "window after 1, 2, 3, 4, 5", cells: [3, 4, 5], keys: [3, 4, 5], ok: [2], indexes: false }],
      },
    ],
  },

  "dsa-heapq": {
    kind: "scene",
    title: "A heap keeps the smallest on top",
    frames: [
      {
        caption: "A heap is a list arranged as a tree: each parent is **smaller** than its children. The smallest is always at index 0.",
        panels: [
          { kind: "tree", id: "t", title: "as a tree", nodes: [1, 3, 2], hi: [0] },
          { kind: "row", id: "r", title: "the list", cells: [1, 3, 2], hi: [0] },
        ],
      },
      {
        caption: "`heappush` adds at the end, then swaps upward while it's smaller than its parent: O(log n).",
        panels: [
          { kind: "tree", id: "t", title: "push 0", nodes: [0, 1, 2, 3], hi: [0], labels: { 0: "moved up 2" } },
          { kind: "row", id: "r", title: "the list", cells: [0, 1, 2, 3], hi: [0] },
        ],
      },
      {
        caption: "`heappop` removes index 0, moves the last item to the top and sinks it down. You always get the smallest next.",
        panels: [
          { kind: "tree", id: "t", title: "after pop", nodes: [1, 3, 2], ok: [0] },
          { kind: "output", id: "o", title: "popped", lines: ["0"] },
        ],
      },
      {
        caption: "Python only has a min-heap. For the **largest** first, push negative numbers and flip the sign back.",
        panels: [
          { kind: "row", id: "r", title: "max_heap = [-s for s in scores], heapified", cells: [-90, -75, -10, -40, -60], hi: [0] },
          { kind: "flow", id: "f", steps: [{ label: "-max_heap[0]" }, { label: "90", tone: "ok" }] },
        ],
      },
    ],
  },

  "dsa-bisect": {
    kind: "scene",
    title: "bisect finds positions in a sorted list",
    frames: [
      {
        caption: "`bisect_left(scores, 25)` is the first index where 25 could go: **before** the existing 25s.",
        panels: [{ kind: "row", id: "r", title: "scores", cells: [12, 25, 25, 25, 40, 58, 71], hi: [1, 2, 3], pointers: { left: 1 } }],
      },
      {
        caption: "`bisect_right(scores, 25)` is just **after** the last 25. Right − left = 3 copies of 25.",
        panels: [{ kind: "row", id: "r", title: "scores", cells: [12, 25, 25, 25, 40, 58, 71], hi: [1, 2, 3], pointers: { left: 1, right: 4 } }],
      },
      {
        caption: "`bisect_left(scores, 40)` = 4 also means \"4 scores are below 40\".",
        panels: [{ kind: "row", id: "r", title: "scores", cells: [12, 25, 25, 25, 40, 58, 71], ok: [0, 1, 2, 3], pointers: { "bisect_left(40)": 4 } }],
      },
      {
        caption: "Counting in a range: `bisect_right(60) - bisect_left(20)` = 6 − 1 = 5 scores between 20 and 60.",
        panels: [{ kind: "row", id: "r", title: "scores", cells: [12, 25, 25, 25, 40, 58, 71], ok: [1, 2, 3, 4, 5], dim: [0, 6], pointers: { "left(20)": 1, "right(60)": 6 } }],
      },
      {
        caption: "Each call halves the search, so it's O(log n). `insort` inserts and keeps the order.",
        panels: [{ kind: "row", id: "r", title: "insort(scores, 30)", cells: [12, 25, 25, 25, 30, 40, 58, 71], ok: [4] }],
      },
    ],
  },

  "dsa-sorting-key": {
    kind: "scene",
    title: "Sorting by a key",
    frames: [
      {
        caption: "With `key=len`, Python sorts by each word's **length**, not the word itself.",
        panels: [
          { kind: "table", id: "t", title: "keys", rows: [{ k: "'kiwi'", v: 4 }, { k: "'fig'", v: 3 }, { k: "'plum'", v: 4 }, { k: "'banana'", v: 6 }] },
          { kind: "row", id: "r", title: "words", cells: ["kiwi", "fig", "plum", "banana"], keys: ["kiwi", "fig", "plum", "banana"], indexes: false },
        ],
      },
      {
        caption: "Sorted by key. kiwi and plum tie at 4, and Python's sort is **stable**: tied items keep their old order.",
        panels: [{ kind: "row", id: "r", title: "sorted(words, key=len)", cells: ["fig", "kiwi", "plum", "banana"], keys: ["fig", "kiwi", "plum", "banana"], indexes: false, hi: [1, 2] }],
      },
      {
        caption: "A tuple key sorts by the first part, then the second to break ties. `(-score, name)`: high score first, then A to Z.",
        panels: [
          {
            kind: "table",
            id: "t",
            title: "key = (-s[1], s[0])",
            rows: [
              { k: "('ali', 95)", v: "(-95, 'ali')", tone: "ok" },
              { k: "('max', 82)", v: "(-82, 'max')" },
              { k: "('zoe', 82)", v: "(-82, 'zoe')" },
              { k: "('bea', 70)", v: "(-70, 'bea')" },
            ],
          },
        ],
      },
      {
        caption: "`sorted()` returns a new list. `list.sort()` sorts in place and returns None. Both are O(n log n).",
        panels: [{ kind: "row", id: "r", title: "meetings.sort(key=lambda m: m[0])", cells: ["[1, 3]", "[4, 6]", "[9, 11]"], keys: ["a", "b", "c"], indexes: false, ok: [0, 1, 2] }],
      },
    ],
  },

  "dsa-recursion-limit": {
    kind: "scene",
    title: "Recursion depth and repeated work",
    frames: [
      {
        caption: "Each recursive call adds a frame to the stack. `place_in_line(4)` goes 5 deep, then returns 1, 2, 3, 4, 5.",
        panels: [
          {
            kind: "stack",
            id: "s",
            title: "Call stack",
            items: [
              { label: "place_in_line(0)", detail: "returns 1", tone: "ok" },
              { label: "place_in_line(1)" },
              { label: "place_in_line(2)" },
              { label: "place_in_line(3)" },
              { label: "place_in_line(4)" },
            ],
          },
        ],
      },
      {
        caption: "Python allows about 1000 frames. `place_in_line(5000)` hits the limit and raises a RecursionError.",
        panels: [
          { kind: "stack", id: "s", title: "Call stack", items: [{ label: "… 1000 frames deep", tone: "bad" }, { label: "place_in_line(4001)" }, { label: "place_in_line(5000)" }] },
          { kind: "note", id: "n", text: "Deep inputs (long lists, tall trees)? Use a loop with your own stack.", tone: "bad" },
        ],
      },
      {
        caption: "Plain `fib(5)` recomputes the same calls again and again: `fib(3)` twice, `fib(2)` three times.",
        panels: [{ kind: "tree", id: "t", title: "calls made by fib(5)", nodes: ["f5", "f4", "f3", "f3", "f2", "f2", "f1", "f2", "f1", "f1", "f0", "f1", "f0"], bad: [3, 5, 7], hi: [2, 4] }],
      },
      {
        caption: "With a memo (or `@lru_cache`) each answer is computed once: n calls instead of about 2ⁿ.",
        panels: [{ kind: "table", id: "m", title: "memo", rows: [{ k: "fib(2)", v: 1 }, { k: "fib(3)", v: 2 }, { k: "fib(4)", v: 3 }, { k: "fib(5)", v: 5, tone: "ok" }] }],
      },
    ],
  },

  "dsa-nodes": {
    kind: "scene",
    title: "Nodes point at nodes",
    frames: [
      {
        caption: "A `ListNode` holds a value and `next`, a link to the next node. The last one points to None.",
        panels: [{ kind: "chain", id: "c", title: "build([3, 1, 4])", nodes: [{ v: 3 }, { v: 1 }, { v: 4 }], pointers: { head: 0 } }],
      },
      {
        caption: "To walk the list, move a pointer along: `node = node.next`.",
        panels: [{ kind: "chain", id: "c", title: "walking", nodes: [{ v: 3, tone: "dim" }, { v: 1, tone: "hi" }, { v: 4 }], pointers: { head: 0, node: 1 } }],
      },
      {
        caption: "When `node` becomes None, `while node:` stops. That's how every linked-list loop ends.",
        panels: [{ kind: "chain", id: "c", title: "walking", nodes: [{ v: 3, tone: "dim" }, { v: 1, tone: "dim" }, { v: 4, tone: "dim" }], pointers: { head: 0, node: 3 } }],
      },
      {
        caption: "A `TreeNode` has two links, `left` and `right`. A node with neither is a leaf.",
        panels: [{ kind: "tree", id: "t", title: "TreeNode(2, TreeNode(1), TreeNode(3))", nodes: [2, 1, 3], hi: [0], ok: [1, 2], labels: { 1: "leaf", 2: "leaf" } }],
      },
    ],
  },

  "dsa-inf-ints": {
    kind: "scene",
    title: "Infinity as a starting point",
    frames: [
      {
        caption: "Start `coldest` at infinity, so the very first temperature is smaller and replaces it.",
        panels: [
          { kind: "row", id: "r", title: "temps", cells: [12, -3, 7, 25, 0], pointers: { t: 0 }, hi: [0] },
          { kind: "vars", id: "v", title: "Names", items: [{ name: "coldest", value: 12, tone: "hi" }, { name: "hottest", value: 12, tone: "hi" }] },
        ],
      },
      {
        caption: "After the loop: coldest −3, hottest 25. Starting at 0 would have given the wrong hottest for all-negative data.",
        panels: [
          { kind: "row", id: "r", title: "temps", cells: [12, -3, 7, 25, 0], ok: [1, 3] },
          { kind: "vars", id: "v", title: "Names", items: [{ name: "coldest", value: -3, tone: "ok" }, { name: "hottest", value: 25, tone: "ok" }] },
        ],
      },
      {
        caption: "Python integers never overflow: `2 ** 100` is exact. For huge answers, problems ask for `% (10**9 + 7)` at every step.",
        panels: [{ kind: "output", id: "o", title: "2 ** 100", lines: ["1267650600228229401496703205376"] }],
      },
      {
        caption: "`//` rounds **down** (toward −∞); `int()` cuts **toward 0**. They differ for negatives.",
        panels: [
          {
            kind: "table",
            id: "t",
            title: "−7 ÷ 2 = −3.5",
            rows: [
              { k: "-7 // 2", v: -4, tone: "hi" },
              { k: "int(-7 / 2)", v: -3 },
            ],
          },
        ],
      },
    ],
  },

  "dsa-grid-trap": {
    kind: "scene",
    title: "Grids and the [[0]*3]*3 trap",
    frames: [
      {
        caption: "`[[0] * 3] * 3` makes **one** row and three names for it. Change one cell and every row changes.",
        panels: [
          {
            kind: "vars",
            id: "v",
            title: "bad = [[0] * 3] * 3",
            items: [
              { name: "bad[0]", to: "R" },
              { name: "bad[1]", to: "R" },
              { name: "bad[2]", to: "R" },
            ],
            objects: [{ id: "R", value: "[0, 5, 0]", type: "list", tone: "bad" }],
          },
        ],
      },
      {
        caption: "A comprehension builds a **new** row each time, so the rows are independent.",
        panels: [
          { kind: "grid", id: "g", title: "good after good[0][1] = 5", cells: [[0, 5, 0], [0, 0, 0], [0, 0, 0]], ok: [[0, 1]], rowLabels: [0, 1, 2], colLabels: [0, 1, 2] },
        ],
      },
      {
        caption: "Neighbours of (1, 1): add each direction (−1,0), (1,0), (0,−1), (0,1) and keep the ones inside the grid.",
        panels: [
          {
            kind: "grid",
            id: "g",
            title: "grid",
            cells: [[1, 1, 0], [0, 1, 0], [1, 0, 1]],
            hi: [[1, 1]],
            ok: [[0, 1], [2, 1], [1, 0], [1, 2]],
            rowLabels: [0, 1, 2],
            colLabels: [0, 1, 2],
          },
        ],
      },
      {
        caption: "At a corner, two directions fall outside. The check `0 <= nr < rows and 0 <= nc < cols` skips them.",
        panels: [
          {
            kind: "grid",
            id: "g",
            title: "grid",
            cells: [[1, 1, 0], [0, 1, 0], [1, 0, 1]],
            hi: [[0, 0]],
            ok: [[1, 0], [0, 1]],
            rowLabels: [0, 1, 2],
            colLabels: [0, 1, 2],
          },
          { kind: "note", id: "n", text: "(−1, 0) and (0, −1) are off the grid: skipped." },
        ],
      },
    ],
  },

  "dsa-read-problem": {
    kind: "scene",
    title: "From problem to plan",
    frames: [
      {
        caption: "Read it in four passes: what goes in, what comes out, how big it can be, and the odd cases.",
        panels: [
          {
            kind: "flow",
            id: "f",
            dir: "col",
            steps: [{ label: "Input: nums list[int]" }, { label: "Output: int (or -1)" }, { label: "Size: up to 100,000" }, { label: "Edges: [], all equal, negatives" }],
          },
        ],
      },
      {
        caption: "The size decides the speed you need. 100,000 items → aim for one pass, O(n).",
        panels: [{ kind: "flow", id: "f", steps: [{ label: "n ≤ 100,000", tone: "hi" }, { label: "O(n²) = 10¹⁰ steps", tone: "bad" }, { label: "O(n): one pass", tone: "ok" }] }],
      },
      {
        caption: "Dry-run the one pass on [3, 5, 1] with `first` and `second`.",
        panels: [
          { kind: "row", id: "r", title: "nums", cells: [3, 5, 1], pointers: { x: 1 }, hi: [1] },
          { kind: "vars", id: "v", title: "after x = 5", items: [{ name: "first", value: 5, tone: "hi" }, { name: "second", value: 3, tone: "hi" }] },
        ],
      },
      {
        caption: "Then test every edge case you listed. Each one gets its own check.",
        panels: [
          {
            kind: "table",
            id: "t",
            title: "checks",
            rows: [
              { k: "[3, 5, 1]", v: "3 ✓", tone: "ok" },
              { k: "[7, 7]", v: "-1 ✓", tone: "ok" },
              { k: "[]", v: "-1 ✓", tone: "ok" },
              { k: "[-2, -5]", v: "-5 ✓", tone: "ok" },
            ],
          },
        ],
      },
    ],
  },
};

export default withChats(V, CHATS);
