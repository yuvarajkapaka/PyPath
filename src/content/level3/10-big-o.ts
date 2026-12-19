import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "big-o",
  level: 3,
  title: "Big-O: how code scales",
  summary: "Predict how slow code gets as the data grows.",
  glyph: "O(n)",
  topic: "Performance",
  minutes: 16,
  depth: "outline",

  visual: VISUALS["big-o"],
  talk: TALKS["big-o"],

  idea: {
    text: [
      "**Big-O** describes how the work grows as the input grows. O(1) stays the same, O(n) grows in step with the data, and O(n²) grows much faster: double the data, four times the work.",
      "The easiest speed-up is picking the right data structure. `x in a_list` checks items one by one (O(n)), but `x in a_set` or a dictionary lookup jumps straight to the answer (about O(1)).",
    ],
    example: {
      title: "Finding a name in the class register",
      text: ["Reading every name from the top until you find \"Ravi\" is O(n). If every student had a numbered locker, you'd walk straight to theirs: O(1). That's the difference between a list and a set."],
    },
  },

  example: {
    intro: "The same lookup on a list and on a set, then how O(n) and O(n²) grow.",
    code: `import time

names = [f"student{i}" for i in range(5_000)]
names_set = set(names)

start = time.perf_counter()
for _ in range(200):
    "student4999" in names           # O(n): scans the list
list_time = time.perf_counter() - start

start = time.perf_counter()
for _ in range(200):
    "student4999" in names_set       # O(1): jumps straight there
set_time = time.perf_counter() - start

print(f"list: {list_time:.4f}s   set: {set_time:.6f}s")

for n in [10, 100, 1000]:
    print(f"n={n:<5} O(n) steps: {n:<5} O(n²) steps: {n * n:,}")
`,
  },

  keyPoints: [
    "O(1): same time whatever the size (a dictionary lookup). O(n): one pass (a single loop). O(n²): a loop inside a loop over the same data.",
    "`in` on a list is O(n); `in` on a set or dict is about O(1). Turning a list into a set first is often the fix.",
    "Ignore the small stuff: O(2n + 5) is just O(n). Big-O is about the *shape* of growth, not exact seconds.",
  ],
  mistake: {
    title: "A nested loop to find duplicates",
    wrong: `def has_duplicate(items):
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            if items[i] == items[j]:
                return True
    return False        # O(n²)`,
    right: `def has_duplicate(items):
    seen = set()
    for x in items:
        if x in seen:
            return True
        seen.add(x)
    return False        # O(n)`,
    why: "The nested loop compares every pair: 10,000 items means about 50 million comparisons. The set remembers what it has seen, so it's one pass.",
  },

  predict: {
    code: `count = 0
for i in range(4):
    for j in range(4):
        count += 1
print(count)
`,
    options: ["16", "8", "4", "10"],
    answer: 0,
    explanation: "The inner line runs 4 times for each of the 4 outer rounds: 4 × 4 = 16. That's O(n²) in action.",
  },

  exercises: [
    {
      id: "bigo-1",
      title: "Count the steps",
      difficulty: "easy",
      prompt: [
        "Write `steps(kind, n)` that returns how many steps each kind of algorithm takes for `n` items:",
        "`\"constant\"` → 1, `\"linear\"` → n, `\"quadratic\"` → n × n.",
      ],
      starter: `def steps(kind, n):
    pass

for kind in ["constant", "linear", "quadratic"]:
    print(kind, steps(kind, 1000))
`,
      tests: `
assert steps("constant", 1000) == 1, f"constant should always be 1 step, got {steps('constant', 1000)!r}."
assert steps("linear", 1000) == 1000, f"linear for 1000 items is 1000 steps, got {steps('linear', 1000)!r}."
assert steps("quadratic", 1000) == 1_000_000, f"quadratic for 1000 items is 1,000,000 steps, got {steps('quadratic', 1000)!r}."
assert steps("quadratic", 3) == 9 and steps("linear", 3) == 3, "Check small numbers too: quadratic(3) = 9, linear(3) = 3."
`,
      hints: ["Use `if kind == \"constant\":` and so on.", "Return `1`, `n` and `n * n`."],
      solution: `def steps(kind, n):
    if kind == "constant":
        return 1
    if kind == "linear":
        return n
    if kind == "quadratic":
        return n * n

for kind in ["constant", "linear", "quadratic"]:
    print(kind, steps(kind, 1000))
`,
    },
    {
      id: "bigo-2",
      title: "A faster guest check",
      difficulty: "medium",
      prompt: [
        "`invited_guests` works, but it's O(n²): for every arrival it searches the whole invite **list**.",
        "Make it O(n): turn `invite_list` into a **set** once, before the loop. Keep the arrivals in their original order.",
      ],
      starter: `def invited_guests(arrivals, invite_list):
    result = []
    for guest in arrivals:
        if guest in invite_list:       # searches the whole list every time
            result.append(guest)
    return result

print(invited_guests(["Asha", "Ravi", "Zoya"], ["Zoya", "Asha"]))
`,
      tests: `
assert invited_guests(["Asha", "Ravi", "Zoya"], ["Zoya", "Asha"]) == ["Asha", "Zoya"], "Keep only invited guests, in arrival order: ['Asha', 'Zoya']."
class _Guest:
    checks = 0
    def __init__(self, n): self.n = n
    def __eq__(self, other):
        _Guest.checks += 1
        return isinstance(other, _Guest) and self.n == other.n
    def __hash__(self): return hash(self.n)
_inv = [_Guest(i) for i in range(0, 400, 2)]
_arr = [_Guest(i) for i in range(400)]
_Guest.checks = 0
_got = invited_guests(_arr, _inv)
assert [g.n for g in _got] == list(range(0, 400, 2)), "With 400 arrivals, only the 200 invited (even-numbered) guests should be kept, in order."
assert _Guest.checks <= 2000, f"Your function compared guests {_Guest.checks:,} times for 400 arrivals. Make a set from invite_list first, so each check is one quick lookup."
`,
      hints: [
        "Before the loop: `invited = set(invite_list)`.",
        "In the loop, check `if guest in invited:` instead of the list.",
      ],
      solution: `def invited_guests(arrivals, invite_list):
    invited = set(invite_list)
    result = []
    for guest in arrivals:
        if guest in invited:
            result.append(guest)
    return result

print(invited_guests(["Asha", "Ravi", "Zoya"], ["Zoya", "Asha"]))
`,
    },
    {
      id: "bigo-3",
      title: "Two items on budget",
      difficulty: "tricky",
      prompt: [
        "`pair_with_sum(prices, budget)` returns True if **two different items** together cost exactly `budget`. The starter checks every pair: O(n²).",
        "Rewrite it in one pass (O(n)): for each price, check if `budget - price` is in a set of prices you've **already seen**, then add the current price to the set.",
      ],
      starter: `def pair_with_sum(prices, budget):
    for i in range(len(prices)):
        for j in range(i + 1, len(prices)):
            if prices[i] + prices[j] == budget:
                return True
    return False

print(pair_with_sum([100, 250, 400, 150], 500))
`,
      tests: `
assert pair_with_sum([100, 250, 400, 150], 500) is True, "100 + 400 = 500, so this should be True."
assert pair_with_sum([100, 250, 150], 500) is False, "Only one item costs 250, and it can't be used twice: should be False."
assert pair_with_sum([250, 250], 500) is True, "Two different items costing 250 each make 500: should be True."
assert pair_with_sum([], 10) is False, "An empty list has no pairs: should be False."
class _Price(int):
    ops = 0
    def __add__(self, o): _Price.ops += 1; return int(self) + int(o)
    def __radd__(self, o): _Price.ops += 1; return int(o) + int(self)
    def __sub__(self, o): _Price.ops += 1; return int(self) - int(o)
    def __rsub__(self, o): _Price.ops += 1; return int(o) - int(self)
_prices = [_Price(x) for x in range(1, 1201, 2)]
_Price.ops = 0
_r = pair_with_sum(_prices, 7)
assert _r is False, "Two odd prices always add up to an even number, so a budget of 7 is impossible here: should be False."
assert _Price.ops <= 6000, f"Your function did {_Price.ops:,} additions and subtractions for 600 prices. Use one pass with a set of the prices you've already seen."
`,
      hints: [
        "Start with `seen = set()`. In a single loop over `prices`, compute `need = budget - price`.",
        "`if need in seen: return True`, then `seen.add(price)`. After the loop, `return False`.",
      ],
      solution: `def pair_with_sum(prices, budget):
    seen = set()
    for price in prices:
        need = budget - price
        if need in seen:
            return True
        seen.add(price)
    return False

print(pair_with_sum([100, 250, 400, 150], 500))
`,
    },
  ],

  quiz: [
    {
      question: "Two nested loops over the same list of n items are usually…",
      options: ["O(1)", "O(n)", "O(n²)", "O(log n)"],
      answer: 2,
      explanation: "For each of the n items, the inner loop runs about n times: n × n.",
    },
    {
      question: "Which check is fastest for a big collection?",
      options: ["x in a_list", "x in a_set", "a_list.index(x)", "They're all the same"],
      answer: 1,
      explanation: "A set finds an item by its hash, without looking through the others.",
    },
    {
      question: "What is O(3n + 10), simplified?",
      options: ["O(3n)", "O(n)", "O(10)", "O(n²)"],
      answer: 1,
      explanation: "Big-O drops constant multipliers and small added terms. Only the shape of growth matters.",
    },
  ],
};

export default lesson;
