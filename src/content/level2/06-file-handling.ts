import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "file-handling",
  level: 2,
  title: "File handling",
  summary: "Save data to files and read it back.",
  glyph: "open()",
  topic: "Files",
  minutes: 15,
  depth: "outline",

  visual: VISUALS["file-handling"],
  talk: TALKS["file-handling"],

  idea: {
    text: [
      "Files let your program remember things after it stops. `open(name, mode)` opens a file: `\"r\"` to read, `\"w\"` to write (it wipes the file first) and `\"a\"` to add to the end.",
      "Always use `with open(...) as f:`. It closes the file for you, even if an error happens. (In PyPath, files live in your browser's memory while the page is open.)",
    ],
    example: {
      title: "A diary",
      text: ["Opening a diary with `\"w\"` is like tearing out every page before writing. `\"a\"` adds a new entry after what's already there."],
    },
  },

  example: {
    intro: "Write a shopping list, add to it, then read it back two ways.",
    code: `with open("shopping.txt", "w") as f:
    f.write("rice\\n")
    f.write("dal\\n")

with open("shopping.txt", "a") as f:
    f.write("ghee\\n")

with open("shopping.txt") as f:
    for line in f:
        print("-", line.strip())

with open("shopping.txt") as f:
    items = f.read().splitlines()
print(len(items), "items:", items)
`,
  },

  keyPoints: [
    "`\"w\"` creates or **overwrites** a file, `\"a\"` appends to it, and `\"r\"` (the default) reads it.",
    "`f.write(text)` doesn't add a new line, so add `\"\\n\"` yourself. `line.strip()` removes it again when reading.",
    "Opening a file that doesn't exist for reading raises `FileNotFoundError`. Catch it if the file might be missing.",
  ],
  mistake: {
    title: "Opening with \"w\" inside a loop",
    wrong: `for item in ["rice", "dal"]:
    with open("list.txt", "w") as f:
        f.write(item + "\\n")
# list.txt only has: dal`,
    right: `with open("list.txt", "w") as f:
    for item in ["rice", "dal"]:
        f.write(item + "\\n")
# list.txt has: rice, dal`,
    why: "Every `open(..., \"w\")` wipes the file. Open it once, outside the loop (or use `\"a\"` to add).",
  },

  predict: {
    code: `with open("note.txt", "w") as f:
    f.write("Hi")
    f.write("There")

with open("note.txt") as f:
    print(f.read())
`,
    options: ["HiThere", "Hi\nThere", "Hi There", "There"],
    answer: 0,
    explanation: "`write` adds exactly what you give it. With no `\"\\n\"` and no space, the two pieces sit right next to each other.",
  },

  exercises: [
    {
      id: "files-1",
      title: "Save the list",
      difficulty: "easy",
      prompt: [
        "Write `save_items(path, items)` that writes every item into the file at `path`, **one item per line**.",
        "Saving again should replace the old list.",
      ],
      starter: `def save_items(path, items):
    # Open the file with "w" and write each item plus "\\n"
    pass

save_items("shopping.txt", ["rice", "dal", "ghee"])
print("Saved!")
`,
      tests: `
import os as _os
_p = "_test_items.txt"
if _os.path.exists(_p): _os.remove(_p)
save_items(_p, ["rice", "dal", "ghee"])
assert _os.path.exists(_p), "save_items should create the file at path."
with open(_p) as _f: _txt = _f.read()
assert _txt.splitlines() == ["rice", "dal", "ghee"], f"The file should have rice, dal and ghee on separate lines, but it contains {_txt!r}."
save_items(_p, ["chai"])
with open(_p) as _f: _txt = _f.read()
assert _txt.splitlines() == ["chai"], f"Saving again should replace the old list, but the file contains {_txt!r}."
`,
      hints: ["Start with `with open(path, \"w\") as f:`.", "Inside: `for item in items:` then `f.write(item + \"\\n\")`."],
      solution: `def save_items(path, items):
    with open(path, "w") as f:
        for item in items:
            f.write(item + "\\n")

save_items("shopping.txt", ["rice", "dal", "ghee"])
with open("shopping.txt") as f:
    print(f.read())
`,
    },
    {
      id: "files-2",
      title: "Add up the spends",
      difficulty: "medium",
      prompt: [
        "A file has one spend per line, like `chai,20`. Write `total_spent(path)` that returns the total of all the amounts as an int.",
        "Skip empty lines.",
      ],
      starter: `def total_spent(path):
    total = 0
    # Read each line, split on ",", add the amount
    return total

with open("spends.txt", "w") as f:
    f.write("chai,20\\nsamosa,30\\n\\nbus,15\\n")
print(total_spent("spends.txt"))
`,
      tests: `
with open("_test_spends.txt", "w") as _f: _f.write("chai,20\\nsamosa,30\\n\\nbus,15\\n")
_got = total_spent("_test_spends.txt")
assert _got == 65, f"20 + 30 + 15 = 65, but total_spent returned {_got!r}."
with open("_test_spends2.txt", "w") as _f: _f.write("rent,12000\\n")
assert total_spent("_test_spends2.txt") == 12000, f"A file with just rent,12000 should give 12000, but you returned {total_spent('_test_spends2.txt')!r}."
`,
      hints: [
        "Loop with `for line in f:`, do `line = line.strip()`, and `continue` if it's empty.",
        "`name, amount = line.split(\",\")` then `total += int(amount)`.",
      ],
      solution: `def total_spent(path):
    total = 0
    with open(path) as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            name, amount = line.split(",")
            total += int(amount)
    return total

with open("spends.txt", "w") as f:
    f.write("chai,20\\nsamosa,30\\n\\nbus,15\\n")
print(total_spent("spends.txt"))
`,
    },
    {
      id: "files-3",
      title: "Read scores safely",
      difficulty: "tricky",
      prompt: [
        "Write `read_scores(path)` that returns a list of ints, one for each line of the file.",
        "If the file doesn't exist, return `[]` instead of crashing. Skip lines that aren't whole numbers.",
      ],
      starter: `def read_scores(path):
    # Handle a missing file, and skip bad lines
    pass

with open("scores.txt", "w") as f:
    f.write("90\\nabc\\n75\\n\\n60\\n")
print(read_scores("scores.txt"))
print(read_scores("no_such_file.txt"))
`,
      tests: `
with open("_test_scores.txt", "w") as _f: _f.write("90\\nabc\\n75\\n\\n60\\n")
_got = read_scores("_test_scores.txt")
assert _got == [90, 75, 60], f"Expected [90, 75, 60] (skipping 'abc' and the empty line), but you returned {_got!r}."
_got = read_scores("_this_file_does_not_exist.txt")
assert _got == [], f"A missing file should give [], but you returned {_got!r}."
`,
      hints: [
        "Wrap the `with open(...)` in `try:` and add `except FileNotFoundError: return []`.",
        "For each line, `try: scores.append(int(line))` and `except ValueError: pass`.",
      ],
      solution: `def read_scores(path):
    scores = []
    try:
        with open(path) as f:
            for line in f:
                try:
                    scores.append(int(line))
                except ValueError:
                    pass
    except FileNotFoundError:
        return []
    return scores

with open("scores.txt", "w") as f:
    f.write("90\\nabc\\n75\\n\\n60\\n")
print(read_scores("scores.txt"))
print(read_scores("no_such_file.txt"))
`,
    },
  ],

  quiz: [
    {
      question: "Which mode adds to the end of a file without deleting what's there?",
      options: ["\"r\"", "\"w\"", "\"a\"", "\"x\""],
      answer: 2,
      explanation: "`\"a\"` means append. `\"w\"` would wipe the file first.",
    },
    {
      question: "Why use `with open(...) as f:`?",
      options: ["It's faster", "It closes the file automatically, even after an error", "It's the only way to read files", "It makes a backup"],
      answer: 1,
      explanation: "When the `with` block ends, for any reason, Python closes the file for you.",
    },
    {
      question: "What happens with `open(\"missing.txt\")` if the file doesn't exist?",
      options: ["It returns None", "It creates the file", "It raises FileNotFoundError", "It returns an empty string"],
      answer: 2,
      explanation: "Reading mode needs the file to exist. Catch `FileNotFoundError` if it might be missing.",
    },
  ],
};

export default lesson;
