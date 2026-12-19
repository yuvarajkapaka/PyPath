import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "dictionaries",
  level: 1,
  title: "Dictionaries",
  summary: "Look things up by name: key → value pairs.",
  glyph: "{k: v}",
  topic: "Collections",
  minutes: 16,

  visual: VISUALS["dictionaries"],
  talk: TALKS["dictionaries"],

  idea: {
    text: [
      "A **dictionary** stores pairs: a **key** and its **value**. You look things up by key, not by position.",
      "Keys are usually strings, and each key appears only once.",
      "Dictionaries are perfect for menus (item → price), phonebooks (name → number) and counting things.",
    ],
    example: {
      title: "A chai stall menu card",
      text: [
        "On a menu card you find \"Masala chai\" and read the price next to it. You don't care that it's on the third line.",
        "A dictionary works the same way: give it the key `\"chai\"` and it hands you the value, `15`.",
      ],
    },
  },

  example: {
    intro: "Read, add and change prices on a menu, then count an order.",
    code: `menu = {"chai": 15, "coffee": 25, "samosa": 20}

print("Chai costs", menu["chai"])
menu["vada pav"] = 30          # add a new item
menu["chai"] = 18              # change a price
print(menu)

print(menu.get("lassi", "Not on the menu"))   # safe lookup

for item, price in menu.items():
    print(f"{item}: Rs {price}")

# Count things with a dictionary
order = ["chai", "samosa", "chai", "chai", "samosa"]
counts = {}
for thing in order:
    counts[thing] = counts.get(thing, 0) + 1
print(counts)
`,
    tryThis: ["Try `print(menu[\"lassi\"])`. What error do you get?", "Remove samosa with `del menu[\"samosa\"]`."],
  },

  keyPoints: [
    "Make a dictionary with `{key: value, ...}`.",
    "Read a value with `d[key]`. If the key is missing you get a KeyError.",
    "`d.get(key, default)` is the safe way: it gives you the default when the key is missing.",
    "Add or change a value with `d[key] = value`. Remove one with `del d[key]` or `d.pop(key)`.",
    "Loop over pairs with `for key, value in d.items():`. `key in d` checks whether a key exists.",
  ],
  mistake: {
    title: "Keys must match exactly",
    wrong: `phone = {"Amma": "9845012345"}
print(phone["amma"])        # KeyError`,
    right: `phone = {"Amma": "9845012345"}
print(phone["Amma"])
print(phone.get("amma", "Not saved"))`,
    why: "\"amma\" and \"Amma\" are different keys. Capital letters matter. Use `.get()` when a key might be missing.",
  },

  predict: {
    code: `stock = {"pens": 10, "books": 4}
stock["pens"] -= 3
stock["bags"] = 2
print(stock["pens"], len(stock))
`,
    options: ["7 3", "10 3", "7 2", "13 3"],
    answer: 0,
    explanation: "pens goes from 10 to 7. Adding \"bags\" makes 3 keys in total.",
  },

  exercises: [
    {
      id: "dicts-1",
      title: "Phonebook",
      difficulty: "easy",
      prompt: [
        "Make `phonebook` with two contacts: `\"Amma\"` → `\"9845012345\"` and `\"Ravi\"` → `\"9900112233\"`.",
        "Then add `\"Priya\"` → `\"9123456780\"` on a separate line, and print Ravi's number.",
      ],
      starter: `# Make the phonebook

# Add Priya

# Print Ravi's number
`,
      tests: `
assert phonebook == {"Amma": "9845012345", "Ravi": "9900112233", "Priya": "9123456780"}, f"phonebook should have Amma, Ravi and Priya with the right numbers, but it is {phonebook!r}."
assert "9900112233" in __output__, "Print Ravi's number: print(phonebook['Ravi'])"
`,
      hints: ["Use `{\"Amma\": \"9845012345\", \"Ravi\": \"9900112233\"}`.", "Add with `phonebook[\"Priya\"] = \"9123456780\"` and print with `phonebook[\"Ravi\"]`."],
      solution: `phonebook = {"Amma": "9845012345", "Ravi": "9900112233"}

phonebook["Priya"] = "9123456780"

print(phonebook["Ravi"])
`,
    },
    {
      id: "dicts-2",
      title: "Bill from the menu",
      difficulty: "medium",
      prompt: ["Work out `total`: the cost of everything in `order`, using the prices in `menu`. For this order it's `60`."],
      starter: `menu = {"chai": 15, "coffee": 25, "samosa": 20, "biscuit": 10}
order = ["chai", "samosa", "chai", "biscuit"]

total = 0
# Add up the order


print("Total: Rs", total)
`,
      tests: `
assert total == 60, f"total should be 60, but it is {total!r}."
_r = __rerun__({'order = ["chai", "samosa", "chai", "biscuit"]': 'order = ["coffee", "coffee", "samosa"]'})
assert _r["total"] == 70, f"For coffee, coffee, samosa the total should be 70, but got {_r['total']!r}. Look up each price in menu."
`,
      hints: ["Loop over `order`. For each item, look up its price with `menu[item]`.", "`for item in order:` then `total += menu[item]`."],
      solution: `menu = {"chai": 15, "coffee": 25, "samosa": 20, "biscuit": 10}
order = ["chai", "samosa", "chai", "biscuit"]

total = 0
for item in order:
    total += menu[item]

print("Total: Rs", total)
`,
    },
    {
      id: "dicts-3",
      title: "Count the runs",
      difficulty: "tricky",
      prompt: [
        "`balls` has the runs scored off each ball. Build `counts`: a dictionary saying how many times each score happened. Here that's `{1: 3, 4: 2, 0: 2, 6: 2, 2: 1}`.",
        "Then make `boundaries`: how many 4s and 6s were hit in total. Use `counts` with `.get()` so it works even if there were no sixes.",
      ],
      starter: `balls = [1, 4, 0, 6, 1, 1, 4, 0, 2, 6]

counts = {}
# Count each score


boundaries = 0
print(counts)
print("Boundaries:", boundaries)
`,
      tests: `
assert counts == {1: 3, 4: 2, 0: 2, 6: 2, 2: 1}, f"counts should be {{1: 3, 4: 2, 0: 2, 6: 2, 2: 1}}, but it is {counts!r}."
assert boundaries == 4, f"There were two 4s and two 6s, so boundaries should be 4, but it is {boundaries!r}."
_r = __rerun__({"balls = [1, 4, 0, 6, 1, 1, 4, 0, 2, 6]": "balls = [0, 0, 1, 4]"})
assert _r["counts"] == {0: 2, 1: 1, 4: 1} and _r["boundaries"] == 1, "For [0, 0, 1, 4] counts should be {0: 2, 1: 1, 4: 1} and boundaries should be 1. Does it work when there are no sixes?"
`,
      hints: [
        "For each ball: `counts[b] = counts.get(b, 0) + 1`.",
        "After the loop: `boundaries = counts.get(4, 0) + counts.get(6, 0)`.",
      ],
      solution: `balls = [1, 4, 0, 6, 1, 1, 4, 0, 2, 6]

counts = {}
for b in balls:
    counts[b] = counts.get(b, 0) + 1

boundaries = counts.get(4, 0) + counts.get(6, 0)
print(counts)
print("Boundaries:", boundaries)
`,
    },
  ],

  quiz: [
    {
      question: "What is `len(d)` at the end?",
      code: `d = {"a": 1, "b": 2}
d["c"] = 3`,
      options: ["2", "3", "6", "An error"],
      answer: 1,
      explanation: "Adding the new key \"c\" makes 3 key-value pairs.",
    },
    {
      question: "What does `d.get(\"x\", 0)` give if \"x\" is not a key?",
      options: ["None", "0", "A KeyError", "\"x\""],
      answer: 1,
      explanation: "`.get()` gives back the default (here 0) when the key is missing, without an error.",
    },
    {
      question: "Which one causes a KeyError when the key is missing?",
      options: ["d.get(\"x\")", "d[\"x\"]", "\"x\" in d", "d.get(\"x\", 0)"],
      answer: 1,
      explanation: "Square brackets demand the key exists. `.get()` and `in` are the safe ways to check.",
    },
  ],
};

export default lesson;
