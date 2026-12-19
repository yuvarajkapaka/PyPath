import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "project-expense-tracker",
  level: 2,
  kind: "project",
  title: "Project: Expense tracker",
  summary: "Track daily spends, save them to a file and print a neat report.",
  glyph: "₹",
  topic: "Project",
  minutes: 30,

  visual: VISUALS["project-expense-tracker"],
  talk: TALKS["project-expense-tracker"],

  idea: {
    text: [
      "Time to build something real: an **expense tracker** that remembers your spends in a file, even after the program stops.",
      "It uses almost everything from Level 2: **files** to save, **error handling** for bad lines and missing files, **dictionaries** and **comprehensions** to group spends, and **f-string formatting** for a tidy report.",
      "You'll build it in three parts: save one expense, load them all back safely, then turn them into a report.",
    ],
    example: {
      title: "The month-end khata",
      text: [
        "Many shops keep a *khata*, a notebook where every purchase is written down as it happens.",
        "At month end, the shopkeeper adds it all up by category. Your program does the same, but never loses the notebook and never makes adding mistakes.",
      ],
    },
  },

  example: {
    intro: "A complete mini version. Type expenses in the Input box as `category,amount`, one per line, finish with `done`, then press Run.",
    code: `FILE = "expenses.csv"

# Start fresh each run so the demo is predictable
open(FILE, "w").close()

def add(category, amount):
    with open(FILE, "a") as f:
        f.write(f"{category},{amount}\\n")

def load():
    rows = []
    with open(FILE) as f:
        for line in f:
            cat, amt = line.strip().split(",")
            rows.append((cat, int(amt)))
    return rows

while True:
    line = input("category,amount (or done): ").strip()
    if line.lower() in ("", "done"):
        break
    cat, amt = line.split(",")
    add(cat.strip().lower(), int(amt))

totals = {}
for cat, amt in load():
    totals[cat] = totals.get(cat, 0) + amt

print()
for cat, amt in sorted(totals.items(), key=lambda kv: -kv[1]):
    print(f"{cat:<10}Rs {amt:>7,}")
print(f"{'TOTAL':<10}Rs {sum(totals.values()):>7,}")
`,
    stdin: "food,250\ntravel,1200\nfood,180\nbills,2300\nfood,95\ndone",
    tryThis: ["Add your own lines in the Input box, like `chai,20`.", "Type `food,abc` and see what breaks. Part 2 fixes this."],
  },

  keyPoints: [
    "Save one record per line, like `food,250`. Simple text files are easy to read back and to check by eye.",
    "Open with `\"a\"` to add a record without wiping the old ones.",
    "Expect bad data: skip lines that don't split into two parts or whose amount isn't a number, and treat a missing file as \"no expenses yet\".",
    "Group with a dictionary: `totals[cat] = totals.get(cat, 0) + amt`.",
  ],
  mistake: {
    title: "Trusting every line in the file",
    wrong: `for line in f:
    cat, amt = line.split(",")
    rows.append((cat, int(amt)))
# one bad line crashes everything`,
    right: `for line in f:
    parts = line.strip().split(",")
    if len(parts) != 2:
        continue
    try:
        rows.append((parts[0], int(parts[1])))
    except ValueError:
        continue`,
    why: "Files get edited by hand, half-written or corrupted. A good loader skips the bad lines and keeps the good ones.",
  },

  predict: {
    code: `totals = {}
for cat, amt in [("food", 200), ("bus", 40), ("food", 60)]:
    totals[cat] = totals.get(cat, 0) + amt
print(totals)
`,
    options: ["{'food': 260, 'bus': 40}", "{'food': 60, 'bus': 40}", "{'food': 200, 'bus': 40, 'food': 60}", "[('food', 260), ('bus', 40)]"],
    answer: 0,
    explanation: "`get(cat, 0)` starts each category at 0, and the second \"food\" adds to the first: 200 + 60 = 260. A dictionary can't have the same key twice.",
  },

  exercises: [
    {
      id: "expense-1",
      title: "Save an expense",
      difficulty: "easy",
      prompt: [
        "Write `add_expense(path, category, amount)` that **adds** one line to the file: the category in lower-case, a comma, then the amount.",
        "`add_expense(\"e.csv\", \"Food\", 250)` adds the line `food,250`. Old lines must stay.",
      ],
      starter: `def add_expense(path, category, amount):
    # Open the file in append mode and write "category,amount\\n"
    pass

add_expense("expenses.csv", "Food", 250)
add_expense("expenses.csv", "Travel", 1200)
print("Saved!")
`,
      tests: `
import os as _os
_p = "_test_exp1.csv"
if _os.path.exists(_p): _os.remove(_p)
add_expense(_p, "Food", 250)
assert _os.path.exists(_p), "add_expense should create the file if it isn't there yet."
add_expense(_p, "Travel", 1200)
with open(_p) as _f: _lines = _f.read().splitlines()
assert _lines == ["food,250", "travel,1200"], f"The file should have the lines ['food,250', 'travel,1200'], but it has {_lines!r}. Use append mode \\"a\\" and lower-case the category."
`,
      hints: [
        "`with open(path, \"a\") as f:` adds to the end, and creates the file if needed.",
        "`f.write(f\"{category.lower()},{amount}\\n\")`",
      ],
      solution: `def add_expense(path, category, amount):
    with open(path, "a") as f:
        f.write(f"{category.lower()},{amount}\\n")

add_expense("expenses.csv", "Food", 250)
add_expense("expenses.csv", "Travel", 1200)
print("Saved!")
`,
    },
    {
      id: "expense-2",
      title: "Load them safely",
      difficulty: "medium",
      prompt: [
        "Write `load_expenses(path)` that returns a list of `(category, amount)` tuples, with the amount as an int.",
        "Return `[]` if the file doesn't exist. Skip empty lines, lines without exactly one comma, and lines whose amount isn't a whole number.",
      ],
      starter: `def load_expenses(path):
    rows = []
    # Read the file safely, skipping bad lines
    return rows

with open("expenses.csv", "w") as f:
    f.write("food,250\\ntravel,abc\\n\\nbills\\nfood,95\\n")
print(load_expenses("expenses.csv"))
print(load_expenses("missing.csv"))
`,
      tests: `
with open("_test_exp2.csv", "w") as _f: _f.write("food,250\\ntravel,abc\\n\\nbills\\nfood,95\\nrent,1,2\\n")
_got = load_expenses("_test_exp2.csv")
assert _got == [("food", 250), ("food", 95)], f"Only the two good lines should load: [('food', 250), ('food', 95)]. You returned {_got!r}."
_got = load_expenses("_no_such_expenses.csv")
assert _got == [], f"A missing file should give [], but you returned {_got!r}."
`,
      hints: [
        "Wrap everything in `try:` / `except FileNotFoundError: return []`. For each line: `parts = line.strip().split(\",\")` and `continue` if `len(parts) != 2`.",
        "Then `try: rows.append((parts[0], int(parts[1])))` with `except ValueError: continue`.",
      ],
      solution: `def load_expenses(path):
    rows = []
    try:
        with open(path) as f:
            for line in f:
                parts = line.strip().split(",")
                if len(parts) != 2:
                    continue
                try:
                    rows.append((parts[0], int(parts[1])))
                except ValueError:
                    continue
    except FileNotFoundError:
        return []
    return rows

with open("expenses.csv", "w") as f:
    f.write("food,250\\ntravel,abc\\n\\nbills\\nfood,95\\n")
print(load_expenses("expenses.csv"))
print(load_expenses("missing.csv"))
`,
    },
    {
      id: "expense-3",
      title: "The month-end report",
      difficulty: "tricky",
      prompt: [
        "Write `report(expenses)`. `expenses` is a list of `(category, amount)` tuples. Return the report as **one string**, with lines joined by `\"\\n\"`:",
        "One line per category with its total, biggest total first, formatted with `f\"{category:<10}Rs {total:>7,}\"`. Then a last line, `f\"{'TOTAL':<10}Rs {grand_total:>7,}\"`.",
        "If two categories have the same total, put them in A→Z order.",
      ],
      starter: `def report(expenses):
    # 1. Add up totals per category in a dictionary
    # 2. Sort: biggest total first, ties A to Z
    # 3. Build the lines and join them with "\\n"
    pass

print(report([("food", 250), ("travel", 1200), ("food", 180), ("bills", 2300)]))
`,
      tests: `
_got = report([("food", 250), ("travel", 1200), ("food", 180), ("bills", 2300)])
_want = "bills     Rs   2,300\\ntravel    Rs   1,200\\nfood      Rs     430\\nTOTAL     Rs   3,930"
assert isinstance(_got, str), f"report should return a string, but it returned {type(_got).__name__}."
assert _got == _want, f"The report doesn't match. Expected:\\n{_want}\\n\\nYours:\\n{_got}"
_got = report([("tea", 50), ("bus", 50)])
assert _got.splitlines()[0].startswith("bus"), f"bus and tea tie on 50, so bus (A to Z) comes first. Your first line was {_got.splitlines()[0]!r}."
assert report([]) == "TOTAL     Rs       0", f"With no expenses, the report is only the TOTAL line. You returned {report([])!r}."
`,
      hints: [
        "Totals: `totals[cat] = totals.get(cat, 0) + amt`. Sort with `sorted(totals.items(), key=lambda kv: (-kv[1], kv[0]))`.",
        "Make a list of lines with the f-string, add the TOTAL line using `sum(totals.values())`, then `return \"\\n\".join(lines)`.",
      ],
      solution: `def report(expenses):
    totals = {}
    for cat, amt in expenses:
        totals[cat] = totals.get(cat, 0) + amt
    ranked = sorted(totals.items(), key=lambda kv: (-kv[1], kv[0]))
    lines = [f"{cat:<10}Rs {total:>7,}" for cat, total in ranked]
    lines.append(f"{'TOTAL':<10}Rs {sum(totals.values()):>7,}")
    return "\\n".join(lines)

print(report([("food", 250), ("travel", 1200), ("food", 180), ("bills", 2300)]))
`,
    },
  ],

  quiz: [
    {
      question: "Which file mode keeps old expenses and adds new ones at the end?",
      options: ["\"r\"", "\"w\"", "\"a\"", "\"x\""],
      answer: 2,
      explanation: "Append mode, `\"a\"`, writes after the existing lines. `\"w\"` would wipe them.",
    },
    {
      question: "What does `totals.get(\"food\", 0)` return if \"food\" isn't a key yet?",
      options: ["None", "0", "An error", "\"food\""],
      answer: 1,
      explanation: "The second argument is the default, so you get 0 and can safely add to it.",
    },
    {
      question: "What does `f\"{1200:>7,}\"` give?",
      options: ["\"  1,200\"", "\"1,200  \"", "\"1200\"", "\"  1200,\""],
      answer: 0,
      explanation: "`,` adds the comma (1,200 is 5 characters) and `>7` right-aligns it in 7 spaces, adding 2 spaces on the left.",
    },
  ],
};

export default lesson;
