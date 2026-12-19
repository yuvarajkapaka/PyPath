import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "strings",
  level: 1,
  title: "Strings",
  summary: "f-strings, slicing and handy text methods.",
  glyph: "f\"{ }\"",
  topic: "Strings",
  minutes: 15,

  visual: VISUALS["strings"],
  talk: TALKS["strings"],

  idea: {
    text: [
      "A **string** is text: letters, digits or symbols inside quotes.",
      "Each character has a position number called an **index**, starting at 0. You can cut out pieces with **slicing**.",
      "Methods like `.upper()` give you changed copies of the text, and **f-strings** let you drop variables right into a sentence.",
    ],
    example: {
      title: "A train ticket's PNR",
      text: [
        "A PNR looks like `PNR4521897`. The first 3 characters say what it is, and the rest is the actual number.",
        "The railway computer reads it by cutting the text into parts. Slicing lets your code do the same thing.",
      ],
    },
  },

  example: {
    intro: "Play with a passenger's name and ticket number.",
    code: `name = "priya sharma"
pnr = "PNR4521897"
seat = 42

print(name.title())      # Priya Sharma
print(name.upper())      # PRIYA SHARMA
print(len(pnr))          # how many characters

print(pnr[0])            # first character
print(pnr[3:])           # from index 3 to the end
print(pnr[-3:])          # the last 3 characters

# f-string: put variables right inside the text
print(f"{name.title()} has seat {seat} on ticket {pnr}")
`,
    tryThis: ["Print `pnr[3:6]`. Which characters do you get?", "Try `name.replace(\"sharma\", \"rao\")`."],
  },

  keyPoints: [
    "Indexes start at 0. In `\"chai\"`, `\"c\"` is at 0 and `\"i\"` is at 3. Negative indexes count from the end: `[-1]` is the last character.",
    "Slicing `text[start:end]` gives the characters from `start` up to, but **not including**, `end`.",
    "Useful methods: `.upper()`, `.lower()`, `.title()`, `.strip()` (removes spaces at both ends), `.replace(old, new)` and `.split()`.",
    "f-strings: put `f` before the quote and variables inside `{ }`, like `f\"Hi {name}\"`.",
    "Strings never change in place. A method gives you a new string, so save it: `name = name.upper()`.",
  ],
  mistake: {
    title: "Forgetting the f in an f-string",
    wrong: `total = 120
print("Total: {total}")`,
    right: `total = 120
print(f"Total: {total}")`,
    why: "Without the `f`, Python prints the curly brackets as plain text: `Total: {total}`.",
  },

  predict: {
    code: `word = "CRICKET"
print(word[0:3])
print(word[-1])
`,
    options: ["CRI\nT", "CRIC\nT", "CRI\nE", "RIC\nK"],
    answer: 0,
    explanation: "`[0:3]` takes indexes 0, 1 and 2 (it stops before 3), giving `CRI`. `[-1]` is the last character, `T`.",
  },

  exercises: [
    {
      id: "strings-1",
      title: "Shout the order",
      difficulty: "easy",
      prompt: [
        "The kitchen can't hear! Make a variable `loud` that holds `order` in CAPITAL letters, then print it.",
      ],
      starter: `order = "masala dosa"

# Make loud, then print it
`,
      tests: `
assert loud == "MASALA DOSA", f"loud should be 'MASALA DOSA', but it is {loud!r}."
assert "MASALA DOSA" in __output__, "Print loud so the kitchen can hear it."
`,
      hints: ["There's a string method that makes every letter a capital.", "`loud = order.upper()` and then `print(loud)`."],
      solution: `order = "masala dosa"

loud = order.upper()
print(loud)
`,
    },
    {
      id: "strings-2",
      title: "Receipt line",
      difficulty: "medium",
      prompt: [
        "Use an **f-string** to make `line` read exactly: `3 x Samosa = Rs 36`.",
        "Work out the 36 inside the f-string from `qty` and `price`. Then print `line`.",
      ],
      starter: `item = "Samosa"
qty = 3
price = 12

# Make line with an f-string
`,
      tests: `
assert line == "3 x Samosa = Rs 36", f"line should be '3 x Samosa = Rs 36', but it is {line!r}."
assert 'f"' in __source__ or "f'" in __source__, "Use an f-string: put f right before the opening quote."
assert "36" not in __source__, "Let Python work out 36 by putting qty * price inside { }."
_r = __rerun__({"qty = 3": "qty = 5"})
assert _r["line"] == "5 x Samosa = Rs 60", "When qty is 5 the line should say '5 x Samosa = Rs 60'. Use the variables inside { }."
`,
      hints: [
        "Inside an f-string, anything in `{ }` is worked out by Python, even maths like `{qty * price}`.",
        "`line = f\"{qty} x {item} = Rs {qty * price}\"`",
      ],
      solution: `item = "Samosa"
qty = 3
price = 12

line = f"{qty} x {item} = Rs {qty * price}"
print(line)
`,
    },
    {
      id: "strings-3",
      title: "Mask the phone number",
      difficulty: "tricky",
      prompt: [
        "For privacy, apps show only the last 4 digits of a phone number.",
        "Make `masked` from `phone`: a `*` for every hidden digit, then the last 4 digits. For `\"9876543210\"` it should be `\"******3210\"`.",
        "It should work for numbers of any length, so use `len()` and slicing.",
      ],
      starter: `phone = "9876543210"

# Make masked


print(masked)
`,
      tests: `
assert masked == "******3210", f"masked should be '******3210', but it is {masked!r}."
_r = __rerun__({'phone = "9876543210"': 'phone = "08012345"'})
assert _r["masked"] == "****2345", f"For phone '08012345' masked should be '****2345', but got {_r['masked']!r}. Use len(phone) instead of a fixed number."
`,
      hints: [
        "`phone[-4:]` gives the last 4 characters. `\"*\" * 3` gives `\"***\"`.",
        "`masked = \"*\" * (len(phone) - 4) + phone[-4:]`",
      ],
      solution: `phone = "9876543210"

masked = "*" * (len(phone) - 4) + phone[-4:]

print(masked)
`,
    },
  ],

  quiz: [
    {
      question: "What is `\"python\"[1]`?",
      options: ["\"p\"", "\"y\"", "\"t\"", "An error"],
      answer: 1,
      explanation: "Indexes start at 0, so index 1 is the second character: `y`.",
    },
    {
      question: "What does this print?",
      code: `print("  hello  ".strip())`,
      options: ["  hello  ", "hello  ", "hello", "  hello"],
      answer: 2,
      explanation: "`.strip()` removes spaces from both ends, so you get just `hello`.",
    },
    {
      question: "What does this print?",
      code: `name = "Asha"
print(f"Hi {name}!")`,
      options: ["Hi {name}!", "Hi Asha!", "Hi name!", "f\"Hi Asha!\""],
      answer: 1,
      explanation: "In an f-string, `{name}` is replaced by the value of `name`.",
    },
  ],
};

export default lesson;
