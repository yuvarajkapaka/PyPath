/**
 * Practice arena challenges. They are checked by `npm run verify` just like lesson exercises.
 * To add one: append an object below (ids must be unique across lessons and challenges).
 */
import type { Exercise, LevelId } from "../types.ts";

export interface Challenge extends Exercise {
  level: LevelId;
  topic: string;
}

export const CHALLENGES: Challenge[] = [
  // ---------------------------------------------------------------- Level 1
  {
    id: "ch-chai-bill",
    level: 1,
    topic: "Operators",
    title: "Chai stall bill",
    difficulty: "easy",
    prompt: [
      "A chai stall charges `price` rupees a cup. Write `chai_bill(cups, price=12)` that returns the bill for that many cups.",
      "Buying **10 or more** cups gets **10% off** the whole bill. Round the answer to 2 decimals.",
    ],
    starter: `def chai_bill(cups, price=12):
    pass

print(chai_bill(3))
print(chai_bill(10))
`,
    tests: `
assert chai_bill(3) == 36, f"3 cups at Rs 12 is 36, but you returned {chai_bill(3)!r}."
assert chai_bill(5, 15) == 75, f"5 cups at Rs 15 is 75, but you returned {chai_bill(5, 15)!r}."
assert chai_bill(10) == 108, f"10 cups at Rs 12 is 120, minus 10% = 108, but you returned {chai_bill(10)!r}."
assert chai_bill(20, 10) == 180, f"20 cups at Rs 10 is 200, minus 10% = 180, but you returned {chai_bill(20, 10)!r}."
`,
    hints: ["Start with `total = cups * price`.", "`if cups >= 10: total = total * 0.9`, then `return round(total, 2)`."],
    solution: `def chai_bill(cups, price=12):
    total = cups * price
    if cups >= 10:
        total = total * 0.9
    return round(total, 2)

print(chai_bill(3))
print(chai_bill(10))
`,
  },
  {
    id: "ch-count-vowels",
    level: 1,
    topic: "Strings",
    title: "Count the vowels",
    difficulty: "easy",
    prompt: ["Write `count_vowels(text)` that returns how many vowels (a, e, i, o, u) are in the text, in upper or lower case."],
    starter: `def count_vowels(text):
    pass

print(count_vowels("Bengaluru"))
`,
    tests: `
assert count_vowels("Bengaluru") == 4, f"Bengaluru has 4 vowels (e, a, u, u), but you returned {count_vowels('Bengaluru')!r}."
assert count_vowels("RHYTHM") == 0, f"RHYTHM has no vowels, but you returned {count_vowels('RHYTHM')!r}."
assert count_vowels("AEIOU aeiou") == 10, f"'AEIOU aeiou' has 10 vowels, but you returned {count_vowels('AEIOU aeiou')!r}. Check capital letters too."
assert count_vowels("") == 0, "An empty string has 0 vowels."
`,
    hints: ["Loop over `text.lower()` and check `if ch in \"aeiou\":`.", "Keep a counter that starts at 0 and goes up by 1 for each vowel."],
    solution: `def count_vowels(text):
    count = 0
    for ch in text.lower():
        if ch in "aeiou":
            count += 1
    return count

print(count_vowels("Bengaluru"))
`,
  },
  {
    id: "ch-boundary-calls",
    level: 1,
    topic: "Loops",
    title: "Boundary calls",
    difficulty: "medium",
    prompt: [
      "A cricket commentator counts from 1 to `n`. Write `calls(n)` that returns a **list** of what they say:",
      "Multiples of both 4 and 6 → `\"FOUR-SIX\"`. Other multiples of 4 → `\"FOUR\"`. Other multiples of 6 → `\"SIX\"`. Every other number is said as text, like `\"7\"`.",
    ],
    starter: `def calls(n):
    result = []
    # Loop from 1 to n and decide what to say
    return result

print(calls(13))
`,
    tests: `
_want = ["1", "2", "3", "FOUR", "5", "SIX", "7", "FOUR", "9", "10", "11", "FOUR-SIX", "13"]
assert calls(13) == _want, f"calls(13) should be {_want}, but you returned {calls(13)!r}."
assert calls(24)[-1] == "FOUR-SIX", "24 is a multiple of both 4 and 6, so it should be 'FOUR-SIX'."
assert calls(0) == [], "calls(0) should be an empty list."
`,
    hints: [
      "Check the \"both\" case first: `if i % 4 == 0 and i % 6 == 0:` (or `i % 12 == 0`).",
      "Use `for i in range(1, n + 1):` and `result.append(str(i))` for plain numbers.",
    ],
    solution: `def calls(n):
    result = []
    for i in range(1, n + 1):
        if i % 4 == 0 and i % 6 == 0:
            result.append("FOUR-SIX")
        elif i % 4 == 0:
            result.append("FOUR")
        elif i % 6 == 0:
            result.append("SIX")
        else:
            result.append(str(i))
    return result

print(calls(13))
`,
  },
  {
    id: "ch-second-highest",
    level: 1,
    topic: "Lists",
    title: "Second-highest mark",
    difficulty: "medium",
    prompt: [
      "Write `second_highest(marks)` that returns the second-highest **different** mark in the list.",
      "If there isn't one (fewer than two different marks), return `None`.",
    ],
    starter: `def second_highest(marks):
    pass

print(second_highest([90, 75, 90, 60]))
`,
    tests: `
assert second_highest([90, 75, 90, 60]) == 75, f"The marks are 90, 75, 60 (90 twice), so the answer is 75. You returned {second_highest([90, 75, 90, 60])!r}."
assert second_highest([40, 88]) == 40, f"second_highest([40, 88]) should be 40, got {second_highest([40, 88])!r}."
assert second_highest([50]) is None, "With only one mark, return None."
assert second_highest([70, 70]) is None, "70 and 70 are the same mark, so there's no second-highest: return None."
assert second_highest([]) is None, "An empty list should return None."
`,
    hints: [
      "`set(marks)` removes repeats. Turn it back into a sorted list: `sorted(set(marks))`.",
      "If that list has fewer than 2 items, return None; otherwise return its second-last item, `[-2]`.",
    ],
    solution: `def second_highest(marks):
    unique = sorted(set(marks))
    if len(unique) < 2:
        return None
    return unique[-2]

print(second_highest([90, 75, 90, 60]))
`,
  },
  {
    id: "ch-word-count",
    level: 1,
    topic: "Dictionaries",
    title: "Word counter",
    difficulty: "medium",
    prompt: [
      "Write `word_count(sentence)` that returns a dictionary of how often each word appears.",
      "Ignore upper/lower case, and ignore the punctuation marks `, . ! ?`",
      "`word_count(\"Chai, chai and more chai!\")` → `{\"chai\": 3, \"and\": 1, \"more\": 1}`",
    ],
    starter: `def word_count(sentence):
    counts = {}
    return counts

print(word_count("Chai, chai and more chai!"))
`,
    tests: `
_got = word_count("Chai, chai and more chai!")
assert _got == {"chai": 3, "and": 1, "more": 1}, f"Expected {{'chai': 3, 'and': 1, 'more': 1}}, but you returned {_got!r}."
_got = word_count("Is it? It is.")
assert _got == {"is": 2, "it": 2}, f"Expected {{'is': 2, 'it': 2}}, but you returned {_got!r}."
assert word_count("") == {}, "An empty sentence should give {}."
`,
    hints: [
      "Clean the text first: `for p in \",.!?\": sentence = sentence.replace(p, \"\")`, then `.lower().split()`.",
      "For each word: `counts[word] = counts.get(word, 0) + 1`.",
    ],
    solution: `def word_count(sentence):
    for p in ",.!?":
        sentence = sentence.replace(p, "")
    counts = {}
    for word in sentence.lower().split():
        counts[word] = counts.get(word, 0) + 1
    return counts

print(word_count("Chai, chai and more chai!"))
`,
  },
  {
    id: "ch-berth-finder",
    level: 1,
    topic: "If / else",
    title: "Which berth?",
    difficulty: "tricky",
    prompt: [
      "In a sleeper coach, seats 1–72 come in groups of 8: **Lower, Middle, Upper, Lower, Middle, Upper, Side Lower, Side Upper**. Seat 9 starts the next group again (Lower).",
      "Write `berth(seat)` that returns the berth type as text. For a seat outside 1–72, return `\"Invalid\"`.",
      "Tip: `seat % 8` tells you the position in the group (and 0 means the 8th).",
    ],
    starter: `def berth(seat):
    pass

for s in [1, 7, 8, 14, 73]:
    print(s, berth(s))
`,
    tests: `
_cases = {1: "Lower", 2: "Middle", 3: "Upper", 4: "Lower", 5: "Middle", 6: "Upper", 7: "Side Lower", 8: "Side Upper",
          9: "Lower", 14: "Upper", 71: "Side Lower", 72: "Side Upper", 0: "Invalid", 73: "Invalid", -5: "Invalid"}
for _s, _want in _cases.items():
    assert berth(_s) == _want, f"berth({_s}) should be {_want!r}, but you returned {berth(_s)!r}."
`,
    hints: [
      "First: `if seat < 1 or seat > 72: return \"Invalid\"`.",
      "Then `names = [\"Side Upper\", \"Lower\", \"Middle\", \"Upper\", \"Lower\", \"Middle\", \"Upper\", \"Side Lower\"]` and `return names[seat % 8]`.",
    ],
    solution: `def berth(seat):
    if seat < 1 or seat > 72:
        return "Invalid"
    names = ["Side Upper", "Lower", "Middle", "Upper", "Lower", "Middle", "Upper", "Side Lower"]
    return names[seat % 8]

for s in [1, 7, 8, 14, 73]:
    print(s, berth(s))
`,
  },

  // ---------------------------------------------------------------- Level 2
  {
    id: "ch-odd-squares",
    level: 2,
    topic: "Comprehensions",
    title: "Odd squares map",
    difficulty: "easy",
    prompt: [
      "Write `odd_squares(n)` that returns a dictionary from every **odd** number from 1 to n to its square, using a dictionary comprehension.",
      "`odd_squares(7)` → `{1: 1, 3: 9, 5: 25, 7: 49}`",
    ],
    starter: `def odd_squares(n):
    pass

print(odd_squares(7))
`,
    tests: `
assert odd_squares(7) == {1: 1, 3: 9, 5: 25, 7: 49}, f"Expected {{1: 1, 3: 9, 5: 25, 7: 49}}, got {odd_squares(7)!r}."
assert odd_squares(1) == {1: 1}, f"odd_squares(1) should be {{1: 1}}, got {odd_squares(1)!r}."
assert odd_squares(0) == {}, "odd_squares(0) should be {}."
`,
    hints: ["`range(1, n + 1, 2)` gives the odd numbers.", "`return {i: i * i for i in range(1, n + 1, 2)}`"],
    solution: `def odd_squares(n):
    return {i: i * i for i in range(1, n + 1, 2)}

print(odd_squares(7))
`,
  },
  {
    id: "ch-safe-ratios",
    level: 2,
    topic: "Errors",
    title: "Safe ratios",
    difficulty: "easy",
    prompt: [
      "`pairs` is a list of `(a, b)` tuples. Write `safe_ratios(pairs)` that returns a list of `a / b` rounded to 2 decimals.",
      "When a division fails (dividing by zero, or a value that isn't a number), put `None` in that spot instead of crashing.",
    ],
    starter: `def safe_ratios(pairs):
    results = []
    return results

print(safe_ratios([(10, 4), (5, 0), ("x", 2)]))
`,
    tests: `
_got = safe_ratios([(10, 4), (5, 0), ("x", 2)])
assert _got == [2.5, None, None], f"Expected [2.5, None, None], but you returned {_got!r}."
_got = safe_ratios([(1, 3), (9, 3)])
assert _got == [0.33, 3.0], f"Expected [0.33, 3.0], but you returned {_got!r}."
assert safe_ratios([]) == [], "An empty list should give []."
`,
    hints: [
      "Inside the loop: `try: results.append(round(a / b, 2))`.",
      "`except (ZeroDivisionError, TypeError): results.append(None)`",
    ],
    solution: `def safe_ratios(pairs):
    results = []
    for a, b in pairs:
        try:
            results.append(round(a / b, 2))
        except (ZeroDivisionError, TypeError):
            results.append(None)
    return results

print(safe_ratios([(10, 4), (5, 0), ("x", 2)]))
`,
  },
  {
    id: "ch-thermometer",
    level: 2,
    topic: "Classes",
    title: "Thermometer",
    difficulty: "medium",
    prompt: [
      "Write a `Thermometer` class. `Thermometer(37.5)` stores a body temperature in Celsius as `celsius`.",
      "Add `to_fahrenheit()` (returns `celsius * 9 / 5 + 32`, rounded to 1 decimal), `has_fever()` (True from 38.0 up), and `__str__` so printing shows `37.5°C`.",
    ],
    starter: `class Thermometer:
    pass


t = Thermometer(37.5)
print(t, t.to_fahrenheit(), t.has_fever())
`,
    tests: `
_t = Thermometer(37.5)
assert getattr(_t, "celsius", None) == 37.5, "Store the temperature as self.celsius."
assert _t.to_fahrenheit() == 99.5, f"37.5°C is 99.5°F, but to_fahrenheit() returned {_t.to_fahrenheit()!r}."
assert _t.has_fever() is False and Thermometer(38.0).has_fever() is True, "has_fever() should be False at 37.5 and True at 38.0."
assert str(_t) == "37.5°C", f"str(Thermometer(37.5)) should be '37.5°C', but it is {str(_t)!r}."
assert Thermometer(40).to_fahrenheit() == 104.0, "40°C should be 104.0°F."
`,
    hints: [
      "`def __init__(self, celsius): self.celsius = celsius`",
      "`__str__` returns `f\"{self.celsius}°C\"`; `has_fever` returns `self.celsius >= 38.0`.",
    ],
    solution: `class Thermometer:
    def __init__(self, celsius):
        self.celsius = celsius

    def to_fahrenheit(self):
        return round(self.celsius * 9 / 5 + 32, 1)

    def has_fever(self):
        return self.celsius >= 38.0

    def __str__(self):
        return f"{self.celsius}°C"


t = Thermometer(37.5)
print(t, t.to_fahrenheit(), t.has_fever())
`,
  },
  {
    id: "ch-find-emails",
    level: 2,
    topic: "Regex",
    title: "Email finder",
    difficulty: "medium",
    prompt: [
      "Write `find_emails(text)` that returns every email address in the text, in order.",
      "An email here is: letters, digits, `.`, `_`, `+` or `-`, then `@`, then a name, a dot, and more letters (like `iitb.ac.in`).",
    ],
    starter: `import re

def find_emails(text):
    pass

print(find_emails("Mail asha.k@gmail.com or ravi_99@iitb.ac.in, not @nope or x@y"))
`,
    tests: `
_got = find_emails("Mail asha.k@gmail.com or ravi_99@iitb.ac.in, not @nope or x@y")
assert _got == ["asha.k@gmail.com", "ravi_99@iitb.ac.in"], f"Expected ['asha.k@gmail.com', 'ravi_99@iitb.ac.in'], but you returned {_got!r}."
assert find_emails("no emails here") == [], "Text without emails should give []."
assert find_emails("a+b-c@mail-box.co.in") == ["a+b-c@mail-box.co.in"], "Allow + and - before the @, and - in the domain name."
`,
    hints: [
      "Before the @: `[\\w.+-]+`. After it: `[\\w-]+` then `\\.` then `[\\w.]+`.",
      "`return re.findall(r\"[\\w.+-]+@[\\w-]+\\.[\\w.]+\", text)`",
    ],
    solution: `import re

def find_emails(text):
    return re.findall(r"[\\w.+-]+@[\\w-]+\\.[\\w.]+", text)

print(find_emails("Mail asha.k@gmail.com or ravi_99@iitb.ac.in, not @nope or x@y"))
`,
  },
  {
    id: "ch-rank-list",
    level: 2,
    topic: "Sorting",
    title: "Rank list",
    difficulty: "medium",
    prompt: [
      "`students` is a list of `(name, marks)` tuples. Write `rank_list(students)` that returns lines like `\"1. Asha (95)\"`, highest marks first.",
      "Students with equal marks are listed A→Z by name.",
    ],
    starter: `def rank_list(students):
    pass

for line in rank_list([("Ravi", 88), ("Asha", 95), ("Kabir", 88)]):
    print(line)
`,
    tests: `
_got = rank_list([("Ravi", 88), ("Asha", 95), ("Kabir", 88)])
assert _got == ["1. Asha (95)", "2. Kabir (88)", "3. Ravi (88)"], f"Expected ['1. Asha (95)', '2. Kabir (88)', '3. Ravi (88)'], got {_got!r}."
assert rank_list([]) == [], "No students should give []."
`,
    hints: [
      "Sort with `sorted(students, key=lambda s: (-s[1], s[0]))`.",
      "`enumerate(ranked, start=1)` gives you the position: `[f\"{i}. {name} ({marks})\" for i, (name, marks) in enumerate(ranked, start=1)]`.",
    ],
    solution: `def rank_list(students):
    ranked = sorted(students, key=lambda s: (-s[1], s[0]))
    return [f"{i}. {name} ({marks})" for i, (name, marks) in enumerate(ranked, start=1)]

for line in rank_list([("Ravi", 88), ("Asha", 95), ("Kabir", 88)]):
    print(line)
`,
  },
  {
    id: "ch-stock-file",
    level: 2,
    topic: "Files",
    title: "Kirana stock file",
    difficulty: "tricky",
    prompt: [
      "A shop keeps stock in a file, one `item,qty` per line. Write `update_stock(path, item, change)`:",
      "Add `change` (it can be negative) to the item's quantity, or add the item if it's new. If the result would go **below 0**, raise `ValueError(\"Not enough stock\")` and leave the file unchanged.",
      "Write the file back with items in **A→Z order**, and return the item's new quantity. A missing file counts as empty.",
    ],
    starter: `def update_stock(path, item, change):
    pass

with open("stock.txt", "w") as f:
    f.write("rice,10\\nsugar,4\\n")
print(update_stock("stock.txt", "sugar", -1))
print(open("stock.txt").read())
`,
    tests: `
import os as _os
_p = "_test_stock.txt"
with open(_p, "w") as _f: _f.write("sugar,4\\nrice,10\\n")
_q = update_stock(_p, "sugar", -1)
assert _q == 3, f"sugar 4 - 1 = 3, but update_stock returned {_q!r}."
assert open(_p).read().splitlines() == ["rice,10", "sugar,3"], f"The file should be ['rice,10', 'sugar,3'] in A-Z order, but it is {open(_p).read().splitlines()!r}."
assert update_stock(_p, "dal", 5) == 5, "A new item should be added with its quantity."
assert open(_p).read().splitlines() == ["dal,5", "rice,10", "sugar,3"], f"After adding dal, the file should be ['dal,5', 'rice,10', 'sugar,3'], but it is {open(_p).read().splitlines()!r}."
try:
    update_stock(_p, "rice", -11)
except ValueError as _e:
    assert str(_e) == "Not enough stock", f"The message should be 'Not enough stock', got {str(_e)!r}."
else:
    assert False, "Taking 11 rice when only 10 are left should raise ValueError('Not enough stock')."
assert open(_p).read().splitlines() == ["dal,5", "rice,10", "sugar,3"], "A failed update must not change the file."
if _os.path.exists("_test_stock_new.txt"): _os.remove("_test_stock_new.txt")
assert update_stock("_test_stock_new.txt", "salt", 2) == 2, "If the file doesn't exist yet, start with empty stock."
`,
    hints: [
      "Read into a dict: `stock = {}`, then for each line `name, qty = line.strip().split(\",\")` and `stock[name] = int(qty)` (inside `try` / `except FileNotFoundError: pass`).",
      "`new = stock.get(item, 0) + change`; raise if `new < 0`; set `stock[item] = new`; then write `f\"{name},{stock[name]}\\n\"` for `name in sorted(stock)`.",
    ],
    solution: `def update_stock(path, item, change):
    stock = {}
    try:
        with open(path) as f:
            for line in f:
                line = line.strip()
                if line:
                    name, qty = line.split(",")
                    stock[name] = int(qty)
    except FileNotFoundError:
        pass
    new = stock.get(item, 0) + change
    if new < 0:
        raise ValueError("Not enough stock")
    stock[item] = new
    with open(path, "w") as f:
        for name in sorted(stock):
            f.write(f"{name},{stock[name]}\\n")
    return new

with open("stock.txt", "w") as f:
    f.write("rice,10\\nsugar,4\\n")
print(update_stock("stock.txt", "sugar", -1))
print(open("stock.txt").read())
`,
  },

  // ---------------------------------------------------------------- Level 3
  {
    id: "ch-deep-sum",
    level: 3,
    topic: "Recursion",
    title: "Deep sum",
    difficulty: "easy",
    prompt: [
      "Write `deep_sum(data)` that adds up every number inside `data`, where `data` is a list or tuple that can hold numbers, lists and tuples, nested as deep as you like.",
      "`deep_sum([1, [2, (3, 4)], [[5]]])` → `15`",
    ],
    starter: `def deep_sum(data):
    pass

print(deep_sum([1, [2, (3, 4)], [[5]]]))
`,
    tests: `
assert deep_sum([1, [2, (3, 4)], [[5]]]) == 15, f"Expected 15, got {deep_sum([1, [2, (3, 4)], [[5]]])!r}."
assert deep_sum([]) == 0, "An empty list sums to 0."
assert deep_sum(((10,), [[[], 2.5]])) == 12.5, "Works with tuples, floats and empty lists too: expected 12.5."
`,
    hints: ["`isinstance(item, (list, tuple))` tells you when to look deeper.", "For those, add `deep_sum(item)`; otherwise add `item`."],
    solution: `def deep_sum(data):
    total = 0
    for item in data:
        if isinstance(item, (list, tuple)):
            total += deep_sum(item)
        else:
            total += item
    return total

print(deep_sum([1, [2, (3, 4)], [[5]]]))
`,
  },
  {
    id: "ch-chunks",
    level: 3,
    topic: "Generators",
    title: "Batches of orders",
    difficulty: "easy",
    prompt: [
      "Write a **generator** `chunks(items, size)` that yields the items in lists of `size`. The last list can be shorter.",
      "`list(chunks([1, 2, 3, 4, 5, 6, 7], 3))` → `[[1, 2, 3], [4, 5, 6], [7]]`",
    ],
    starter: `def chunks(items, size):
    pass

for batch in chunks(["o1", "o2", "o3", "o4", "o5"], 2):
    print(batch)
`,
    tests: `
import inspect as _inspect
assert _inspect.isgeneratorfunction(chunks), "Make chunks a generator: use yield."
assert list(chunks([1, 2, 3, 4, 5, 6, 7], 3)) == [[1, 2, 3], [4, 5, 6], [7]], f"Expected [[1, 2, 3], [4, 5, 6], [7]], got {list(chunks([1, 2, 3, 4, 5, 6, 7], 3))!r}."
assert list(chunks([], 4)) == [], "No items should yield nothing."
assert list(chunks(["a", "b"], 5)) == [["a", "b"]], "If size is bigger than the list, yield it all at once."
`,
    hints: ["`for i in range(0, len(items), size):`", "`yield list(items[i:i + size])`"],
    solution: `def chunks(items, size):
    for i in range(0, len(items), size):
        yield list(items[i:i + size])

for batch in chunks(["o1", "o2", "o3", "o4", "o5"], 2):
    print(batch)
`,
  },
  {
    id: "ch-retry",
    level: 3,
    topic: "Decorators",
    title: "Try, try again",
    difficulty: "medium",
    prompt: [
      "Network calls sometimes fail. Write a decorator factory `retry(times)`: the decorated function is called up to `times` times in total, until it works.",
      "Return the first successful result. If every try fails, raise the **last** error.",
    ],
    starter: `def retry(times):
    pass

attempts = 0

@retry(3)
def flaky_upi():
    global attempts
    attempts += 1
    if attempts < 3:
        raise ConnectionError("Server busy")
    return "Payment done"

print(flaky_upi(), "after", attempts, "tries")
`,
    tests: `
_calls = {"n": 0}
@retry(3)
def _flaky():
    _calls["n"] += 1
    if _calls["n"] < 3:
        raise ConnectionError("busy")
    return "ok"
assert _flaky() == "ok", "The third try works, so the result should be 'ok'."
assert _calls["n"] == 3, f"It should have been called exactly 3 times, but was called {_calls['n']} times."
_calls2 = {"n": 0}
@retry(2)
def _always_fails():
    _calls2["n"] += 1
    raise TimeoutError(f"try {_calls2['n']}")
try:
    _always_fails()
except TimeoutError as _e:
    assert str(_e) == "try 2", f"After 2 failed tries, raise the last error ('try 2'), but got {str(_e)!r}."
else:
    assert False, "If every try fails, the last error should be raised."
@retry(5)
def _add(a, b=0):
    return a + b
assert _add(2, b=3) == 5, "Arguments must be passed through to the function."
`,
    hints: [
      "Three levels: `def retry(times):` → `def decorator(func):` → `def wrapper(*args, **kwargs):`.",
      "In the wrapper: `for attempt in range(times): try: return func(*args, **kwargs)` / `except Exception as e: last = e`. After the loop: `raise last`.",
    ],
    solution: `import functools

def retry(times):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            last = None
            for _ in range(times):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    last = e
            raise last
        return wrapper
    return decorator

attempts = 0

@retry(3)
def flaky_upi():
    global attempts
    attempts += 1
    if attempts < 3:
        raise ConnectionError("Server busy")
    return "Payment done"

print(flaky_upi(), "after", attempts, "tries")
`,
  },
  {
    id: "ch-order-totals",
    level: 3,
    topic: "Dataclasses",
    title: "Biggest order",
    difficulty: "medium",
    prompt: [
      "Make a dataclass `Order` with `item: str`, `qty: int` and `price: float`, and a method `total()` that returns `qty * price`.",
      "Then write `biggest(orders)` that returns the **item name** of the order with the largest total (or `None` for an empty list).",
    ],
    starter: `from dataclasses import dataclass

# Order dataclass here


def biggest(orders):
    pass


orders = [Order("Samosa", 10, 15), Order("Dosa", 3, 60), Order("Chai", 20, 12)]
print(biggest(orders))
`,
    tests: `
import dataclasses as _dc
assert _dc.is_dataclass(Order), "Order should be a dataclass."
assert Order("Dosa", 3, 60).total() == 180, "Order('Dosa', 3, 60).total() should be 180."
_o = [Order("Samosa", 10, 15), Order("Dosa", 3, 60), Order("Chai", 20, 12)]
assert biggest(_o) == "Chai", f"Chai (20 x 12 = 240) is the biggest, but you returned {biggest(_o)!r}."
assert biggest([]) is None, "An empty list should give None."
`,
    hints: [
      "`max(orders, key=lambda o: o.total())` finds the biggest order.",
      "Return `.item` of it, and check `if not orders: return None` first.",
    ],
    solution: `from dataclasses import dataclass


@dataclass
class Order:
    item: str
    qty: int
    price: float

    def total(self) -> float:
        return self.qty * self.price


def biggest(orders):
    if not orders:
        return None
    return max(orders, key=lambda o: o.total()).item


orders = [Order("Samosa", 10, 15), Order("Dosa", 3, 60), Order("Chai", 20, 12)]
print(biggest(orders))
`,
  },
  {
    id: "ch-anagram-groups",
    level: 3,
    topic: "Big-O",
    title: "Anagram groups",
    difficulty: "tricky",
    prompt: [
      "Write `anagram_groups(words)` that groups words made of the same letters. Return a list of groups; sort the words inside each group, and sort the groups by their first word.",
      "Do it in one pass with a dictionary (key: the word's letters, sorted). Comparing every pair of words would be O(n²).",
    ],
    starter: `def anagram_groups(words):
    pass

print(anagram_groups(["listen", "silent", "google", "enlist", "banana", "gogole"]))
`,
    tests: `
_got = anagram_groups(["listen", "silent", "google", "enlist", "banana", "gogole"])
_want = [["banana"], ["enlist", "listen", "silent"], ["gogole", "google"]]
assert _got == _want, f"Expected {_want}, but you returned {_got!r}."
assert anagram_groups([]) == [], "No words should give []."
assert anagram_groups(["tea", "eat", "ate", "tan"]) == [["ate", "eat", "tea"], ["tan"]], "Expected [['ate', 'eat', 'tea'], ['tan']]."
`,
    hints: [
      "`key = \"\".join(sorted(word))` is the same for all anagrams. Use `groups.setdefault(key, []).append(word)`.",
      "`return sorted(sorted(g) for g in groups.values())` sorts each group, then the groups.",
    ],
    solution: `def anagram_groups(words):
    groups = {}
    for word in words:
        key = "".join(sorted(word))
        groups.setdefault(key, []).append(word)
    return sorted(sorted(g) for g in groups.values())

print(anagram_groups(["listen", "silent", "google", "enlist", "banana", "gogole"]))
`,
  },
  {
    id: "ch-finish-order",
    level: 3,
    topic: "asyncio",
    title: "Who finishes first?",
    difficulty: "tricky",
    prompt: [
      "Three delivery riders start at the same time. Write `async def finish_order(delays)`, where `delays` is a dict of rider → seconds. Return the riders' names **in the order they finish**.",
      "Run them together (not one by one). `asyncio.as_completed` hands you results as they finish.",
    ],
    starter: `import asyncio

async def ride(name, seconds):
    await asyncio.sleep(seconds)
    return name

async def finish_order(delays):
    pass

print(asyncio.run(finish_order({"Asha": 0.15, "Ravi": 0.05, "Zoya": 0.1})))
`,
    tests: `
import time as _time
_start = _time.perf_counter()
_got = asyncio.run(finish_order({"Asha": 0.15, "Ravi": 0.05, "Zoya": 0.1}))
_took = _time.perf_counter() - _start
assert _got == ["Ravi", "Zoya", "Asha"], f"Ravi (0.05 s) finishes first, then Zoya, then Asha. You returned {_got!r}."
assert _took < 0.28, f"That took {_took:.2f} s. Run all riders together, so it takes about as long as the slowest one (0.15 s)."
`,
    hints: [
      "Make the coroutines: `rides = [ride(n, s) for n, s in delays.items()]`.",
      "`for next_done in asyncio.as_completed(rides): order.append(await next_done)`, then return `order`.",
    ],
    solution: `import asyncio

async def ride(name, seconds):
    await asyncio.sleep(seconds)
    return name

async def finish_order(delays):
    rides = [ride(n, s) for n, s in delays.items()]
    order = []
    for next_done in asyncio.as_completed(rides):
        order.append(await next_done)
    return order

print(asyncio.run(finish_order({"Asha": 0.15, "Ravi": 0.05, "Zoya": 0.1})))
`,
  },
];

export const getChallenge = (id: string | undefined) => CHALLENGES.find((c) => c.id === id);
export const CHALLENGE_TOPICS = (level?: LevelId) =>
  [...new Set(CHALLENGES.filter((c) => !level || c.level === level).map((c) => c.topic))];
