import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "loops",
  level: 1,
  title: "Loops",
  summary: "for, while, range, break and continue.",
  glyph: "for ↻",
  topic: "Control flow",
  minutes: 18,

  visual: VISUALS["loops"],
  talk: TALKS["loops"],

  idea: {
    text: [
      "A **loop** repeats code, so you don't have to write the same lines again and again.",
      "A `for` loop goes through each item in a group, or through numbers using `range()`. A `while` loop keeps going as long as its condition is True.",
      "`break` stops a loop early. `continue` skips straight to the next round.",
    ],
    example: {
      title: "Bowling an over",
      text: [
        "A bowler bowls 6 balls in an over. Nobody writes \"bowl a ball\" six times. You say: repeat 6 times, bowl. That's a `for` loop.",
        "Batting is more like a `while` loop: keep batting **while** you're not out. You don't know in advance how many balls that will take.",
      ],
    },
  },

  example: {
    intro: "Four loops, four ideas. Run it and match each part of the output to its loop.",
    code: `# for loop with range: 1 to 6
for ball in range(1, 7):
    print("Ball", ball)

# for loop over a list
snacks = ["samosa", "vada pav", "pakora"]
for snack in snacks:
    print("Today's special:", snack)

# while loop: save Rs 150 a week until you reach 1000
savings = 0
weeks = 0
while savings < 1000:
    savings += 150
    weeks += 1
print("Weeks needed:", weeks)

# break and continue
for n in range(1, 10):
    if n == 3:
        continue      # skip 3
    if n == 6:
        break         # stop at 6
    print(n, end=" ")
`,
    tryThis: ["Change `range(1, 7)` to `range(0, 20, 5)`.", "Change the savings goal to 5000."],
  },

  keyPoints: [
    "`range(5)` gives 0, 1, 2, 3, 4. `range(1, 6)` gives 1 to 5. `range(0, 10, 2)` counts in steps of 2.",
    "`for item in group:` runs the indented code once for each item.",
    "`while condition:` repeats while the condition is True. Something inside must change it, or the loop never ends.",
    "`break` leaves the loop immediately. `continue` skips the rest of this round.",
    "A common pattern: start a total at 0 before the loop, and add to it inside the loop.",
  ],
  mistake: {
    title: "A while loop that never ends",
    wrong: `count = 1
while count <= 5:
    print(count)`,
    right: `count = 1
while count <= 5:
    print(count)
    count += 1`,
    why: "Nothing changes `count`, so `count <= 5` stays True forever. PyPath stops it after 5 seconds, but a real program would hang.",
  },

  predict: {
    code: `total = 0
for i in range(1, 5):
    total += i
print(total)
`,
    options: ["10", "15", "4", "1 2 3 4"],
    answer: 0,
    explanation: "`range(1, 5)` is 1, 2, 3, 4 (it stops before 5). 1 + 2 + 3 + 4 = 10. The print is outside the loop, so it runs once.",
  },

  exercises: [
    {
      id: "loops-1",
      title: "Times table",
      difficulty: "easy",
      prompt: [
        "Use a `for` loop to print the 7 times table, from `7 x 1 = 7` to `7 x 10 = 70`, one line each.",
      ],
      starter: `n = 7

# Print the times table with a for loop
`,
      tests: `
assert "for " in __source__, "Use a for loop."
_want = [f"7 x {i} = {7 * i}" for i in range(1, 11)]
_missing = [w for w in _want if w not in __lines__]
assert not _missing, f"Some lines are missing or look different. For example, this line should appear: {_missing[0]}"
assert len(__lines__) == 10, f"Print exactly 10 lines. You printed {len(__lines__)}."
`,
      hints: ["`for i in range(1, 11):` gives i = 1 up to 10.", "Inside the loop: `print(f\"{n} x {i} = {n * i}\")`."],
      solution: `n = 7

for i in range(1, 11):
    print(f"{n} x {i} = {n * i}")
`,
    },
    {
      id: "loops-2",
      title: "Total marks",
      difficulty: "medium",
      prompt: [
        "Use a loop to add up all the `marks` into `total`. Don't use `sum()`: build it yourself!",
        "Then make `average` = total divided by the number of subjects.",
      ],
      starter: `marks = [78, 92, 65, 88, 70]

total = 0
# Add up the marks with a loop


average = 0
print("Total:", total, "Average:", average)
`,
      tests: `
assert "sum(" not in __source__, "Build the total with a loop instead of sum()."
assert total == 393, f"total should be 393, but it is {total!r}."
assert abs(average - 78.6) < 1e-9, f"average should be 78.6, but it is {average!r}."
_r = __rerun__({"marks = [78, 92, 65, 88, 70]": "marks = [50, 100]"})
assert _r["total"] == 150 and _r["average"] == 75, "With marks [50, 100] you should get total 150 and average 75. Use len(marks) for the count."
`,
      hints: ["Inside `for m in marks:` add each mark: `total += m`.", "After the loop: `average = total / len(marks)`."],
      solution: `marks = [78, 92, 65, 88, 70]

total = 0
for m in marks:
    total += m

average = total / len(marks)
print("Total:", total, "Average:", average)
`,
    },
    {
      id: "loops-3",
      title: "First big payment",
      difficulty: "tricky",
      prompt: [
        "Go through `payments` in order. Find the **first** payment over 1000, store it in `big`, and stop the loop with `break`.",
        "Also count how many payments you looked at in `checked` (the big one counts too). For this list, `big` is 1200 and `checked` is 4.",
        "If no payment is over 1000, `big` should stay `None`.",
      ],
      starter: `payments = [120, 450, 80, 1200, 300, 2000]

big = None
checked = 0
# Your loop here


print("First big payment:", big, "after checking", checked)
`,
      tests: `
assert "break" in __source__, "Use break to stop once you find it."
assert big == 1200, f"The first payment over 1000 is 1200, but big is {big!r}."
assert checked == 4, f"You should stop after checking 4 payments, but checked is {checked!r}."
_r = __rerun__({"payments = [120, 450, 80, 1200, 300, 2000]": "payments = [5000, 10]"})
assert _r["big"] == 5000 and _r["checked"] == 1, "For [5000, 10], big should be 5000 and checked should be 1."
_r = __rerun__({"payments = [120, 450, 80, 1200, 300, 2000]": "payments = [10, 20, 30]"})
assert _r["big"] is None and _r["checked"] == 3, "For [10, 20, 30], big should stay None and checked should be 3."
`,
      hints: [
        "Add 1 to `checked` at the start of each round. Then use `if p > 1000:` to spot the big one.",
        "Inside the loop: `checked += 1`, then `if p > 1000:` set `big = p` and `break`.",
      ],
      solution: `payments = [120, 450, 80, 1200, 300, 2000]

big = None
checked = 0
for p in payments:
    checked += 1
    if p > 1000:
        big = p
        break

print("First big payment:", big, "after checking", checked)
`,
    },
  ],

  quiz: [
    {
      question: "Which numbers does `range(3)` give?",
      options: ["1, 2, 3", "0, 1, 2", "0, 1, 2, 3", "3"],
      answer: 1,
      explanation: "`range(n)` starts at 0 and stops **before** n. So `range(3)` is 0, 1, 2.",
    },
    {
      question: "How many times does this print \"Hi\"?",
      code: `for i in range(2, 8, 2):
    print("Hi")`,
      options: ["2", "3", "4", "6"],
      answer: 1,
      explanation: "It counts 2, 4, 6 in steps of 2, stopping before 8. That's 3 times.",
    },
    {
      question: "What does `continue` do inside a loop?",
      options: ["Stops the loop completely", "Skips the rest of this round and starts the next one", "Repeats the same round again", "Pauses the program"],
      answer: 1,
      explanation: "`continue` jumps to the next round. `break` is the one that stops the loop completely.",
    },
  ],
};

export default lesson;
