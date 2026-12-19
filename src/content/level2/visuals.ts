/** "Picture it" visuals for Level 2. See src/content/visual.ts for the panel kinds. */
import type { SceneVisual } from "../visual.ts";
import { withChats } from "../chat.ts";
import CHATS from "./chats.ts";

const V: Record<string, SceneVisual> = {
  scope: {
    kind: "scene",
    title: "Where names live",
    frames: [
      {
        caption: "Names made at the top level live in the **global** box. Every function can read them.",
        panels: [{ kind: "boxes", id: "b", boxes: [{ label: "global", items: ["society = 'Green Park'", "visitors = 0"], tone: "hi" }] }],
      },
      {
        caption: "Calling `welcome(\"B-204\")` opens a new **local** box inside. `flat` and `guard` live only there.",
        panels: [
          {
            kind: "boxes",
            id: "b",
            boxes: [{ label: "global", items: ["society = 'Green Park'", "visitors = 0"], children: [{ label: "welcome() local", items: ["flat = 'B-204'", "guard = 'Ramesh'"], tone: "hi" }] }],
          },
        ],
      },
      {
        caption: "To find `society`, Python looks in the local box first, then outward: **L**ocal, **E**nclosing, **G**lobal, **B**uilt-in.",
        panels: [
          {
            kind: "boxes",
            id: "b",
            boxes: [
              { label: "built-in", items: ["print, len, range, …"] },
              {
                label: "global",
                items: ["society = 'Green Park'  ← found here", "visitors = 0"],
                tone: "ok",
                children: [{ label: "welcome() local", items: ["flat = 'B-204'", "guard = 'Ramesh'"], tone: "dim" }],
              },
            ],
          },
          { kind: "flow", id: "f", steps: [{ label: "Local", tone: "dim" }, { label: "Enclosing", tone: "dim" }, { label: "Global", tone: "ok" }, { label: "Built-in" }] },
        ],
      },
      {
        caption: "When the call ends, its local box is thrown away. `print(guard)` out here would be a NameError.",
        panels: [
          { kind: "boxes", id: "b", boxes: [{ label: "global", items: ["society = 'Green Park'", "visitors = 0"] }] },
          { kind: "note", id: "n", text: "NameError: name 'guard' is not defined", tone: "bad" },
        ],
      },
      {
        caption: "Assigning inside a function makes a new local name. `global visitors` says \"change the global one instead\".",
        panels: [
          {
            kind: "boxes",
            id: "b",
            boxes: [
              {
                label: "global",
                items: ["society = 'Green Park'", "visitors = 2  ← changed"],
                tone: "ok",
                children: [{ label: "log_visitor() local", items: ["global visitors", "visitors += 1"], tone: "hi" }],
              },
            ],
          },
        ],
      },
    ],
  },

  comprehensions: {
    kind: "scene",
    title: "[m for m in marks if m >= 40]",
    frames: [
      {
        caption: "A comprehension walks through `marks` one item at a time, like a `for` loop.",
        panels: [
          { kind: "row", id: "in", title: "marks", cells: [72, 45, 88, 30, 91], pointers: { m: 0 }, hi: [0] },
          { kind: "row", id: "out", title: "result", cells: [72], indexes: false, ok: [0] },
        ],
      },
      {
        caption: "45 passes `m >= 40`, so it's kept too.",
        panels: [
          { kind: "row", id: "in", title: "marks", cells: [72, 45, 88, 30, 91], pointers: { m: 1 }, hi: [1] },
          { kind: "row", id: "out", title: "result", cells: [72, 45], indexes: false, ok: [1] },
        ],
      },
      {
        caption: "30 fails the `if`, so it's skipped. It never reaches the result.",
        panels: [
          { kind: "row", id: "in", title: "marks", cells: [72, 45, 88, 30, 91], pointers: { m: 3 }, bad: [3] },
          { kind: "row", id: "out", title: "result", cells: [72, 45, 88], indexes: false },
        ],
      },
      {
        caption: "Done: `[72, 45, 88, 91]`. Read it as: **what** to keep, **for** each item, **if** it passes.",
        panels: [
          { kind: "row", id: "in", title: "marks", cells: [72, 45, 88, 30, 91], ok: [0, 1, 2, 4], dim: [3] },
          { kind: "row", id: "out", title: "result", cells: [72, 45, 88, 91], indexes: false, ok: [0, 1, 2, 3] },
          { kind: "flow", id: "f", steps: [{ label: "m", sub: "what" }, { label: "for m in marks", sub: "each item" }, { label: "if m >= 40", sub: "filter" }] },
        ],
      },
      {
        caption: "Curly brackets with `key: value` build a dictionary instead: `{n: len(n) for n in names}`.",
        panels: [
          {
            kind: "table",
            id: "d",
            title: "{n: len(n) for n in names}",
            rows: [
              { k: "'Asha'", v: 4 },
              { k: "'Ravi'", v: 4 },
              { k: "'Meenakshi'", v: 9 },
            ],
          },
        ],
      },
    ],
  },

  "error-handling": {
    kind: "scene",
    title: "split_bill(900, 0)",
    frames: [
      {
        caption: "Python tries the risky line inside `try`. `900 / 0` raises a ZeroDivisionError.",
        panels: [
          {
            kind: "flow",
            id: "f",
            dir: "col",
            steps: [{ label: "try: share = total / people", tone: "bad", sub: "ZeroDivisionError!" }, { label: "except ZeroDivisionError" }, { label: "else" }, { label: "finally" }],
          },
        ],
      },
      {
        caption: "Instead of crashing, Python jumps to the matching `except` block. `else` is skipped because there was an error.",
        panels: [
          {
            kind: "flow",
            id: "f",
            dir: "col",
            steps: [
              { label: "try: share = total / people", tone: "dim" },
              { label: "except ZeroDivisionError", tone: "ok", sub: "runs" },
              { label: "else", tone: "dim", sub: "skipped" },
              { label: "finally" },
            ],
          },
          { kind: "output", id: "o", title: "Output", lines: ["Can't split a bill between 0 people!"] },
        ],
      },
      {
        caption: "`finally` **always** runs, error or not. It's the place for clean-up.",
        panels: [
          {
            kind: "flow",
            id: "f",
            dir: "col",
            steps: [
              { label: "try: share = total / people", tone: "dim" },
              { label: "except ZeroDivisionError", tone: "dim" },
              { label: "else", tone: "dim" },
              { label: "finally", tone: "ok", sub: "always runs" },
            ],
          },
          { kind: "output", id: "o", title: "Output", lines: ["Can't split a bill between 0 people!", "-- done --", "None"] },
        ],
      },
      {
        caption: "With `split_bill(900, 3)` nothing goes wrong: `try`, then `else`, then `finally`.",
        panels: [
          {
            kind: "flow",
            id: "f",
            dir: "col",
            steps: [
              { label: "try: share = total / people", tone: "ok" },
              { label: "except ZeroDivisionError", tone: "dim", sub: "skipped" },
              { label: "else", tone: "ok" },
              { label: "finally", tone: "ok" },
            ],
          },
          { kind: "output", id: "o", title: "Output", lines: ["Split worked", "-- done --", "300.0"] },
        ],
      },
      {
        caption: "`raise` sends your own error up to whoever called. A `try` there can catch it.",
        panels: [
          {
            kind: "stack",
            id: "s",
            title: "Error travels up",
            items: [
              { label: "withdraw(500, 800)", detail: "raise ValueError(...)", tone: "bad" },
              { label: "main: try / except ValueError", detail: "caught here", tone: "ok" },
            ],
          },
        ],
      },
    ],
  },

  "lambda-map-filter": {
    kind: "scene",
    title: "Functions that take functions",
    frames: [
      {
        caption: "`lambda p: p[1]` is a tiny function with no name: give it a pair, get back the runs.",
        panels: [{ kind: "flow", id: "f", steps: [{ label: "('Virat', 82)" }, { label: "lambda p: p[1]", tone: "hi" }, { label: "82", tone: "ok" }] }],
      },
      {
        caption: "`map` runs the function on **every** item and collects the answers.",
        panels: [
          { kind: "row", id: "in", title: "scores", cells: ["Rohit 45", "Virat 82", "Gill 12", "Rahul 60"], indexes: false },
          { kind: "flow", id: "f", steps: [{ label: "map(lambda p: p[1], scores)", tone: "hi" }] },
          { kind: "row", id: "out", title: "runs", cells: [45, 82, 12, 60], indexes: false, ok: [0, 1, 2, 3] },
        ],
      },
      {
        caption: "`filter` keeps only the items where the function says True: 50 runs or more.",
        panels: [
          { kind: "row", id: "in", title: "scores", cells: ["Rohit 45", "Virat 82", "Gill 12", "Rahul 60"], indexes: false, ok: [1, 3], dim: [0, 2] },
          { kind: "flow", id: "f", steps: [{ label: "filter(lambda p: p[1] >= 50, scores)", tone: "hi" }] },
          { kind: "row", id: "out", title: "fifties", cells: ["Virat 82", "Rahul 60"], indexes: false, ok: [0, 1] },
        ],
      },
      {
        caption: "`sorted(..., key=...)` compares the **keys** instead of the items. `reverse=True` puts the biggest first.",
        panels: [
          {
            kind: "row",
            id: "in",
            title: "sorted(scores, key=lambda p: p[1], reverse=True)",
            cells: ["Virat 82", "Rahul 60", "Rohit 45", "Gill 12"],
            keys: ["v", "ra", "ro", "g"],
            indexes: false,
            ok: [0, 1, 2, 3],
          },
          { kind: "note", id: "n", text: "`map` and `filter` are lazy: wrap them in `list()` to see the items." },
        ],
      },
    ],
  },

  modules: {
    kind: "scene",
    title: "Borrowing from Python's toolboxes",
    frames: [
      {
        caption: "A module is a file full of ready-made tools. `import math` brings in the whole toolbox under the name `math`.",
        panels: [
          { kind: "boxes", id: "b", boxes: [{ label: "your program", items: ["math → module"], children: [{ label: "math", items: ["sqrt", "ceil", "pi", "…"], tone: "hi" }] }] },
          { kind: "note", id: "n", text: "Use it with a dot: `math.sqrt(144)` gives 12.0." },
        ],
      },
      {
        caption: "`from statistics import mean` copies just one tool into your program, so you write `mean(...)` with no dot.",
        panels: [
          {
            kind: "boxes",
            id: "b",
            boxes: [
              { label: "your program", items: ["math → module", "mean → function"], tone: "hi" },
              { label: "statistics", items: ["mean  ← taken", "median", "mode", "…"] },
            ],
          },
        ],
      },
      {
        caption: "`import random as rnd` gives the module a shorter nickname.",
        panels: [{ kind: "flow", id: "f", steps: [{ label: "random", sub: "real name" }, { label: "as" }, { label: "rnd", sub: "your nickname", tone: "ok" }] }],
      },
      {
        caption: "Python finds a module once and remembers it. Importing it again is free.",
        panels: [
          {
            kind: "table",
            id: "t",
            title: "Common toolboxes",
            rows: [
              { k: "math", v: "sqrt, ceil, pi" },
              { k: "random", v: "randint, choice, shuffle" },
              { k: "datetime", v: "date, timedelta" },
              { k: "statistics", v: "mean, median" },
            ],
          },
        ],
      },
    ],
  },

  "file-handling": {
    kind: "scene",
    title: "Writing and reading shopping.txt",
    frames: [
      {
        caption: "`open(..., \"w\")` creates the file, or **empties** it if it exists. Then `write` adds text.",
        panels: [
          { kind: "flow", id: "f", steps: [{ label: "open('shopping.txt', 'w')", tone: "hi" }, { label: "write" }] },
          { kind: "output", id: "file", title: "shopping.txt", lines: ["rice", "dal"] },
        ],
      },
      {
        caption: "`\"a\"` (append) keeps what's there and adds to the end.",
        panels: [
          { kind: "flow", id: "f", steps: [{ label: "open('shopping.txt', 'a')", tone: "hi" }, { label: "write" }] },
          { kind: "output", id: "file", title: "shopping.txt", lines: ["rice", "dal", "ghee"] },
        ],
      },
      {
        caption: "Reading gives each line **with** its `\\n`. `line.strip()` removes it.",
        panels: [
          { kind: "row", id: "r", title: "lines read", cells: ["'rice\\n'", "'dal\\n'", "'ghee\\n'"], indexes: false },
          { kind: "row", id: "s", title: "after strip()", cells: ["'rice'", "'dal'", "'ghee'"], indexes: false, ok: [0, 1, 2] },
        ],
      },
      {
        caption: "`with` closes the file for you when the block ends, even if an error happens inside.",
        panels: [
          {
            kind: "flow",
            id: "f",
            dir: "col",
            steps: [{ label: "with open(...) as f:", sub: "file opened" }, { label: "    ...use f...", tone: "hi" }, { label: "(block ends)", sub: "file closed", tone: "ok" }],
          },
        ],
      },
    ],
  },

  "classes-objects": {
    kind: "scene",
    title: "One class, two tickets",
    frames: [
      {
        caption: "A **class** is a blueprint. It says what every ticket has and can do, but it isn't a ticket yet.",
        panels: [{ kind: "boxes", id: "b", boxes: [{ label: "class TrainTicket", items: ["__init__(passenger, train, fare)", "confirm()", "senior_fare()"], tone: "hi" }] }],
      },
      {
        caption: "`TrainTicket(\"Asha\", \"Rajdhani\", 1450)` builds an **object**. `__init__` fills in its data through `self`.",
        panels: [
          {
            kind: "boxes",
            id: "b",
            boxes: [
              { label: "class TrainTicket", items: ["confirm()", "senior_fare()"] },
              { label: "t1", items: ["passenger = 'Asha'", "train = 'Rajdhani'", "fare = 1450", "confirmed = False"], tone: "hi" },
            ],
          },
        ],
      },
      {
        caption: "A second object has its **own** copy of the data.",
        panels: [
          {
            kind: "boxes",
            id: "b",
            boxes: [
              { label: "class TrainTicket", items: ["confirm()", "senior_fare()"] },
              { label: "t1", items: ["passenger = 'Asha'", "train = 'Rajdhani'", "fare = 1450", "confirmed = False"] },
              { label: "t2", items: ["passenger = 'Ravi'", "train = 'Shatabdi'", "fare = 980", "confirmed = False"], tone: "hi" },
            ],
          },
        ],
      },
      {
        caption: "`t1.confirm()` runs the method with `self = t1`, so only t1 changes.",
        panels: [
          {
            kind: "boxes",
            id: "b",
            boxes: [
              { label: "class TrainTicket", items: ["confirm()  ← self = t1", "senior_fare()"] },
              { label: "t1", items: ["passenger = 'Asha'", "train = 'Rajdhani'", "fare = 1450", "confirmed = True"], tone: "ok" },
              { label: "t2", items: ["passenger = 'Ravi'", "train = 'Shatabdi'", "fare = 980", "confirmed = False"] },
            ],
          },
          { kind: "output", id: "o", title: "Output", lines: ["Confirmed: Asha on the Rajdhani", "True False"] },
        ],
      },
    ],
  },

  inheritance: {
    kind: "scene",
    title: "Which toll() runs?",
    frames: [
      {
        caption: "`Bus` and `Truck` inherit from `Vehicle`: they get all its methods for free.",
        panels: [
          {
            kind: "boxes",
            id: "b",
            boxes: [{ label: "Vehicle", items: ["toll() → 100", "describe()"], children: [{ label: "Bus(Vehicle)", items: ["toll() → 250"] }, { label: "Truck(Vehicle)", items: ["toll() → 150 × axles"] }] }],
          },
        ],
      },
      {
        caption: "For a plain `Vehicle`, Python finds `toll()` in Vehicle itself: 100.",
        panels: [
          {
            kind: "boxes",
            id: "b",
            boxes: [{ label: "Vehicle", items: ["toll() → 100  ✓", "describe()"], tone: "ok", children: [{ label: "Bus(Vehicle)", items: ["toll() → 250"], tone: "dim" }, { label: "Truck(Vehicle)", items: ["toll() → 150 × axles"], tone: "dim" }] }],
          },
          { kind: "output", id: "o", title: "Output", lines: ["KA01 1234 pays Rs 100"] },
        ],
      },
      {
        caption: "For a `Bus`, Python looks in Bus **first**. Bus has its own `toll()`, so it wins: 250. That's overriding.",
        panels: [
          {
            kind: "boxes",
            id: "b",
            boxes: [{ label: "Vehicle", items: ["toll() → 100", "describe()  ✓"], children: [{ label: "Bus(Vehicle)", items: ["toll() → 250  ✓"], tone: "ok" }, { label: "Truck(Vehicle)", items: ["toll() → 150 × axles"], tone: "dim" }] }],
          },
          { kind: "flow", id: "f", steps: [{ label: "Bus", tone: "ok", sub: "found toll()" }, { label: "Vehicle", sub: "found describe()" }] },
          { kind: "output", id: "o", title: "Output", lines: ["KA01 1234 pays Rs 100", "MH12 9876 pays Rs 250"] },
        ],
      },
      {
        caption: "Truck's `__init__` calls `super().__init__(number)` so Vehicle still stores the number. With 3 axles the toll is 450.",
        panels: [
          {
            kind: "boxes",
            id: "b",
            boxes: [{ label: "Vehicle", items: ["__init__: self.number", "describe()"], children: [{ label: "Bus(Vehicle)", items: ["toll() → 250"], tone: "dim" }, { label: "Truck(Vehicle)", items: ["__init__ → super().__init__", "toll() → 150 × 3"], tone: "ok" }] }],
          },
          { kind: "output", id: "o", title: "Output", lines: ["KA01 1234 pays Rs 100", "MH12 9876 pays Rs 250", "TN09 5555 pays Rs 450"] },
        ],
      },
    ],
  },

  "dunder-methods": {
    kind: "scene",
    title: "Operators call special methods",
    frames: [
      {
        caption: "When you write `salary + bonus`, Python really calls `salary.__add__(bonus)`.",
        panels: [{ kind: "flow", id: "f", steps: [{ label: "salary + bonus" }, { label: "salary.__add__(bonus)", tone: "hi" }, { label: "Money(50000)", tone: "ok" }] }],
      },
      {
        caption: "`print(...)` asks the object for text by calling `__str__`.",
        panels: [
          { kind: "flow", id: "f", steps: [{ label: "print(m)" }, { label: "m.__str__()", tone: "hi" }, { label: "'Rs 50,000'", tone: "ok" }] },
          { kind: "output", id: "o", title: "Output", lines: ["Rs 50,000"] },
        ],
      },
      {
        caption: "Every operator has its own dunder (double underscore) method.",
        panels: [
          {
            kind: "table",
            id: "t",
            title: "You write → Python calls",
            rows: [
              { k: "a + b", v: "a.__add__(b)" },
              { k: "a == b", v: "a.__eq__(b)" },
              { k: "a < b", v: "a.__lt__(b)" },
              { k: "len(a)", v: "a.__len__()" },
              { k: "str(a)", v: "a.__str__()" },
            ],
          },
        ],
      },
      {
        caption: "`sorted` only needs `<`. Because Money has `__lt__`, a list of Money sorts by rupees.",
        panels: [
          { kind: "row", id: "r", title: "sorted([Money(300), Money(20), Money(1000)])", cells: ["Rs 20", "Rs 300", "Rs 1,000"], keys: [20, 300, 1000], indexes: false, ok: [0, 1, 2] },
        ],
      },
    ],
  },

  "formatting-regex": {
    kind: "scene",
    title: "Format specs and patterns",
    frames: [
      {
        caption: "After the `:` inside `{ }`: `<` left, `^` centre, `>` right, then a width. `.2f` means 2 decimals.",
        panels: [
          {
            kind: "table",
            id: "t",
            title: "f\"{item:<14}|{qty:^5}|{price * qty:>10.2f}\"",
            rows: [
              { k: "item:<14", v: "'Paneer Tikka  '" },
              { k: "qty:^5", v: "'  3  '" },
              { k: "price*qty:>10.2f", v: "'    748.50'" },
            ],
          },
          { kind: "output", id: "o", title: "Output", lines: ["Paneer Tikka  |  3  |    748.50"] },
        ],
      },
      {
        caption: "`,` adds thousands separators and `%` turns 0.873 into a percent.",
        panels: [
          {
            kind: "table",
            id: "t",
            title: "More specs",
            rows: [
              { k: "1428627663:,", v: "1,428,627,663" },
              { k: "0.873:.1%", v: "87.3%" },
            ],
          },
        ],
      },
      {
        caption: "A regex is a pattern. `\\d+` means \"one or more digits\". `re.findall` returns every match.",
        panels: [
          { kind: "note", id: "s", text: "`Your OTP is 482915. Call 98450 12345 for help. Ref 77.`" },
          { kind: "row", id: "m", title: "re.findall(r\"\\d+\", sms)", cells: ["'482915'", "'98450'", "'12345'", "'77'"], indexes: false, ok: [0, 1, 2, 3] },
        ],
      },
      {
        caption: "`\\b\\d{6}\\b` means exactly six digits standing alone. `re.search` finds the first one: the OTP.",
        panels: [
          { kind: "row", id: "m", title: "candidates", cells: ["'482915'", "'98450'", "'12345'", "'77'"], indexes: false, ok: [0], dim: [1, 2, 3] },
          { kind: "flow", id: "f", steps: [{ label: "\\b", sub: "edge" }, { label: "\\d{6}", sub: "6 digits", tone: "hi" }, { label: "\\b", sub: "edge" }] },
        ],
      },
    ],
  },

  "project-expense-tracker": {
    kind: "scene",
    title: "From typed lines to a report",
    frames: [
      {
        caption: "Each typed line like `food,250` is split at the comma and appended to the file.",
        panels: [
          { kind: "flow", id: "f", steps: [{ label: "'food,250'" }, { label: "split(',')" }, { label: "('food', 250)", tone: "ok" }] },
          { kind: "output", id: "file", title: "expenses.csv", lines: ["food,250", "travel,1200", "food,180", "bills,2300", "food,95"] },
        ],
      },
      {
        caption: "`load()` reads the rows back. A dictionary adds up each category: food = 250 + 180 + 95.",
        panels: [
          { kind: "output", id: "file", title: "expenses.csv", lines: ["food,250", "travel,1200", "food,180", "bills,2300", "food,95"] },
          {
            kind: "table",
            id: "t",
            title: "totals",
            rows: [
              { k: "'food'", v: 525, tone: "hi" },
              { k: "'travel'", v: 1200 },
              { k: "'bills'", v: 2300 },
            ],
          },
        ],
      },
      {
        caption: "`sorted(..., key=lambda kv: -kv[1])` puts the biggest spend first. The format specs line up the columns.",
        panels: [
          { kind: "output", id: "o", title: "Report", lines: ["bills     Rs   2,300", "travel    Rs   1,200", "food      Rs     525", "TOTAL     Rs   4,025"] },
        ],
      },
    ],
  },
};

export default withChats(V, CHATS);
