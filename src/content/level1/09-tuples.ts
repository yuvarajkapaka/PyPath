import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "tuples",
  level: 1,
  title: "Tuples",
  summary: "Fixed groups of values, and unpacking them.",
  glyph: "( , )",
  topic: "Collections",
  minutes: 10,

  visual: VISUALS["tuples"],
  talk: TALKS["tuples"],

  idea: {
    text: [
      "A **tuple** is like a list that can't be changed. You write it with round brackets: `(12.97, 77.59)`.",
      "Use tuples for values that belong together and shouldn't change, like a location or a date.",
      "You can **unpack** a tuple into separate variables in one line: `lat, lon = location`.",
    ],
    example: {
      title: "Your date of birth",
      text: [
        "Your date of birth (day, month and year) is fixed. Nobody should add a fourth part or change the month by mistake.",
        "A tuple keeps values like that locked together, and Python will stop anyone who tries to change them.",
      ],
    },
  },

  example: {
    intro: "Read, unpack and count the items in a few tuples.",
    code: `dob = (15, 8, 1998)            # day, month, year
print("Born in", dob[2])

day, month, year = dob         # unpacking
print(f"{day}/{month}/{year}")

best = ("Kohli", 82)           # a (name, runs) pair
name, runs = best
print(name, "scored", runs)

print(len(dob), "parts")
print("8 appears", dob.count(8), "time(s)")

# The swap trick uses tuples behind the scenes
a, b = 1, 2
a, b = b, a
print(a, b)
`,
    tryThis: ["Add a line `dob[0] = 16`. What error do you get?", "Make a tuple with your own birthday and unpack it."],
  },

  keyPoints: [
    "Make a tuple with `( )`: `point = (3, 4)`. A tuple with one item needs a comma: `(5,)`.",
    "Read items with an index, just like a list: `point[0]`.",
    "You can't change, add or remove items. Trying to gives a TypeError.",
    "Unpacking: `x, y = point` puts each item in its own variable. The number of names must match.",
    "Tuples are great for fixed records, and for giving back several values from a function.",
  ],
  mistake: {
    title: "Trying to change a tuple",
    wrong: `rgb = (255, 0, 0)
rgb[1] = 128          # TypeError`,
    right: `rgb = (255, 0, 0)
rgb = (255, 128, 0)   # make a new tuple instead`,
    why: "Tuples are locked. If you need a different value, make a new tuple. If it changes often, use a list instead.",
  },

  predict: {
    code: `seat = ("S4", 32, "Window")
coach, number, side = seat
print(number + 1, coach)
`,
    options: ["33 S4", "S4 33", "32 S4", "An error"],
    answer: 0,
    explanation: "Unpacking puts \"S4\" in coach, 32 in number and \"Window\" in side. So it prints 32 + 1 and then the coach.",
  },

  exercises: [
    {
      id: "tuples-1",
      title: "Pin a location",
      difficulty: "easy",
      prompt: [
        "Make a tuple `taj_mahal` holding the latitude `27.1751` and the longitude `78.0421`, in that order.",
        "Then print just the latitude, using an index.",
      ],
      starter: `# Make the tuple, then print the latitude
`,
      tests: `
assert isinstance(taj_mahal, tuple), f"taj_mahal should be a tuple (use round brackets), but it is a {type(taj_mahal).__name__}."
assert taj_mahal == (27.1751, 78.0421), f"taj_mahal should be (27.1751, 78.0421), but it is {taj_mahal!r}."
assert "27.1751" in __output__ and "78.0421" not in __output__, "Print only the latitude: print(taj_mahal[0])"
`,
      hints: ["A tuple uses round brackets with a comma between the values.", "`taj_mahal = (27.1751, 78.0421)` then `print(taj_mahal[0])`."],
      solution: `taj_mahal = (27.1751, 78.0421)
print(taj_mahal[0])
`,
    },
    {
      id: "tuples-2",
      title: "Unpack the scorecard",
      difficulty: "medium",
      prompt: [
        "Unpack `match` into `team`, `runs`, `wickets` and `overs` in **one line**.",
        "Then print: `India scored 287/6 in 50 overs`",
      ],
      starter: `match = ("India", 287, 6, 50)

# Unpack in one line, then print the summary
`,
      tests: `
assert "team,runs,wickets,overs=match" in __source__.replace(" ", ""), "Unpack all four in one line: team, runs, wickets, overs = match"
assert (team, runs, wickets, overs) == ("India", 287, 6, 50), "Unpack in the right order: team, runs, wickets, overs."
assert "India scored 287/6 in 50 overs" in __output__, "Print exactly: India scored 287/6 in 50 overs"
`,
      hints: ["Put four names on the left of `=`, separated by commas.", "Then: `print(f\"{team} scored {runs}/{wickets} in {overs} overs\")`."],
      solution: `match = ("India", 287, 6, 50)

team, runs, wickets, overs = match
print(f"{team} scored {runs}/{wickets} in {overs} overs")
`,
    },
    {
      id: "tuples-3",
      title: "Fastest train",
      difficulty: "tricky",
      prompt: [
        "Each tuple in `trains` is `(name, hours)`. Loop through them, unpack each one, and find the train that takes the fewest hours.",
        "Store its **name** in `fastest`. Here that's `\"Rajdhani\"`.",
      ],
      starter: `trains = [("Shatabdi", 8.5), ("Rajdhani", 7.25), ("Duronto", 7.75)]

fastest = None
# Find the fastest train


print("Fastest:", fastest)
`,
      tests: `
assert fastest == "Rajdhani", f"The fastest train is 'Rajdhani', but fastest is {fastest!r}."
_r = __rerun__({'trains = [("Shatabdi", 8.5), ("Rajdhani", 7.25), ("Duronto", 7.75)]': 'trains = [("A", 3), ("B", 9), ("C", 1.5), ("D", 2)]'})
assert _r["fastest"] == "C", f"For a different list the fastest should be 'C', but got {_r['fastest']!r}. Don't hard-code the name."
`,
      hints: [
        "Keep track of the best time so far. Start with the first train, or with a very big number like `best_hours = 999`.",
        "`for name, hours in trains:` then `if hours < best_hours:` update both `best_hours` and `fastest`.",
      ],
      solution: `trains = [("Shatabdi", 8.5), ("Rajdhani", 7.25), ("Duronto", 7.75)]

fastest = None
best_hours = 999
for name, hours in trains:
    if hours < best_hours:
        best_hours = hours
        fastest = name

print("Fastest:", fastest)
`,
    },
  ],

  quiz: [
    {
      question: "Which one is a tuple?",
      options: ["[1, 2]", "(1, 2)", "{1, 2}", "\"1, 2\""],
      answer: 1,
      explanation: "Round brackets make a tuple. Square brackets make a list, and curly brackets make a set.",
    },
    {
      question: "What happens when this runs?",
      code: `t = (1, 2, 3)
t.append(4)`,
      options: ["t becomes (1, 2, 3, 4)", "AttributeError", "t becomes [1, 2, 3, 4]", "Nothing happens"],
      answer: 1,
      explanation: "Tuples can't change, so they don't have an `append` method. Python says: 'tuple' object has no attribute 'append'.",
    },
    {
      question: "After `a, b = (7, 9)`, what is `a`?",
      options: ["(7, 9)", "7", "9", "An error"],
      answer: 1,
      explanation: "Unpacking gives the first item to the first name: a is 7 and b is 9.",
    },
  ],
};

export default lesson;
