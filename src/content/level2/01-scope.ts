import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "scope",
  level: 2,
  title: "Scope",
  summary: "Where a variable lives, and who can see it.",
  glyph: "LEGB",
  topic: "Functions",
  minutes: 15,
  depth: "full",

  visual: VISUALS["scope"],
  talk: TALKS["scope"],

  idea: {
    text: [
      "**Scope** means *where* a name can be seen. A variable made inside a function is **local**: it only lives while that function runs.",
      "A variable made outside every function is **global**. Any function can read it. To *change* a global from inside a function you must write `global name` first, but returning a value is usually cleaner.",
      "When Python looks for a name it checks inside the function first (**L**ocal), then any outer function (**E**nclosing), then the file (**G**lobal), then Python's own names (**B**uilt-in). This order is called **LEGB**.",
    ],
    example: {
      title: "The housing society notice board",
      text: [
        "A note stuck on your own front door is only seen by people at your flat. That's local.",
        "A notice on the society's main board is seen by every flat. That's global. Anyone can read it, but only the secretary should change it.",
      ],
    },
  },

  example: {
    intro: "A global the function reads, a local that disappears, a global that's changed with `global`, and the cleaner `return` way.",
    code: `society = "Green Park"          # global: every function can read it

def welcome(flat):
    guard = "Ramesh"            # local: only lives inside welcome()
    print(f"{guard} welcomes you to flat {flat}, {society}")

welcome("B-204")

visitors = 0

def log_visitor():
    global visitors             # we want to change the global one
    visitors += 1

log_visitor()
log_visitor()
print("Visitors today:", visitors)

def cart_total(prices):
    total = 0                   # a fresh local every call
    for p in prices:
        total += p
    return total                # hand the answer back

print("Cart:", cart_total([40, 60, 25]))
`,
    tryThis: [
      "Add `print(guard)` at the very end. What error do you get, and why?",
      "Remove the `global visitors` line and run again.",
    ],
  },

  keyPoints: [
    "Variables created inside a function are **local**. They vanish when the function ends.",
    "Functions can **read** global variables without doing anything special.",
    "To **change** a global inside a function, write `global name` first. Without it, assigning makes a new local instead.",
    "Prefer passing values in as parameters and sending results out with `return`. It's easier to read and test.",
    "Python looks names up in **LEGB** order: Local, Enclosing, Global, Built-in.",
  ],
  mistake: {
    title: "Changing a global without saying so",
    wrong: `count = 0

def add_one():
    count = count + 1   # UnboundLocalError

add_one()`,
    right: `count = 0

def add_one(n):
    return n + 1

count = add_one(count)   # 1`,
    why: "Because `count` is assigned inside the function, Python treats it as local in the *whole* function, so it can't read the outer value first. Pass it in and return the new value (or write `global count`).",
  },

  predict: {
    code: `x = 10

def show():
    x = 99
    print("inside:", x)

show()
print("outside:", x)
`,
    options: ["inside: 99\noutside: 10", "inside: 99\noutside: 99", "inside: 10\noutside: 10", "inside: 10\noutside: 99"],
    answer: 0,
    explanation:
      "`x = 99` inside `show` makes a brand-new **local** x. The global x is never touched, so it is still 10 outside.",
  },

  exercises: [
    {
      id: "scope-1",
      title: "Fix the crash",
      difficulty: "easy",
      prompt: [
        "This code crashes with **UnboundLocalError**. Change `add_runs` so it takes **two** parameters, `score` and `runs`, and **returns** the new score.",
        "Then call it like this: `score = add_runs(score, 4)`.",
      ],
      starter: `score = 0

def add_runs(runs):
    score = score + runs     # crashes!

add_runs(4)
print(score)
`,
      tests: `
assert add_runs(0, 4) == 4, f"add_runs(0, 4) should return 4, but it returned {add_runs(0, 4)!r}."
assert add_runs(10, 6) == 16, f"add_runs(10, 6) should return 16, but it returned {add_runs(10, 6)!r}."
assert score == 4, f"After score = add_runs(score, 4), score should be 4, but it is {score!r}."
`,
      hints: [
        "Make `score` a parameter: `def add_runs(score, runs):`. Now it's a local you're allowed to use.",
        "Inside, write `return score + runs`. Outside, store the answer: `score = add_runs(score, 4)`.",
      ],
      solution: `score = 0

def add_runs(score, runs):
    return score + runs

score = add_runs(score, 4)
print(score)
`,
    },
    {
      id: "scope-2",
      title: "Chai stall counter",
      difficulty: "medium",
      prompt: [
        "A chai stall keeps a global counter `cups_sold`. Write `sell(cups)` that adds `cups` to `cups_sold` **and** returns the new total.",
        "You'll need the `global` keyword.",
      ],
      starter: `cups_sold = 0

def sell(cups):
    # Add cups to the global cups_sold, then return the new total
    pass

sell(3)
sell(2)
print("Cups sold:", cups_sold)
`,
      tests: `
cups_sold = 0
_r = sell(3)
assert cups_sold == 3, f"After sell(3), cups_sold should be 3, but it is {cups_sold!r}. Did you write global cups_sold?"
assert _r == 3, f"sell(3) should return the new total 3, but it returned {_r!r}."
_r = sell(4)
assert cups_sold == 7 and _r == 7, f"After sell(3) and sell(4), cups_sold should be 7 and sell should return 7. Got cups_sold={cups_sold!r}, returned {_r!r}."
`,
      hints: [
        "The first line inside the function should be `global cups_sold`.",
        "Then `cups_sold += cups` and `return cups_sold`.",
      ],
      solution: `cups_sold = 0

def sell(cups):
    global cups_sold
    cups_sold += cups
    return cups_sold

sell(3)
sell(2)
print("Cups sold:", cups_sold)
`,
    },
    {
      id: "scope-3",
      title: "A wallet that remembers",
      difficulty: "tricky",
      prompt: [
        "`make_wallet(balance)` returns an inner function `spend(amount)`. Each call takes `amount` out of the balance and **returns what's left**.",
        "If there isn't enough money, don't change the balance and return the text `\"Not enough money\"`.",
        "`balance` lives in the **enclosing** function, so inside `spend` you need `nonlocal balance` to change it (it works like `global`, but for the outer function).",
      ],
      starter: `def make_wallet(balance):
    def spend(amount):
        # Use nonlocal so you can change balance
        pass
    return spend

paytm = make_wallet(500)
print(paytm(120))
print(paytm(300))
print(paytm(100))
`,
      tests: `
_spend = make_wallet(500)
assert callable(_spend), "make_wallet(500) should return the inner spend function."
_a = _spend(120)
assert _a == 380, f"Spending 120 from 500 should return 380, but spend returned {_a!r}."
_b = _spend(300)
assert _b == 80, f"Spending 300 more should leave 80, but spend returned {_b!r}. Is the balance remembered between calls?"
_c = _spend(100)
assert _c == "Not enough money", f"Spending 100 with only 80 left should return 'Not enough money', but it returned {_c!r}."
_d = _spend(80)
assert _d == 0, f"A failed spend shouldn't change the balance, so spending 80 next should return 0. Got {_d!r}."
_other = make_wallet(50)
assert _other(20) == 30, "Each wallet needs its own balance: make_wallet(50) then spending 20 should return 30."
`,
      hints: [
        "Start `spend` with `nonlocal balance`. Then check `if amount > balance:` and return the message.",
        "Otherwise `balance -= amount` and `return balance`.",
      ],
      solution: `def make_wallet(balance):
    def spend(amount):
        nonlocal balance
        if amount > balance:
            return "Not enough money"
        balance -= amount
        return balance
    return spend

paytm = make_wallet(500)
print(paytm(120))
print(paytm(300))
print(paytm(100))
`,
    },
  ],

  quiz: [
    {
      question: "A function does `total = 5`, and there's also a global `total`. What happens?",
      options: [
        "The global changes to 5",
        "A new local `total` is made; the global stays the same",
        "Python raises an error",
        "Both of them change",
      ],
      answer: 1,
      explanation: "Assigning inside a function creates a local name unless you say `global total`. The global is untouched.",
    },
    {
      question: "What does this print?",
      code: `n = 1

def bump():
    global n
    n = n + 1

bump()
bump()
print(n)`,
      options: ["1", "2", "3", "An error"],
      answer: 2,
      explanation: "`global n` lets `bump` change the real n. It runs twice: 1 → 2 → 3.",
    },
    {
      question: "In LEGB, what does the **E** stand for?",
      options: ["Error", "Enclosing (an outer function)", "Export", "Every file"],
      answer: 1,
      explanation: "Enclosing: the function around the current one. Python checks it after Local and before Global.",
    },
  ],
};

export default lesson;
