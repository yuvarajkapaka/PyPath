/** "Picture it" visuals for Level 3. See src/content/visual.ts for the panel kinds. */
import type { SceneVisual } from "../visual.ts";
import { withChats } from "../chat.ts";
import CHATS from "./chats.ts";

const V: Record<string, SceneVisual> = {
  "args-kwargs": {
    kind: "scene",
    title: "Collecting and spreading arguments",
    frames: [
      {
        caption: "`*prices` collects every extra positional argument into **one tuple**.",
        panels: [
          { kind: "flow", id: "f", steps: [{ label: "bill(30, 30, 60, 15)" }, { label: "*prices", tone: "hi" }] },
          { kind: "vars", id: "v", title: "inside bill()", items: [{ name: "prices", value: "(30, 30, 60, 15)", type: "tuple", tone: "ok" }] },
        ],
      },
      {
        caption: "`**requests` collects every extra **keyword** argument into a dictionary.",
        panels: [
          { kind: "flow", id: "f", steps: [{ label: "order('Paneer…', spice='mild', extra_butter=True)" }, { label: "**requests", tone: "hi" }] },
          {
            kind: "table",
            id: "t",
            title: "requests",
            rows: [
              { k: "'spice'", v: "'mild'" },
              { k: "'extra_butter'", v: "True" },
            ],
          },
        ],
      },
      {
        caption: "In a **call**, `*` does the opposite: it spreads a list out into separate arguments.",
        panels: [
          { kind: "row", id: "r", title: "name", cells: ["'Sachin'", "'Tendulkar'"] },
          { kind: "flow", id: "f", steps: [{ label: "greet(*name)" }, { label: "greet('Sachin', 'Tendulkar')", tone: "ok" }] },
        ],
      },
      {
        caption: "`**` spreads a dictionary into keyword arguments, matched by name.",
        panels: [
          {
            kind: "table",
            id: "t",
            title: "info",
            rows: [
              { k: "'first'", v: "'Mithali'" },
              { k: "'last'", v: "'Raj'" },
            ],
          },
          { kind: "flow", id: "f", steps: [{ label: "greet(**info)" }, { label: "greet(first='Mithali', last='Raj')", tone: "ok" }] },
        ],
      },
    ],
  },

  recursion: {
    kind: "scene",
    title: "factorial(4) on the call stack",
    frames: [
      {
        caption: "`factorial(4)` can't answer yet: it needs `factorial(3)` first, so a new call goes on top.",
        panels: [
          { kind: "code", id: "c", code: "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)", line: 4 },
          { kind: "stack", id: "s", title: "Call stack", items: [{ label: "factorial(3)", detail: "n=3" }, { label: "factorial(4)", detail: "waiting: 4 * ?" }] },
        ],
      },
      {
        caption: "Each call waits for a smaller one. The stack grows until we reach `n = 1`.",
        panels: [
          { kind: "code", id: "c", code: "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)", line: 2 },
          {
            kind: "stack",
            id: "s",
            title: "Call stack",
            items: [
              { label: "factorial(1)", detail: "n=1" },
              { label: "factorial(2)", detail: "waiting: 2 * ?" },
              { label: "factorial(3)", detail: "waiting: 3 * ?" },
              { label: "factorial(4)", detail: "waiting: 4 * ?" },
            ],
          },
        ],
      },
      {
        caption: "The **base case**: `n <= 1` returns 1 straight away. No more calls. Now the stack unwinds.",
        panels: [
          { kind: "code", id: "c", code: "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)", line: 3 },
          {
            kind: "stack",
            id: "s",
            title: "Call stack",
            items: [
              { label: "factorial(1)", detail: "returns 1", tone: "ok" },
              { label: "factorial(2)", detail: "waiting: 2 * ?" },
              { label: "factorial(3)", detail: "waiting: 3 * ?" },
              { label: "factorial(4)", detail: "waiting: 4 * ?" },
            ],
          },
        ],
      },
      {
        caption: "Each waiting call gets its answer and finishes: 2 × 1 = 2, then 3 × 2 = 6.",
        panels: [
          { kind: "code", id: "c", code: "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)", line: 4 },
          {
            kind: "stack",
            id: "s",
            title: "Call stack",
            items: [
              { label: "factorial(3)", detail: "3 * 2 = 6", tone: "ok" },
              { label: "factorial(4)", detail: "waiting: 4 * ?" },
            ],
          },
        ],
      },
      {
        caption: "Finally 4 × 6 = 24. Without a base case, the stack would grow until Python stops it with a RecursionError.",
        panels: [
          { kind: "code", id: "c", code: "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)", line: 4 },
          { kind: "stack", id: "s", title: "Call stack", items: [{ label: "factorial(4)", detail: "4 * 6 = 24", tone: "ok" }] },
        ],
      },
    ],
  },

  "iterators-generators": {
    kind: "scene",
    title: "A generator pauses at yield",
    frames: [
      {
        caption: "Calling `token_machine(1)` runs **nothing** yet. It just hands back a paused generator.",
        panels: [
          { kind: "code", id: "c", code: "def token_machine(start):\n    number = start\n    while True:\n        yield f\"A{number:03}\"\n        number += 1" },
          { kind: "vars", id: "v", title: "tokens", items: [{ name: "state", value: "not started" }] },
        ],
      },
      {
        caption: "`next(tokens)` runs until the first `yield`, hands out `'A001'` and **freezes** right there.",
        panels: [
          { kind: "code", id: "c", code: "def token_machine(start):\n    number = start\n    while True:\n        yield f\"A{number:03}\"\n        number += 1", line: 4 },
          { kind: "vars", id: "v", title: "tokens (paused)", items: [{ name: "number", value: 1 }] },
          { kind: "output", id: "o", title: "Output", lines: ["A001"] },
        ],
      },
      {
        caption: "The next `next()` carries on from where it stopped: `number += 1`, loop, yield `'A002'`.",
        panels: [
          { kind: "code", id: "c", code: "def token_machine(start):\n    number = start\n    while True:\n        yield f\"A{number:03}\"\n        number += 1", line: 4, marks: [5] },
          { kind: "vars", id: "v", title: "tokens (paused)", items: [{ name: "number", value: 2, tone: "hi" }] },
          { kind: "output", id: "o", title: "Output", lines: ["A001", "A002"] },
        ],
      },
      {
        caption: "That's why an endless generator is fine: it only makes the next value when asked. A list of all of them would never finish.",
        panels: [
          { kind: "flow", id: "a", title: "list", steps: [{ label: "make all 100,000" }, { label: "store all" }, { label: "use", tone: "bad", sub: "lots of memory" }] },
          { kind: "flow", id: "b", title: "generator", steps: [{ label: "make one" }, { label: "use it" }, { label: "make the next…", tone: "ok", sub: "tiny memory" }] },
        ],
      },
    ],
  },

  decorators: {
    kind: "scene",
    title: "@announce wraps add_gst",
    frames: [
      {
        caption: "`@announce` above `def add_gst` means: `add_gst = announce(add_gst)`.",
        panels: [{ kind: "flow", id: "f", steps: [{ label: "add_gst", sub: "original" }, { label: "announce( )", tone: "hi" }, { label: "wrapper", sub: "new add_gst" }] }],
      },
      {
        caption: "The name `add_gst` now points at `wrapper`, which holds the original function inside it.",
        panels: [{ kind: "boxes", id: "b", boxes: [{ label: "add_gst → wrapper", tone: "hi", items: ["print 'Calling…'", "result = func(…)", "print '… returned …'"], children: [{ label: "func = original add_gst", items: ["return round(price * 1.18, 2)"] }] }] }],
      },
      {
        caption: "Calling `add_gst(100)` runs the wrapper: print before, call the original, print after.",
        panels: [
          {
            kind: "flow",
            id: "f",
            dir: "col",
            steps: [{ label: "wrapper: before", tone: "ok" }, { label: "original add_gst(100) → 118.0", tone: "hi" }, { label: "wrapper: after", tone: "ok" }],
          },
          { kind: "output", id: "o", title: "Output", lines: ["Calling add_gst(100,)", "add_gst returned 118.0"] },
        ],
      },
      {
        caption: "`@functools.wraps(func)` copies the original's name onto the wrapper, so `add_gst.__name__` is still `'add_gst'`.",
        panels: [
          {
            kind: "table",
            id: "t",
            title: "add_gst.__name__",
            rows: [
              { k: "without wraps", v: "'wrapper'", tone: "bad" },
              { k: "with wraps", v: "'add_gst'", tone: "ok" },
            ],
          },
        ],
      },
    ],
  },

  closures: {
    kind: "scene",
    title: "Functions that remember",
    frames: [
      {
        caption: "`make_multiplier(2)` runs with `factor = 2` and builds an inner function `multiply`.",
        panels: [{ kind: "boxes", id: "b", boxes: [{ label: "make_multiplier(2)", items: ["factor = 2"], tone: "hi", children: [{ label: "multiply(x)", items: ["return x * factor"] }] }] }],
      },
      {
        caption: "The outer call ends, but `multiply` keeps a backpack holding `factor = 2`. That's a **closure**.",
        panels: [
          {
            kind: "boxes",
            id: "b",
            boxes: [
              { label: "double = multiply", items: ["return x * factor"], tone: "ok", children: [{ label: "remembers", items: ["factor = 2"] }] },
              { label: "triple = multiply", items: ["return x * factor"], tone: "ok", children: [{ label: "remembers", items: ["factor = 3"] }] },
            ],
          },
          { kind: "output", id: "o", title: "double(10), triple(10)", lines: ["20 30"] },
        ],
      },
      {
        caption: "To **change** a remembered value, the inner function says `nonlocal count`.",
        panels: [
          { kind: "boxes", id: "b", boxes: [{ label: "next_token = counter", items: ["nonlocal count", "count += 1"], tone: "hi", children: [{ label: "remembers", items: ["count = 3"] }] }] },
          { kind: "output", id: "o", title: "next_token() × 3", lines: ["1 2 3"] },
        ],
      },
    ],
  },

  "context-managers": {
    kind: "scene",
    title: "What with does",
    frames: [
      {
        caption: "Entering the `with` block calls `__enter__`. Whatever it returns becomes the `as` name.",
        panels: [
          { kind: "flow", id: "f", dir: "col", steps: [{ label: "__enter__()", sub: "start the clock", tone: "hi" }, { label: "body: total = sum(...)" }, { label: "__exit__()" }] },
          { kind: "vars", id: "v", title: "Names", items: [{ name: "t", value: "Timer object" }] },
        ],
      },
      {
        caption: "The body runs as normal.",
        panels: [{ kind: "flow", id: "f", dir: "col", steps: [{ label: "__enter__()", tone: "dim" }, { label: "body: total = sum(...)", tone: "hi" }, { label: "__exit__()" }] }],
      },
      {
        caption: "Leaving the block calls `__exit__`, **even if the body raised an error**. Clean-up can't be forgotten.",
        panels: [
          { kind: "flow", id: "f", dir: "col", steps: [{ label: "__enter__()", tone: "dim" }, { label: "body", tone: "dim" }, { label: "__exit__()", sub: "stop the clock, print", tone: "ok" }] },
          { kind: "output", id: "o", title: "Output", lines: ["Took 0.0021 seconds", "Total: 4999950000"] },
        ],
      },
      {
        caption: "`@contextmanager` does the same with a generator: code before `yield` is enter, the `finally` part is exit.",
        panels: [
          { kind: "code", id: "c", code: "@contextmanager\ndef borrowed(book):\n    print(f\"Checked out: {book}\")\n    try:\n        yield book\n    finally:\n        print(f\"Returned: {book}\")", line: 5, marks: [3, 7] },
        ],
      },
    ],
  },

  "dataclasses-type-hints": {
    kind: "scene",
    title: "@dataclass writes the boring parts",
    frames: [
      {
        caption: "You list the fields with their types. Type hints are notes for people and tools; Python doesn't enforce them.",
        panels: [{ kind: "boxes", id: "b", boxes: [{ label: "@dataclass class Student", items: ["name: str", "marks: int", "subjects: list[str] = []"], tone: "hi" }] }],
      },
      {
        caption: "The decorator writes `__init__`, `__repr__` and `__eq__` for you.",
        panels: [
          {
            kind: "boxes",
            id: "b",
            boxes: [
              {
                label: "@dataclass class Student",
                items: ["name: str", "marks: int", "subjects: list[str] = []"],
                children: [{ label: "generated", items: ["__init__(name, marks, subjects)", "__repr__()", "__eq__(other)"], tone: "ok" }],
              },
            ],
          },
        ],
      },
      {
        caption: "Two students with the same field values are equal, and printing shows every field.",
        panels: [
          { kind: "output", id: "o", title: "Output", lines: ["Student(name='Asha', marks=82, subjects=['Maths', 'Physics'])", "True True"] },
        ],
      },
      {
        caption: "`frozen=True` makes objects read-only: assigning to a field raises an error.",
        panels: [{ kind: "flow", id: "f", steps: [{ label: "p.x = 5" }, { label: "FrozenInstanceError", tone: "bad" }] }],
      },
    ],
  },

  "itertools-functools": {
    kind: "scene",
    title: "Ready-made loop tools",
    frames: [
      {
        caption: "`accumulate` gives a running total: each answer adds the next item.",
        panels: [
          { kind: "row", id: "in", title: "[100, 50, 25]", cells: [100, 50, 25] },
          { kind: "row", id: "out", title: "accumulate(...)", cells: [100, 150, 175], ok: [0, 1, 2] },
        ],
      },
      {
        caption: "`groupby` groups **neighbours** that are equal. The last chai is a new group, because coffee came between.",
        panels: [
          { kind: "row", id: "in", title: "orders", cells: ["chai", "chai", "coffee", "chai"], hi: [0, 1], ok: [2], bad: [3] },
          { kind: "output", id: "o", title: "groups", lines: ["[('chai', 2), ('coffee', 1), ('chai', 1)]"] },
        ],
      },
      {
        caption: "`reduce` folds a list into one value: ((1 × 2) × 3) × 4 = 24.",
        panels: [{ kind: "flow", id: "f", steps: [{ label: "1 × 2", sub: "2" }, { label: "× 3", sub: "6" }, { label: "× 4", sub: "24", tone: "ok" }] }],
      },
      {
        caption: "`@lru_cache` remembers answers. `ways(5)` computes each smaller answer once, then just looks it up.",
        panels: [
          {
            kind: "table",
            id: "t",
            title: "the cache",
            head: ["call", "answer"],
            rows: [
              { k: "ways(1)", v: 1 },
              { k: "ways(0)", v: 1 },
              { k: "ways(2)", v: 2 },
              { k: "ways(3)", v: 3 },
              { k: "ways(4)", v: 5 },
              { k: "ways(5)", v: 8, tone: "ok" },
            ],
          },
          { kind: "note", id: "n", text: "Without the cache, `ways(60)` would make trillions of calls." },
        ],
      },
    ],
  },

  asyncio: {
    kind: "scene",
    title: "Three orders, one cook",
    frames: [
      {
        caption: "`gather` starts all three orders. Each one prints Start, then hits `await` and lets the others run.",
        panels: [
          { kind: "grid", id: "g", title: "time (seconds)", colLabels: ["0.0", "0.1", "0.2", "0.3"], rowLabels: ["chai", "bun maska", "samosa"], cells: [["S", "", "", ""], ["S", "", "", ""], ["S", "", "", ""]], hi: [[0, 0], [1, 0], [2, 0]] },
          { kind: "output", id: "o", title: "Output", lines: ["Start chai", "Start bun maska", "Start samosa"] },
        ],
      },
      {
        caption: "While they all wait, nothing is blocked. Samosa's 0.1s wait ends first.",
        panels: [
          { kind: "grid", id: "g", title: "time (seconds)", colLabels: ["0.0", "0.1", "0.2", "0.3"], rowLabels: ["chai", "bun maska", "samosa"], cells: [["S", "…", "", ""], ["S", "…", "", ""], ["S", "✓", "", ""]], ok: [[2, 1]] },
          { kind: "output", id: "o", title: "Output", lines: ["Start chai", "Start bun maska", "Start samosa", "Done samosa"] },
        ],
      },
      {
        caption: "Then bun maska at 0.2s and chai at 0.3s. The waits **overlap**, so the total is 0.3s, not 0.1 + 0.2 + 0.3 = 0.6s.",
        panels: [
          {
            kind: "grid",
            id: "g",
            title: "time (seconds)",
            colLabels: ["0.0", "0.1", "0.2", "0.3"],
            rowLabels: ["chai", "bun maska", "samosa"],
            cells: [["S", "…", "…", "✓"], ["S", "…", "✓", ""], ["S", "✓", "", ""]],
            ok: [[0, 3], [1, 2], [2, 1]],
          },
          { kind: "output", id: "o", title: "Output", lines: ["Done samosa", "Done bun maska", "Done chai", "['chai', 'bun maska', 'samosa']"] },
        ],
      },
      {
        caption: "`gather` returns the results in the order you **passed** them, not the order they finished.",
        panels: [{ kind: "row", id: "r", title: "results", cells: ["'chai'", "'bun maska'", "'samosa'"], ok: [0, 1, 2] }],
      },
    ],
  },

  "big-o": {
    kind: "scene",
    title: "Finding one name among many",
    frames: [
      {
        caption: "`x in some_list` checks items one by one. The last name needs every check: **O(n)**.",
        panels: [{ kind: "row", id: "r", title: "names (list)", cells: ["s0", "s1", "s2", "s3", "s4", "…", "s4999"], indexes: false, dim: [0, 1, 2, 3, 4, 5], hi: [6], pointers: { "5,000 checks": 6 } }],
      },
      {
        caption: "`x in some_set` computes where the name would be and jumps there: **O(1)**, whatever the size.",
        panels: [
          { kind: "flow", id: "f", steps: [{ label: "'student4999'" }, { label: "hash()", tone: "hi" }, { label: "bucket 731", sub: "1 check", tone: "ok" }] },
        ],
      },
      {
        caption: "Grow the input 10× and see what happens to the work.",
        panels: [
          {
            kind: "grid",
            id: "g",
            title: "steps",
            colLabels: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
            rowLabels: ["n = 10", "n = 100", "n = 1000"],
            cells: [
              [1, 3, 10, 100],
              [1, 7, 100, "10,000"],
              [1, 10, "1,000", "1,000,000"],
            ],
            bad: [[2, 3]],
            ok: [[2, 0], [2, 1]],
          },
        ],
      },
      {
        caption: "A loop inside a loop over the same data is O(n²): 1,000 items means a million steps.",
        panels: [{ kind: "code", id: "c", code: "for a in items:          # n times\n    for b in items:      # n times each\n        compare(a, b)    # n × n steps", line: 3 }],
      },
    ],
  },

  "project-library": {
    kind: "scene",
    title: "Borrowing a book",
    frames: [
      {
        caption: "The `Library` keeps a dictionary from book id to `Book` object, so finding a book is instant.",
        panels: [
          {
            kind: "table",
            id: "t",
            title: "library.books",
            rows: [
              { k: "'B1'", v: "Book('Godaan', borrowed_by=None)" },
              { k: "'B2'", v: "Book('Malgudi Days', borrowed_by=None)" },
            ],
          },
        ],
      },
      {
        caption: "`borrow(\"B1\", \"Asha\")` finds the book, checks it's free, and records who has it.",
        panels: [
          {
            kind: "table",
            id: "t",
            title: "library.books",
            rows: [
              { k: "'B1'", v: "Book('Godaan', borrowed_by='Asha')", tone: "ok" },
              { k: "'B2'", v: "Book('Malgudi Days', borrowed_by=None)" },
            ],
          },
        ],
      },
      {
        caption: "Anything wrong raises a `LibraryError`, and the caller's `except` turns it into a friendly message.",
        panels: [
          {
            kind: "flow",
            id: "f",
            dir: "col",
            steps: [
              { label: "borrow('B9', 'Ravi')", sub: "no such id → LibraryError", tone: "bad" },
              { label: "borrow('B1', 'Ravi')", sub: "already borrowed → LibraryError", tone: "bad" },
              { label: "except LibraryError as e: print(e)", tone: "ok" },
            ],
          },
        ],
      },
    ],
  },
};

export default withChats(V, CHATS);
