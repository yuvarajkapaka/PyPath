import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "dsa-bisect",
  level: 4,
  title: "bisect: binary search for free",
  summary: "Find positions in a sorted list in O(log n).",
  glyph: "bisect",
  topic: "Searching",
  minutes: 13,

  visual: VISUALS["dsa-bisect"],
  talk: TALKS["dsa-bisect"],

  idea: {
    text: [
      "To find \"python\" in a paper dictionary you don't read from page one. You open it in the middle, see you're at \"m\", and throw away the first half. Halving again and again finds any word among 100,000 in about 17 looks. That's **binary search**, and it only works because the dictionary is sorted.",
      "Python's `bisect` module does this for sorted lists. `bisect_left(a, x)` returns the first index where `a[i] >= x`: where x would be inserted to keep the list sorted. `bisect_right(a, x)` returns the index just **after** any items equal to x.",
      "Together they answer counting questions instantly: how many items are below x (`bisect_left`), how many equal x (`bisect_right − bisect_left`), and how many fall between two values.",
    ],
    example: {
      title: "Only on sorted lists",
      text: ["On an unsorted list, bisect still returns a number, but it's meaningless. Sort first (O(n log n)) if you'll search many times."],
    },
  },

  example: {
    intro: "Positions, counts and a range query on a sorted list.",
    code: `from bisect import bisect_left, bisect_right, insort

scores = [12, 25, 25, 25, 40, 58, 71]
print(bisect_left(scores, 25), bisect_right(scores, 25))   # where the 25s start and end
print("how many 25s:", bisect_right(scores, 25) - bisect_left(scores, 25))
print("below 40:", bisect_left(scores, 40))
print("where 30 would go:", bisect_left(scores, 30))

lo, hi = 20, 60
print("between 20 and 60:", bisect_right(scores, hi) - bisect_left(scores, lo))

insort(scores, 30)          # insert and keep the list sorted
print(scores)
`,
    tryThis: ["What does `bisect_left(scores, 100)` return? And `bisect_left(scores, 0)`?"],
  },

  keyPoints: [
    "`bisect_left(a, x)`: the first index with `a[i] >= x`. `bisect_right(a, x)`: the first index with `a[i] > x`.",
    "Count of x: `bisect_right(a, x) - bisect_left(a, x)`. Count in [lo, hi]: `bisect_right(a, hi) - bisect_left(a, lo)`.",
    "Each search is O(log n). `insort` searches in O(log n) but inserting still shifts items: O(n).",
    "The list must be sorted, and if you pass `key=`, it must be sorted by that key.",
  ],
  mistake: {
    title: "Searching an unsorted list",
    wrong: `from bisect import bisect_left
ages = [30, 12, 45, 18]
print(bisect_left(ages, 18))    # nonsense: the list isn't sorted`,
    right: `from bisect import bisect_left
ages = sorted([30, 12, 45, 18])  # [12, 18, 30, 45]
print(bisect_left(ages, 18))     # 1`,
    why: "Binary search throws away half the list based on the middle value. That's only safe when everything to the left is smaller.",
  },

  predict: {
    code: `from bisect import bisect_left, bisect_right
a = [1, 3, 3, 3, 7]
print(bisect_left(a, 3), bisect_right(a, 3), bisect_left(a, 4))
`,
    options: ["1 4 4", "1 3 4", "2 4 5", "1 4 3"],
    answer: 0,
    explanation: "The 3s fill indexes 1–3, so they start at 1 and end before 4. A 4 would go after them, at index 4.",
  },

  exercises: [
    {
      id: "dsapy-bisect-1",
      title: "Where would it go?",
      difficulty: "easy",
      prompt: [
        "`insert_position(nums, x)` returns the index where `x` would go in the sorted list `nums` to keep it sorted. If `x` is already there, return the index of its **first** copy.",
      ],
      starter: `from bisect import bisect_left

def insert_position(nums, x):
    pass

print(insert_position([1, 3, 5, 6], 5))   # 2
print(insert_position([1, 3, 5, 6], 2))   # 1
`,
      tests: `
assert insert_position([1, 3, 5, 6], 5) == 2, "5 is at index 2."
assert insert_position([1, 3, 5, 6], 2) == 1, "2 would go between 1 and 3: index 1."
assert insert_position([1, 3, 5, 6], 7) == 4, "7 goes at the end: index 4."
assert insert_position([1, 3, 5, 6], 0) == 0, "0 goes at the start: index 0."
assert insert_position([], 4) == 0, "In an empty list, everything goes at index 0."
assert insert_position([2, 2, 2], 2) == 0, "With copies, return the first one's index: 0."
`,
      hints: ["This is exactly what `bisect_left` does.", "`return bisect_left(nums, x)`."],
      solution: `from bisect import bisect_left

def insert_position(nums, x):
    return bisect_left(nums, x)

print(insert_position([1, 3, 5, 6], 5))   # 2
print(insert_position([1, 3, 5, 6], 2))   # 1
`,
    },
    {
      id: "dsapy-bisect-2",
      title: "Count in a range",
      difficulty: "medium",
      prompt: [
        "`count_between(sorted_nums, lo, hi)` returns how many numbers are between `lo` and `hi`, **including** both ends.",
        "Use two binary searches, not a loop. If `lo > hi`, the answer is 0.",
      ],
      starter: `from bisect import bisect_left, bisect_right

def count_between(sorted_nums, lo, hi):
    pass

print(count_between([1, 2, 2, 5, 8, 9], 2, 8))   # 4
`,
      tests: `
assert count_between([1, 2, 2, 5, 8, 9], 2, 8) == 4, "2, 2, 5 and 8 are in [2, 8]: 4."
assert count_between([1, 2, 3], 5, 9) == 0, "Nothing is in [5, 9]: 0."
assert count_between([4, 4, 4], 4, 4) == 3, "All three 4s are in [4, 4]."
assert count_between([1, 5, 9], 9, 1) == 0, "lo > hi: 0."
assert count_between([], 0, 10) == 0, "An empty list: 0."
`,
      hints: ["Items ≤ hi: `bisect_right(a, hi)`. Items < lo: `bisect_left(a, lo)`.", "Return the difference, but never less than 0: `max(0, …)`."],
      solution: `from bisect import bisect_left, bisect_right

def count_between(sorted_nums, lo, hi):
    return max(0, bisect_right(sorted_nums, hi) - bisect_left(sorted_nums, lo))

print(count_between([1, 2, 2, 5, 8, 9], 2, 8))   # 4
`,
    },
    {
      id: "dsapy-bisect-3",
      title: "Delivery fees",
      difficulty: "tricky",
      prompt: [
        "A courier charges by weight bracket. `limits` is sorted, e.g. `[1, 5, 20]`, and `fees` has one more entry, e.g. `[50, 120, 300, 800]`: up to 1 kg costs 50, up to 5 kg costs 120, up to 20 kg costs 300, and anything heavier 800.",
        "`delivery_fees(weights, limits, fees)` returns the fee for each weight. A weight exactly on a limit belongs to that bracket (5 kg costs 120). Use `bisect_left` so each lookup is O(log n), even with thousands of brackets.",
      ],
      starter: `from bisect import bisect_left

def delivery_fees(weights, limits, fees):
    result = []
    for w in weights:
        i = 0
        while i < len(limits) and w > limits[i]:   # walks through every bracket
            i += 1
        result.append(fees[i])
    return result

print(delivery_fees([0.5, 5, 7, 25], [1, 5, 20], [50, 120, 300, 800]))   # [50, 120, 300, 800]
`,
      tests: `
assert delivery_fees([0.5, 5, 7, 25], [1, 5, 20], [50, 120, 300, 800]) == [50, 120, 300, 800], "0.5 kg → 50, 5 kg → 120 (on the limit), 7 kg → 300, 25 kg → 800."
assert delivery_fees([], [1], [10, 20]) == [], "No parcels: no fees."
assert delivery_fees([1, 1.01], [1], [10, 20]) == [10, 20], "Exactly 1 kg is in the first bracket; 1.01 kg is in the next."
_limits = list(range(1, 4001))
_fees = list(range(4001))
_ws = [0.5 + 37 * i for i in range(100)]
_want = [int(w) for w in _ws]
assert delivery_fees(_ws, _limits, _fees) == _want, "With 4,000 one-kilo brackets (fee = bracket number), a weight like 37.5 kg is in bracket 37."
class _Count(list):
    reads = 0
    def __getitem__(self, i):
        _Count.reads += 1
        return list.__getitem__(self, i)
    def __iter__(self):
        _Count.reads += len(self)
        return list.__iter__(self)
_cl = _Count(_limits)
_Count.reads = 0
delivery_fees(_ws, _cl, _fees)
assert _Count.reads <= 5000, f"Your code read the brackets {_Count.reads:,} times for 100 parcels and 4,000 brackets. Use bisect_left(limits, w): about 12 reads per parcel."
`,
      hints: [
        "`bisect_left(limits, w)` gives the number of limits that are **smaller** than w, which is exactly the bracket index.",
        "`return [fees[bisect_left(limits, w)] for w in weights]`.",
      ],
      solution: `from bisect import bisect_left

def delivery_fees(weights, limits, fees):
    return [fees[bisect_left(limits, w)] for w in weights]

print(delivery_fees([0.5, 5, 7, 25], [1, 5, 20], [50, 120, 300, 800]))   # [50, 120, 300, 800]
`,
    },
  ],

  quiz: [
    {
      question: "About how many steps does binary search need for 1,000,000 sorted items?",
      options: ["1,000,000", "1,000", "20", "1"],
      answer: 2,
      explanation: "Each step halves the range: 2²⁰ is just over a million, so about 20 steps.",
    },
    {
      question: "For `a = [2, 4, 4, 8]`, what is `bisect_right(a, 4)`?",
      options: ["1", "2", "3", "4"],
      answer: 2,
      explanation: "bisect_right goes just past the last 4, which is at index 2, so it returns 3.",
    },
    {
      question: "What must be true before you use bisect?",
      options: ["The list has no duplicates", "The list is sorted", "The list has an even length", "The items are strings"],
      answer: 1,
      explanation: "Binary search decides which half to keep by comparing with the middle. That only works on sorted data.",
    },
  ],
};

export default lesson;
