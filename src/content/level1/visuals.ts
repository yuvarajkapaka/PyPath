/** "Picture it" visuals for Level 1. See src/content/visual.ts for the panel kinds. */
import type { SceneVisual } from "../visual.ts";
import { withChats } from "../chat.ts";
import CHATS from "./chats.ts";

const V: Record<string, SceneVisual> = {
  "print-and-variables": {
    kind: "scene",
    title: "Variables are name tags",
    frames: [
      {
        caption: "`stall_name = \"Raju's Chai\"` makes a value and sticks the name tag `stall_name` on it.",
        panels: [
          { kind: "code", id: "code", code: "stall_name = \"Raju's Chai\"\ncups_sold = 42\nprice = 15\nprint(\"Cups:\", cups_sold)\ncups_sold = cups_sold + 8", line: 1 },
          { kind: "vars", id: "mem", title: "Names", items: [{ name: "stall_name", value: "\"Raju's Chai\"", tone: "hi" }] },
        ],
      },
      {
        caption: "Two more tags: `cups_sold` points at 42 and `price` at 15. The `=` means \"store\", not \"equals\".",
        panels: [
          { kind: "code", id: "code", code: "stall_name = \"Raju's Chai\"\ncups_sold = 42\nprice = 15\nprint(\"Cups:\", cups_sold)\ncups_sold = cups_sold + 8", line: 3 },
          {
            kind: "vars",
            id: "mem",
            title: "Names",
            items: [
              { name: "stall_name", value: "\"Raju's Chai\"" },
              { name: "cups_sold", value: 42, tone: "hi" },
              { name: "price", value: 15, tone: "hi" },
            ],
          },
        ],
      },
      {
        caption: "`print` looks up each name and shows its value. The text and the number are separated by a space.",
        panels: [
          { kind: "code", id: "code", code: "stall_name = \"Raju's Chai\"\ncups_sold = 42\nprice = 15\nprint(\"Cups:\", cups_sold)\ncups_sold = cups_sold + 8", line: 4 },
          {
            kind: "vars",
            id: "mem",
            title: "Names",
            items: [
              { name: "stall_name", value: "\"Raju's Chai\"" },
              { name: "cups_sold", value: 42, tone: "hi" },
              { name: "price", value: 15 },
            ],
          },
          { kind: "output", id: "out", title: "Output", lines: ["Cups: 42"] },
        ],
      },
      {
        caption: "The right side runs first: 42 + 8 = 50. Then the tag `cups_sold` moves to the new value 50.",
        panels: [
          { kind: "code", id: "code", code: "stall_name = \"Raju's Chai\"\ncups_sold = 42\nprice = 15\nprint(\"Cups:\", cups_sold)\ncups_sold = cups_sold + 8", line: 5 },
          {
            kind: "vars",
            id: "mem",
            title: "Names",
            items: [
              { name: "stall_name", value: "\"Raju's Chai\"" },
              { name: "cups_sold", value: 50, tone: "ok" },
              { name: "price", value: 15 },
            ],
          },
          { kind: "output", id: "out", title: "Output", lines: ["Cups: 42"] },
        ],
      },
    ],
  },

  "data-types": {
    kind: "scene",
    title: "Every value has a type",
    frames: [
      {
        caption: "Four everyday types: text (`str`), whole numbers (`int`), decimals (`float`) and yes/no (`bool`).",
        panels: [
          {
            kind: "vars",
            id: "mem",
            title: "Values and their types",
            items: [
              { name: "item", value: "\"Notebook\"", type: "str" },
              { name: "quantity", value: 3, type: "int" },
              { name: "price", value: 45.5, type: "float" },
              { name: "in_stock", value: "True", type: "bool" },
            ],
          },
        ],
      },
      {
        caption: "`\"3\"` in quotes is text. `*` on text repeats it, so `\"3\" * 2` gives `\"33\"`, not 6.",
        panels: [
          { kind: "vars", id: "mem", title: "Values and their types", items: [{ name: "qty_text", value: "\"3\"", type: "str", tone: "hi" }] },
          { kind: "flow", id: "f", title: "qty_text * 2", steps: [{ label: "\"3\"", sub: "str" }, { label: "× 2", sub: "repeat" }, { label: "\"33\"", sub: "str", tone: "bad" }] },
        ],
      },
      {
        caption: "`int(\"3\")` converts the text into the number 3. Now `* 2` is real maths: 6.",
        panels: [
          { kind: "vars", id: "mem", title: "Values and their types", items: [{ name: "qty_text", value: "\"3\"", type: "str" }] },
          {
            kind: "flow",
            id: "f",
            title: "int(qty_text) * 2",
            steps: [{ label: "\"3\"", sub: "str" }, { label: "int()", sub: "convert" }, { label: "3", sub: "int", tone: "hi" }, { label: "× 2" }, { label: "6", sub: "int", tone: "ok" }],
          },
        ],
      },
      {
        caption: "You can't glue text and a number with `+`. Convert the number with `str()` first.",
        panels: [
          { kind: "vars", id: "mem", title: "Values and their types", items: [{ name: "total", value: 136.5, type: "float" }] },
          { kind: "flow", id: "f", title: "\"Total: \" + total", steps: [{ label: "\"Total: \"", sub: "str" }, { label: "+" }, { label: "136.5", sub: "float" }, { label: "TypeError", tone: "bad" }] },
          {
            kind: "flow",
            id: "g",
            title: "\"Total: \" + str(total)",
            steps: [{ label: "\"Total: \"", sub: "str" }, { label: "+" }, { label: "\"136.5\"", sub: "str" }, { label: "\"Total: 136.5\"", tone: "ok" }],
          },
        ],
      },
    ],
  },

  strings: {
    kind: "scene",
    title: "A string is a row of characters",
    frames: [
      {
        caption: "Each character has an index, starting at **0**. Negative indexes count back from the end.",
        panels: [{ kind: "row", id: "s", title: "pnr = \"PNR4521897\"", cells: ["P", "N", "R", "4", "5", "2", "1", "8", "9", "7"], indexes: "both" }],
      },
      {
        caption: "`pnr[0]` is the first character, `'P'`. `pnr[-1]` is the last one, `'7'`.",
        panels: [
          { kind: "row", id: "s", title: "pnr = \"PNR4521897\"", cells: ["P", "N", "R", "4", "5", "2", "1", "8", "9", "7"], hi: [0, 9], pointers: { "[0]": 0, "[-1]": 9 }, indexes: "both" },
        ],
      },
      {
        caption: "`pnr[3:]` slices from index 3 to the end: `'4521897'`. The start is included.",
        panels: [
          {
            kind: "row",
            id: "s",
            title: "pnr = \"PNR4521897\"",
            cells: ["P", "N", "R", "4", "5", "2", "1", "8", "9", "7"],
            hi: [3, 4, 5, 6, 7, 8, 9],
            dim: [0, 1, 2],
            pointers: { start: 3 },
            indexes: "both",
          },
        ],
      },
      {
        caption: "`pnr[3:6]` stops **before** index 6, so it gives 3 characters: `'452'`.",
        panels: [
          {
            kind: "row",
            id: "s",
            title: "pnr = \"PNR4521897\"",
            cells: ["P", "N", "R", "4", "5", "2", "1", "8", "9", "7"],
            hi: [3, 4, 5],
            dim: [0, 1, 2, 6, 7, 8, 9],
            pointers: { start: 3, stop: 6 },
            indexes: "both",
          },
        ],
      },
      {
        caption: "An f-string fills each `{ }` with a value. Methods like `.title()` return a **new** string; the old one doesn't change.",
        panels: [
          { kind: "vars", id: "v", title: "Names", items: [{ name: "name", value: "\"priya sharma\"" }, { name: "seat", value: 42 }] },
          {
            kind: "flow",
            id: "f",
            title: "f-string",
            dir: "col",
            steps: [{ label: "f\"{name.title()} has seat {seat}\"" }, { label: "\"Priya Sharma has seat 42\"", tone: "ok" }],
          },
        ],
      },
    ],
  },

  operators: {
    kind: "scene",
    title: "Splitting a bill of 1234 among 5",
    frames: [
      {
        caption: "`/` always gives the exact answer as a decimal: 1234 / 5 = 246.8.",
        panels: [
          { kind: "table", id: "t", title: "bill = 1234, friends = 5", head: ["operator", "result"], rows: [{ k: "bill / friends", v: 246.8, tone: "hi" }] },
        ],
      },
      {
        caption: "`//` keeps only the whole part (246 each), and `%` gives what's left over (4).",
        panels: [
          {
            kind: "table",
            id: "t",
            title: "bill = 1234, friends = 5",
            head: ["operator", "result"],
            rows: [
              { k: "bill / friends", v: 246.8 },
              { k: "bill // friends", v: 246, tone: "hi" },
              { k: "bill % friends", v: 4, tone: "hi" },
            ],
          },
          { kind: "note", id: "n", text: "Check: 246 × 5 + 4 = 1234." },
        ],
      },
      {
        caption: "`*` happens before `+`, just like in school maths. Brackets go first.",
        panels: [
          { kind: "flow", id: "a", title: "10 + 2 * 3", steps: [{ label: "2 * 3", sub: "first", tone: "hi" }, { label: "10 + 6" }, { label: "16", tone: "ok" }] },
          { kind: "flow", id: "b", title: "(10 + 2) * 3", steps: [{ label: "(10 + 2)", sub: "first", tone: "hi" }, { label: "12 * 3" }, { label: "36", tone: "ok" }] },
        ],
      },
      {
        caption: "Comparisons answer a yes/no question, so they give `True` or `False`.",
        panels: [
          {
            kind: "table",
            id: "t",
            title: "Comparisons",
            head: ["question", "answer"],
            rows: [
              { k: "1234 > 1000", v: "True", tone: "ok" },
              { k: "5 == 5", v: "True", tone: "ok" },
              { k: "5 != 5", v: "False", tone: "bad" },
            ],
          },
        ],
      },
      {
        caption: "`score += 5` is a short way to write `score = score + 5`.",
        panels: [
          { kind: "vars", id: "v", title: "score += 5", items: [{ name: "score", value: 15, tone: "ok" }] },
          { kind: "flow", id: "f", steps: [{ label: "score", sub: "10" }, { label: "+ 5" }, { label: "15", tone: "ok" }] },
        ],
      },
    ],
  },

  "input-output": {
    kind: "scene",
    title: "input() always gives text",
    frames: [
      {
        caption: "`input()` shows the question, waits, and returns what was typed as a **string**.",
        panels: [
          { kind: "output", id: "out", title: "Screen", lines: ["What's your name? Meera"] },
          { kind: "vars", id: "v", title: "Names", items: [{ name: "name", value: "\"Meera\"", type: "str", tone: "hi" }] },
        ],
      },
      {
        caption: "Even a number comes back as text: `\"3\"`. You can't do maths with it yet.",
        panels: [
          { kind: "output", id: "out", title: "Screen", lines: ["What's your name? Meera", "How many movie tickets? 3"] },
          { kind: "flow", id: "f", steps: [{ label: "input(...)" }, { label: "\"3\"", sub: "str", tone: "bad" }] },
        ],
      },
      {
        caption: "Wrap it in `int( )` to turn the text into a number you can multiply.",
        panels: [
          { kind: "output", id: "out", title: "Screen", lines: ["What's your name? Meera", "How many movie tickets? 3"] },
          { kind: "flow", id: "f", steps: [{ label: "input(...)" }, { label: "\"3\"", sub: "str" }, { label: "int()" }, { label: "3", sub: "int", tone: "ok" }] },
          {
            kind: "vars",
            id: "v",
            title: "Names",
            items: [
              { name: "name", value: "\"Meera\"", type: "str" },
              { name: "tickets", value: 3, type: "int", tone: "hi" },
              { name: "total", value: 540, type: "int" },
            ],
          },
        ],
      },
      {
        caption: "`sep=` changes what goes between items, and `end=` changes what goes at the end (normally a new line).",
        panels: [
          {
            kind: "output",
            id: "out",
            title: "Screen",
            lines: ["Hi Meera! 3 tickets cost Rs 540.", "Chai | Coffee | Lassi", "Enjoy the movie! Don't forget the popcorn."],
          },
          {
            kind: "table",
            id: "t",
            title: "print options",
            rows: [
              { k: "sep=\" | \"", v: "between items" },
              { k: "end=\"! \"", v: "instead of a new line", tone: "hi" },
            ],
          },
        ],
      },
    ],
  },

  "if-else": {
    kind: "scene",
    title: "Checking marks = 72 from the top",
    frames: [
      {
        caption: "Python tests each condition from the top. `72 >= 90` is False, so it moves on.",
        panels: [
          {
            kind: "flow",
            id: "f",
            dir: "col",
            steps: [
              { label: "marks >= 90 → A+", sub: "False", tone: "bad" },
              { label: "marks >= 75 → A" },
              { label: "marks >= 60 → B" },
              { label: "marks >= 35 → C" },
              { label: "else → Fail" },
            ],
          },
        ],
      },
      {
        caption: "`72 >= 75` is also False. Next branch.",
        panels: [
          {
            kind: "flow",
            id: "f",
            dir: "col",
            steps: [
              { label: "marks >= 90 → A+", sub: "False", tone: "dim" },
              { label: "marks >= 75 → A", sub: "False", tone: "bad" },
              { label: "marks >= 60 → B" },
              { label: "marks >= 35 → C" },
              { label: "else → Fail" },
            ],
          },
        ],
      },
      {
        caption: "`72 >= 60` is True: grade becomes \"B\" and Python **skips every branch below**, even though 72 >= 35 is also true.",
        panels: [
          {
            kind: "flow",
            id: "f",
            dir: "col",
            steps: [
              { label: "marks >= 90 → A+", tone: "dim" },
              { label: "marks >= 75 → A", tone: "dim" },
              { label: "marks >= 60 → B", sub: "True: runs", tone: "ok" },
              { label: "marks >= 35 → C", sub: "skipped", tone: "dim" },
              { label: "else → Fail", sub: "skipped", tone: "dim" },
            ],
          },
          { kind: "vars", id: "v", title: "Names", items: [{ name: "marks", value: 72 }, { name: "grade", value: "\"B\"", tone: "ok" }] },
        ],
      },
      {
        caption: "`and` needs both sides True. 800 <= 500 is False, so the whole test is False and `else` runs.",
        panels: [
          {
            kind: "flow",
            id: "g",
            title: "withdraw <= balance and withdraw % 100 == 0",
            steps: [{ label: "800 <= 500", sub: "False", tone: "bad" }, { label: "and" }, { label: "800 % 100 == 0", sub: "True", tone: "ok" }, { label: "False", tone: "bad" }],
          },
        ],
      },
    ],
  },

  loops: {
    kind: "scene",
    title: "A while loop saving Rs 150 a week",
    frames: [
      {
        caption: "`for ball in range(1, 7)` hands out 1, 2, 3, 4, 5, 6, one per turn. The 7 is not included.",
        panels: [{ kind: "row", id: "r", title: "range(1, 7)", cells: [1, 2, 3, 4, 5, 6], indexes: false, hi: [0], pointers: { ball: 0 } }],
      },
      {
        caption: "Each turn, `ball` moves to the next value and the body runs again.",
        panels: [{ kind: "row", id: "r", title: "range(1, 7)", cells: [1, 2, 3, 4, 5, 6], indexes: false, ok: [0, 1], hi: [2], pointers: { ball: 2 } }],
      },
      {
        caption: "A `while` loop checks its condition **before** every turn. Start: savings = 0, and 0 < 1000 is True.",
        panels: [
          { kind: "code", id: "c", code: "savings = 0\nweeks = 0\nwhile savings < 1000:\n    savings += 150\n    weeks += 1", line: 3 },
          { kind: "vars", id: "v", title: "Names", items: [{ name: "savings", value: 0 }, { name: "weeks", value: 0 }] },
        ],
      },
      {
        caption: "After 3 turns: savings = 450, weeks = 3. Still below 1000, so it keeps going.",
        panels: [
          { kind: "code", id: "c", code: "savings = 0\nweeks = 0\nwhile savings < 1000:\n    savings += 150\n    weeks += 1", line: 5 },
          { kind: "vars", id: "v", title: "Names", items: [{ name: "savings", value: 450, tone: "hi" }, { name: "weeks", value: 3, tone: "hi" }] },
        ],
      },
      {
        caption: "After 7 turns savings = 1050. Now `1050 < 1000` is False, so the loop stops. Weeks needed: 7.",
        panels: [
          { kind: "code", id: "c", code: "savings = 0\nweeks = 0\nwhile savings < 1000:\n    savings += 150\n    weeks += 1", line: 3 },
          { kind: "vars", id: "v", title: "Names", items: [{ name: "savings", value: 1050, tone: "ok" }, { name: "weeks", value: 7, tone: "ok" }] },
          { kind: "note", id: "n", text: "If nothing inside the loop ever made the condition False, it would run forever.", tone: "bad" },
        ],
      },
    ],
  },

  lists: {
    kind: "scene",
    title: "Changing a shopping list",
    frames: [
      {
        caption: "A list keeps items in order. Each one has an index from 0.",
        panels: [{ kind: "row", id: "l", title: "shopping", cells: ["'milk'", "'bread'", "'eggs'"], keys: ["milk", "bread", "eggs"] }],
      },
      {
        caption: "`append(\"tea\")` adds to the end. `insert(0, \"sugar\")` squeezes in at index 0 and pushes the rest right.",
        panels: [
          {
            kind: "row",
            id: "l",
            title: "shopping",
            cells: ["'sugar'", "'milk'", "'bread'", "'eggs'", "'tea'"],
            keys: ["sugar", "milk", "bread", "eggs", "tea"],
            hi: [0, 4],
          },
        ],
      },
      {
        caption: "`remove(\"bread\")` finds the first matching item and takes it out. The items after it shift left.",
        panels: [{ kind: "row", id: "l", title: "shopping", cells: ["'sugar'", "'milk'", "'eggs'", "'tea'"], keys: ["sugar", "milk", "eggs", "tea"] }],
      },
      {
        caption: "`shopping[1] = \"toned milk\"` replaces the item at index 1.",
        panels: [{ kind: "row", id: "l", title: "shopping", cells: ["'sugar'", "'toned milk'", "'eggs'", "'tea'"], keys: ["sugar", "milk", "eggs", "tea"], hi: [1] }],
      },
      {
        caption: "`sort()` puts the items in A-to-Z order, changing this same list.",
        panels: [
          {
            kind: "row",
            id: "l",
            title: "shopping",
            cells: ["'eggs'", "'sugar'", "'tea'", "'toned milk'"],
            keys: ["eggs", "sugar", "tea", "milk"],
            ok: [0, 1, 2, 3],
          },
        ],
      },
      {
        caption: "Careful: `b = shopping` doesn't copy. Both names point at the **same** list, so a change through one shows through the other.",
        panels: [
          {
            kind: "vars",
            id: "alias",
            title: "b = shopping",
            items: [
              { name: "shopping", to: "L" },
              { name: "b", to: "L" },
            ],
            objects: [{ id: "L", value: "['eggs', 'sugar', 'tea', 'toned milk']", type: "list" }],
          },
        ],
      },
    ],
  },

  tuples: {
    kind: "scene",
    title: "Tuples: fixed groups, unpacked",
    frames: [
      {
        caption: "A tuple is like a list in round brackets, but it **can't change** after it's made.",
        panels: [{ kind: "row", id: "t", title: "dob = (15, 8, 1998)", cells: [15, 8, 1998] }],
      },
      {
        caption: "Unpacking hands out the parts in order: `day, month, year = dob`.",
        panels: [
          { kind: "row", id: "t", title: "dob = (15, 8, 1998)", cells: [15, 8, 1998], hi: [0, 1, 2] },
          {
            kind: "vars",
            id: "v",
            title: "day, month, year = dob",
            items: [
              { name: "day", value: 15, tone: "hi" },
              { name: "month", value: 8, tone: "hi" },
              { name: "year", value: 1998, tone: "hi" },
            ],
          },
        ],
      },
      {
        caption: "Trying to change a part fails: `dob[0] = 16` gives a TypeError.",
        panels: [
          { kind: "row", id: "t", title: "dob = (15, 8, 1998)", cells: [15, 8, 1998], bad: [0] },
          { kind: "note", id: "n", text: "TypeError: 'tuple' object does not support item assignment", tone: "bad" },
        ],
      },
      {
        caption: "The swap trick: `a, b = b, a` first builds the tuple `(2, 1)` on the right, then unpacks it.",
        panels: [
          { kind: "flow", id: "f", steps: [{ label: "b, a" }, { label: "(2, 1)", sub: "a tuple", tone: "hi" }, { label: "a, b =" }] },
          {
            kind: "vars",
            id: "v",
            title: "after the swap",
            items: [
              { name: "a", value: 2, tone: "ok" },
              { name: "b", value: 1, tone: "ok" },
            ],
          },
        ],
      },
    ],
  },

  sets: {
    kind: "scene",
    title: "Sets keep one of each",
    frames: [
      {
        caption: "Six votes, but only three different drinks.",
        panels: [{ kind: "row", id: "votes", title: "votes (a list)", cells: ["tea", "coffee", "tea", "juice", "tea", "coffee"] }],
      },
      {
        caption: "`set(votes)` drops the repeats. A set has no order and no indexes.",
        panels: [
          { kind: "row", id: "votes", title: "votes (a list)", cells: ["tea", "coffee", "tea", "juice", "tea", "coffee"], ok: [0, 1, 3], dim: [2, 4, 5] },
          { kind: "boxes", id: "set", boxes: [{ label: "choices = set(votes)", items: ["'tea'  'coffee'  'juice'"], tone: "ok" }] },
        ],
      },
      {
        caption: "Two classes. Ravi and John are in both.",
        panels: [
          {
            kind: "boxes",
            id: "ab",
            boxes: [
              { label: "class_a", items: ["Asha", "Meena", "Ravi", "John"] },
              { label: "class_b", items: ["Ravi", "John", "Farah"] },
            ],
          },
        ],
      },
      {
        caption: "`&` keeps names in **both**, `-` keeps names only in the first, `|` joins everyone without repeats.",
        panels: [
          {
            kind: "table",
            id: "ops",
            title: "Set maths",
            head: ["expression", "result"],
            rows: [
              { k: "class_a & class_b", v: "{'John', 'Ravi'}", tone: "hi" },
              { k: "class_a - class_b", v: "{'Asha', 'Meena'}" },
              { k: "class_a | class_b", v: "{'Asha', 'Farah', 'John', 'Meena', 'Ravi'}", tone: "ok" },
            ],
          },
        ],
      },
      {
        caption: "Asking `\"Kiran\" in class_b` is instant, even for a huge set: Python jumps straight to where it would be.",
        panels: [
          { kind: "boxes", id: "ab", boxes: [{ label: "class_b after add(\"Kiran\")", items: ["Ravi", "John", "Farah", "Kiran"], tone: "hi" }] },
          { kind: "flow", id: "f", steps: [{ label: "\"Kiran\" in class_b" }, { label: "True", tone: "ok" }] },
        ],
      },
    ],
  },

  dictionaries: {
    kind: "scene",
    title: "A menu: look up by name",
    frames: [
      {
        caption: "A dictionary pairs each **key** with a **value**. You look things up by key, not by position.",
        panels: [
          {
            kind: "table",
            id: "m",
            title: "menu",
            head: ["key", "value"],
            rows: [
              { k: "'chai'", v: 15 },
              { k: "'coffee'", v: 25 },
              { k: "'samosa'", v: 20 },
            ],
          },
        ],
      },
      {
        caption: "`menu[\"chai\"]` goes straight to the key `'chai'` and gives 15.",
        panels: [
          {
            kind: "table",
            id: "m",
            title: "menu",
            head: ["key", "value"],
            rows: [
              { k: "'chai'", v: 15, tone: "hi" },
              { k: "'coffee'", v: 25 },
              { k: "'samosa'", v: 20 },
            ],
          },
        ],
      },
      {
        caption: "Assigning to a new key adds it. Assigning to an existing key replaces its value.",
        panels: [
          {
            kind: "table",
            id: "m",
            title: "menu",
            head: ["key", "value"],
            rows: [
              { k: "'chai'", v: 18, tone: "hi" },
              { k: "'coffee'", v: 25 },
              { k: "'samosa'", v: 20 },
              { k: "'vada pav'", v: 30, tone: "ok" },
            ],
          },
        ],
      },
      {
        caption: "`menu[\"lassi\"]` crashes with a KeyError. `menu.get(\"lassi\", \"Not on the menu\")` returns the default instead.",
        panels: [
          { kind: "flow", id: "a", title: "menu[\"lassi\"]", steps: [{ label: "'lassi'?" }, { label: "KeyError", tone: "bad" }] },
          { kind: "flow", id: "b", title: "menu.get(\"lassi\", ...)", steps: [{ label: "'lassi'?" }, { label: "\"Not on the menu\"", tone: "ok" }] },
        ],
      },
      {
        caption: "Counting: `counts[thing] = counts.get(thing, 0) + 1`. After the order chai, samosa, chai, chai, samosa:",
        panels: [
          { kind: "row", id: "o", title: "order", cells: ["chai", "samosa", "chai", "chai", "samosa"], indexes: false, ok: [0, 1, 2, 3, 4] },
          {
            kind: "table",
            id: "c",
            title: "counts",
            rows: [
              { k: "'chai'", v: 3, tone: "ok" },
              { k: "'samosa'", v: 2, tone: "ok" },
            ],
          },
        ],
      },
    ],
  },

  functions: {
    kind: "scene",
    title: "Calling gst_price(100, 5)",
    frames: [
      {
        caption: "`def` only **stores** the recipe. Nothing inside runs until you call it.",
        panels: [
          { kind: "code", id: "c", code: "def gst_price(price, rate=18):\n    tax = price * rate / 100\n    return price + tax\n\nprint(gst_price(100, 5))", line: 1 },
          { kind: "stack", id: "s", title: "Calls running", items: [{ label: "main program", tone: "none" }] },
        ],
      },
      {
        caption: "The call `gst_price(100, 5)` opens a fresh box of local names: `price = 100`, `rate = 5`.",
        panels: [
          { kind: "code", id: "c", code: "def gst_price(price, rate=18):\n    tax = price * rate / 100\n    return price + tax\n\nprint(gst_price(100, 5))", line: 1 },
          {
            kind: "stack",
            id: "s",
            title: "Calls running",
            items: [{ label: "gst_price", detail: "price=100  rate=5" }, { label: "main program", tone: "none" }],
          },
        ],
      },
      {
        caption: "Inside, `tax = 100 * 5 / 100 = 5.0`. This `tax` only exists inside the call.",
        panels: [
          { kind: "code", id: "c", code: "def gst_price(price, rate=18):\n    tax = price * rate / 100\n    return price + tax\n\nprint(gst_price(100, 5))", line: 2 },
          {
            kind: "stack",
            id: "s",
            title: "Calls running",
            items: [{ label: "gst_price", detail: "price=100  rate=5  tax=5.0" }, { label: "main program", tone: "none" }],
          },
        ],
      },
      {
        caption: "`return` hands 105.0 back to the caller and the box is thrown away. `print` then shows it.",
        panels: [
          { kind: "code", id: "c", code: "def gst_price(price, rate=18):\n    tax = price * rate / 100\n    return price + tax\n\nprint(gst_price(100, 5))", line: 5 },
          { kind: "stack", id: "s", title: "Calls running", items: [{ label: "main program", detail: "got 105.0 back", tone: "ok" }] },
          { kind: "output", id: "o", title: "Output", lines: ["105.0"] },
        ],
      },
      {
        caption: "Leave out `rate` and the default 18 is used: `gst_price(100)` gives 118.0.",
        panels: [
          { kind: "flow", id: "f", steps: [{ label: "gst_price(100)" }, { label: "price=100, rate=18", sub: "default", tone: "hi" }, { label: "118.0", tone: "ok" }] },
        ],
      },
    ],
  },

  "project-guess-calc": {
    kind: "scene",
    title: "Guessing 13 from 1 to 20",
    frames: [
      {
        caption: "The secret is 13. Every guess is compared with it, and the loop keeps asking until it's right.",
        panels: [
          { kind: "row", id: "r", title: "possible numbers", cells: [1, 3, 5, 7, 9, 10, 11, 13, 15, 17, 20], indexes: false },
          { kind: "vars", id: "v", title: "Names", items: [{ name: "tries", value: 0 }] },
        ],
      },
      {
        caption: "Guess 10: `10 < 13`, so \"Too low!\". Everything up to 10 is ruled out.",
        panels: [
          { kind: "row", id: "r", title: "possible numbers", cells: [1, 3, 5, 7, 9, 10, 11, 13, 15, 17, 20], indexes: false, dim: [0, 1, 2, 3, 4], bad: [5], pointers: { guess: 5 } },
          { kind: "vars", id: "v", title: "Names", items: [{ name: "tries", value: 1, tone: "hi" }] },
          { kind: "output", id: "o", title: "Output", lines: ["Too low!"] },
        ],
      },
      {
        caption: "Guess 15: `15 > 13`, so \"Too high!\". Now only 11 to 14 are left.",
        panels: [
          {
            kind: "row",
            id: "r",
            title: "possible numbers",
            cells: [1, 3, 5, 7, 9, 10, 11, 13, 15, 17, 20],
            indexes: false,
            dim: [0, 1, 2, 3, 4, 5, 9, 10],
            bad: [8],
            pointers: { guess: 8 },
          },
          { kind: "vars", id: "v", title: "Names", items: [{ name: "tries", value: 2, tone: "hi" }] },
          { kind: "output", id: "o", title: "Output", lines: ["Too low!", "Too high!"] },
        ],
      },
      {
        caption: "Guess 13 matches. The `else` branch prints the message and `break` leaves the `while True` loop.",
        panels: [
          {
            kind: "row",
            id: "r",
            title: "possible numbers",
            cells: [1, 3, 5, 7, 9, 10, 11, 13, 15, 17, 20],
            indexes: false,
            dim: [0, 1, 2, 3, 4, 5, 6, 8, 9, 10],
            ok: [7],
            pointers: { guess: 7 },
          },
          { kind: "vars", id: "v", title: "Names", items: [{ name: "tries", value: 3, tone: "ok" }] },
          { kind: "output", id: "o", title: "Output", lines: ["Too low!", "Too high!", "Correct! You got it in 3 tries."] },
        ],
      },
    ],
  },
};

export default withChats(V, CHATS);
