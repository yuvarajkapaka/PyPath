import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "dsa-lists-arrays",
  level: 4,
  title: "Lists as arrays",
  summary: "What's instant, what's slow, and what \"in place\" really means.",
  glyph: "[i]",
  topic: "Arrays",
  minutes: 14,

  visual: VISUALS["dsa-lists-arrays"],
  talk: TALKS["dsa-lists-arrays"],

  idea: {
    text: [
      "Picture a corridor of numbered lockers. Walking straight to locker 500 is instant, and adding a locker at the far end is easy. But squeezing a new locker in at the **front** means moving every other locker down by one.",
      "A Python list works exactly like that corridor: `nums[i]` reads or writes any slot in O(1), `append` and `pop()` work at the end in O(1), but `insert(0, x)` and `pop(0)` shift everything: O(n).",
      "Many DSA problems say **modify the array in place**. That means change the list you were given (the caller sees the change) and return nothing, instead of building a new list.",
    ],
    example: {
      title: "Two names, one list",
      text: [
        "`b = a` doesn't copy a list: it gives the same list a second name, like two keys to one locker. Change it through `b` and `a` sees it too. That's also how a function can change the caller's list in place.",
      ],
    },
  },

  example: {
    intro: "Fast and slow list operations, and a function that changes the caller's list in place.",
    code: `nums = [5, 3, 8, 1]
print(nums[0], nums[-1])            # first and last: instant
nums.append(9)                      # add at the end: instant
nums[1], nums[2] = nums[2], nums[1] # swap two slots
print(nums)

def double_all(arr):
    for i in range(len(arr)):
        arr[i] *= 2                 # changes the caller's list

double_all(nums)
print(nums)

import time
big = list(range(20_000))
t0 = time.perf_counter()
while big:
    big.pop()                       # from the end: O(1)
t1 = time.perf_counter()
big = list(range(20_000))
while big:
    big.pop(0)                      # from the front: shifts everything
t2 = time.perf_counter()
print(f"pop(): {(t1 - t0) * 1000:.1f} ms   pop(0): {(t2 - t1) * 1000:.1f} ms")
`,
    tryThis: ["Make the lists 40,000 long. Which time roughly doubles, and which roughly quadruples?"],
  },

  keyPoints: [
    "`nums[i]` reads or writes any position in O(1): a list is a row of slots.",
    "`append` and `pop()` at the end are O(1). `insert(0, x)` and `pop(0)` shift every other item: O(n). For a fast front, use `collections.deque`.",
    "A slice like `nums[a:b]` makes a **copy**: O(b − a) time and memory. Inside a loop that adds up quickly.",
    "\"In place\" means change the list you were given and return nothing. `arr[i] = …` and `arr[:] = …` change it; `arr = …` only renames a local variable.",
  ],
  mistake: {
    title: "Rebinding instead of changing in place",
    wrong: `def remove_zeros(nums):
    nums = [x for x in nums if x != 0]
    # only the local name changes: the caller's list is untouched`,
    right: `def remove_zeros(nums):
    nums[:] = [x for x in nums if x != 0]
    # slice assignment fills the caller's own list`,
    why: "`nums = …` points the local name at a brand-new list and the caller never sees it. `nums[:] = …` replaces the contents of the list the caller passed in.",
  },

  predict: {
    code: `a = [1, 2, 3]
b = a
b.append(4)
c = a[:]
c.append(5)
print(len(a), len(b), len(c))
`,
    options: ["4 4 5", "3 4 5", "4 4 4", "3 3 4"],
    answer: 0,
    explanation: "`b` is the same list as `a`, so both have 4 items. `a[:]` is a copy, so adding to `c` doesn't touch `a`: c has 5.",
  },

  exercises: [
    {
      id: "dsapy-lists-1",
      title: "Reverse in place",
      difficulty: "easy",
      prompt: [
        "Write `reverse_in_place(nums)` that reverses the list **itself** and returns nothing.",
        "Use two pointers: swap `nums[left]` and `nums[right]`, then move both one step toward the middle until they meet.",
      ],
      starter: `def reverse_in_place(nums):
    left, right = 0, len(nums) - 1
    # swap, then move the pointers inward
    pass

data = [1, 2, 3, 4, 5]
reverse_in_place(data)
print(data)   # [5, 4, 3, 2, 1]
`,
      tests: `
_a = [1, 2, 3, 4, 5]
_r = reverse_in_place(_a)
assert _a == [5, 4, 3, 2, 1], f"The list itself should now be [5, 4, 3, 2, 1], but it is {_a}."
assert _r is None, "Change the list in place and return nothing (None)."
_b = [7, 8]
reverse_in_place(_b)
assert _b == [8, 7], "A two-item list should swap: [8, 7]."
_c = []
reverse_in_place(_c)
assert _c == [], "An empty list stays empty."
_d = list(range(1001))
reverse_in_place(_d)
assert _d == list(range(1000, -1, -1)), "A long list with an odd length should be fully reversed too."
`,
      hints: ["Loop `while left < right:` and swap with `nums[left], nums[right] = nums[right], nums[left]`.", "After the swap: `left += 1` and `right -= 1`."],
      solution: `def reverse_in_place(nums):
    left, right = 0, len(nums) - 1
    while left < right:
        nums[left], nums[right] = nums[right], nums[left]
        left += 1
        right -= 1

data = [1, 2, 3, 4, 5]
reverse_in_place(data)
print(data)   # [5, 4, 3, 2, 1]
`,
    },
    {
      id: "dsapy-lists-2",
      title: "Rotate right",
      difficulty: "medium",
      prompt: [
        "`rotate(nums, k)` moves every item `k` places to the right, wrapping around the end, **in place**. `[1, 2, 3, 4, 5]` rotated by 2 becomes `[4, 5, 1, 2, 3]`.",
        "`k` can be bigger than the list: rotating 5 items by 7 is the same as by 2. An empty list stays empty.",
      ],
      starter: `def rotate(nums, k):
    pass

data = [1, 2, 3, 4, 5]
rotate(data, 2)
print(data)   # [4, 5, 1, 2, 3]
`,
      tests: `
_a = [1, 2, 3, 4, 5]
_r = rotate(_a, 2)
assert _a == [4, 5, 1, 2, 3], f"Rotating [1, 2, 3, 4, 5] by 2 should give [4, 5, 1, 2, 3], got {_a}."
assert _r is None, "Change the list in place and return nothing."
_b = [1, 2, 3, 4, 5]
rotate(_b, 7)
assert _b == [4, 5, 1, 2, 3], "Rotating 5 items by 7 is the same as rotating by 2 (7 % 5)."
_c = [1, 2, 3]
rotate(_c, 0)
assert _c == [1, 2, 3], "Rotating by 0 changes nothing."
_e = []
rotate(_e, 3)
assert _e == [], "An empty list stays empty (and mustn't crash: watch out for % 0)."
`,
      hints: ["First `if not nums: return`, then `k %= len(nums)`.", "`nums[:] = nums[-k:] + nums[:-k]` fills the same list. Careful: when k is 0, `nums[-0:]` is the whole list."],
      solution: `def rotate(nums, k):
    if not nums:
        return
    k %= len(nums)
    if k:
        nums[:] = nums[-k:] + nums[:-k]

data = [1, 2, 3, 4, 5]
rotate(data, 2)
print(data)   # [4, 5, 1, 2, 3]
`,
    },
    {
      id: "dsapy-lists-3",
      title: "Squash duplicates",
      difficulty: "tricky",
      prompt: [
        "`nums` is **sorted**. Write `dedupe_sorted(nums)` that moves the distinct values to the front of the same list and returns how many there are, `k`. What's left after position k doesn't matter.",
        "Don't delete anything (no `pop`, `del`, `remove` or `insert`: each one shifts the list). Use a **write pointer**: copy each new value to `nums[write]`, then move `write` on.",
      ],
      starter: `def dedupe_sorted(nums):
    pass

data = [1, 1, 2, 3, 3, 3, 4]
k = dedupe_sorted(data)
print(k, data[:k])   # 4 [1, 2, 3, 4]
`,
      tests: `
class _NoShift(list):
    def pop(self, *a): raise AssertionError("Don't pop: copy values forward with a write pointer instead.")
    def remove(self, *a): raise AssertionError("Don't remove: copy values forward with a write pointer instead.")
    def insert(self, *a): raise AssertionError("Don't insert: copy values forward with a write pointer instead.")
    def __delitem__(self, *a): raise AssertionError("Don't delete: copy values forward with a write pointer instead.")
_a = _NoShift([1, 1, 2, 3, 3, 3, 4])
_k = dedupe_sorted(_a)
assert _k == 4, f"[1, 1, 2, 3, 3, 3, 4] has 4 distinct values, but you returned {_k!r}."
assert list(_a[:4]) == [1, 2, 3, 4], f"The first 4 slots should be [1, 2, 3, 4], but they are {list(_a[:4])}."
_b = _NoShift([5])
assert dedupe_sorted(_b) == 1 and _b[0] == 5, "One item: k is 1."
_c = _NoShift([])
assert dedupe_sorted(_c) == 0, "An empty list has 0 distinct values."
_d = _NoShift([2, 2, 2, 2])
assert dedupe_sorted(_d) == 1 and _d[0] == 2, "All the same: k is 1 and the first slot is 2."
`,
      hints: [
        "If the list is empty return 0. Otherwise start with `write = 1` (the first value is always kept).",
        "For each `i` from 1 on: if `nums[i] != nums[write - 1]`, set `nums[write] = nums[i]` and `write += 1`. Return `write`.",
      ],
      solution: `def dedupe_sorted(nums):
    if not nums:
        return 0
    write = 1
    for i in range(1, len(nums)):
        if nums[i] != nums[write - 1]:
            nums[write] = nums[i]
            write += 1
    return write

data = [1, 1, 2, 3, 3, 3, 4]
k = dedupe_sorted(data)
print(k, data[:k])   # 4 [1, 2, 3, 4]
`,
    },
  ],

  quiz: [
    {
      question: "Which operation is O(n) on a Python list?",
      options: ["nums[500]", "nums.append(7)", "nums.pop()", "nums.pop(0)"],
      answer: 3,
      explanation: "Removing the first item shifts every other item one place left. The other three touch only one slot.",
    },
    {
      question: "After this code, what is `a`?",
      code: `def f(arr):
    arr = [0, 0]

a = [1, 2]
f(a)`,
      options: ["[1, 2]", "[0, 0]", "None", "An error"],
      answer: 0,
      explanation: "`arr = [0, 0]` only points the local name at a new list. To change the caller's list, write `arr[:] = [0, 0]`.",
    },
    {
      question: "Why can `nums[i:j]` inside a loop make code slow?",
      options: ["Slices are always O(1)", "Each slice copies j − i items", "Slices sort the list", "Slices only work on strings"],
      answer: 1,
      explanation: "A slice builds a new list, so it costs time proportional to its length every time the loop runs.",
    },
  ],
};

export default lesson;
