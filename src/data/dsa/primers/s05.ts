import type { ConceptContent } from "../content-types.ts";

const content: ConceptContent = {
  id: "primer-s05",
  kind: "concept",
  story: { title: "Guessing a number from 1 to 100", text: ["A friend thinks of a number from 1 to 100 and answers 'higher' or 'lower'. Guess 50 and you've ruled out half the numbers with one question. After 7 guesses you're certain, because 2⁷ = 128 > 100.", "Binary search is that game. It needs only one thing: a yes/no question whose answers go **no, no, no, …, yes, yes, yes** as the guess grows. Then you can find where 'no' turns into 'yes' in O(log n) steps."] },
  idea: [
    "Keep a range `[lo, hi]` that surely contains the answer. Check the middle; the answer tells you which half to keep. Each step halves the range, so a million items need about 20 checks.",
    "The safest way to write it is as **'find the first position where a condition becomes true'**. Lower bound is the first i with `nums[i] >= x`; upper bound is the first i with `nums[i] > x`; first occurrence, insert position, floor and ceil all follow from these. **Rotated** arrays add one rule: when you split at mid, at least one half is sorted, so you can check whether the target lies in it.",
    "The big idea of this step is **binary search on the answer**. Many problems ask for 'the smallest speed / capacity / largest distance such that something is possible'. If 'possible with value v' is monotonic (once it's yes, bigger values stay yes), binary search over v and write a greedy `feasible(v)` check that runs in O(n).",
  ],
  visual: {
    "kind": "scene",
    "title": "Lower bound of 7 in a sorted list",
    "frames": [
      {
        "caption": "Find the first index with nums[i] >= 7. The answer lies in [lo, hi]; hi starts at 'end', past the last item. mid = 3.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "lo, hi = 0, len(nums)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if nums[mid] >= x:\n        hi = mid\n    else:\n        lo = mid + 1\nreturn lo",
            "line": 3
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              1,
              3,
              5,
              7,
              7,
              9,
              11,
              "end"
            ],
            "title": "nums",
            "pointers": {
              "lo": 0,
              "mid": 3,
              "hi": 7
            },
            "hi": [
              3
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "lo",
                "value": 0
              },
              {
                "name": "hi",
                "value": 7
              },
              {
                "name": "mid",
                "value": 3,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "nums[3] = 7 >= 7, so 3 might be the answer: keep it and drop the right half. hi = 3, mid = 1.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "lo, hi = 0, len(nums)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if nums[mid] >= x:\n        hi = mid\n    else:\n        lo = mid + 1\nreturn lo",
            "line": 5
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              1,
              3,
              5,
              7,
              7,
              9,
              11,
              "end"
            ],
            "title": "nums",
            "pointers": {
              "lo": 0,
              "mid": 1,
              "hi": 3
            },
            "hi": [
              1
            ],
            "dim": [
              4,
              5,
              6,
              7
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "lo",
                "value": 0
              },
              {
                "name": "hi",
                "value": 3,
                "tone": "hi"
              },
              {
                "name": "mid",
                "value": 1,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "nums[1] = 3 < 7: the answer is further right. lo = 2, mid = 2.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "lo, hi = 0, len(nums)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if nums[mid] >= x:\n        hi = mid\n    else:\n        lo = mid + 1\nreturn lo",
            "line": 7
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              1,
              3,
              5,
              7,
              7,
              9,
              11,
              "end"
            ],
            "title": "nums",
            "pointers": {
              "lo": 2,
              "mid": 2,
              "hi": 3
            },
            "hi": [
              2
            ],
            "dim": [
              0,
              1,
              4,
              5,
              6,
              7
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "lo",
                "value": 2,
                "tone": "hi"
              },
              {
                "name": "hi",
                "value": 3
              },
              {
                "name": "mid",
                "value": 2,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "nums[2] = 5 < 7, so lo = 3. Now lo == hi and the loop ends: the lower bound is index 3.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "lo, hi = 0, len(nums)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if nums[mid] >= x:\n        hi = mid\n    else:\n        lo = mid + 1\nreturn lo",
            "line": 8
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              1,
              3,
              5,
              7,
              7,
              9,
              11,
              "end"
            ],
            "title": "nums",
            "pointers": {
              "lo": 3,
              "hi": 3
            },
            "ok": [
              3
            ],
            "dim": [
              0,
              1,
              2,
              4,
              5,
              6,
              7
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "lo",
                "value": 3,
                "tone": "ok"
              },
              {
                "name": "hi",
                "value": 3,
                "tone": "ok"
              }
            ]
          },
          {
            "kind": "output",
            "id": "o",
            "title": "Result",
            "lines": [
              "3"
            ]
          }
        ]
      },
      {
        "caption": "The range of candidates halved each time (7 → 3 → 1 → 0): O(log n). If x were bigger than everything, the answer would be 'end'.",
        "panels": [
          {
            "kind": "row",
            "id": "a",
            "cells": [
              1,
              3,
              5,
              7,
              7,
              9,
              11,
              "end"
            ],
            "title": "nums",
            "ok": [
              3
            ]
          },
          {
            "kind": "note",
            "id": "n",
            "text": "The same loop gives upper bound with `>` instead of `>=`, and works for 'first day that works' answer searches.",
            "tone": "ok"
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Binary search needs a **monotonic** yes/no question, not necessarily a sorted list.",
    "Use one template, 'first index where `ok(i)` is true', with `lo, hi = 0, n` and `while lo < hi`. Lower bound, upper bound and most variants are just different `ok`s.",
    "Rotated sorted list: at every mid, one half is sorted. If the target is inside that half's range, search it; otherwise search the other half.",
    "**On the answer:** pick the range of possible answers, write `feasible(v)` (usually a greedy O(n) pass), and binary search for the smallest (or largest) feasible v.",
    "For real-valued answers, repeat a fixed number of times (say 100) instead of `while lo < hi`.",
  ],
  mistakes: [
    { title: "Infinite loops", text: "With `while lo < hi`, set `hi = mid` when ok and `lo = mid + 1` when not. If you search for the *last* true instead, round mid up: `mid = (lo + hi + 1) // 2`." },
    { title: "Wrong search range on the answer", text: "The range must include the true answer. For Koko it's 1..max(piles); for shipping it's max(weights)..sum(weights)." },
    { title: "Duplicates in rotated arrays", text: "When `nums[lo] == nums[mid] == nums[hi]` you can't tell which half is sorted. Shrink both ends by one and continue." },
    { title: "Mixing up floor and ceil", text: "Ceil is the lower bound (first item ≥ x). Floor is the item just before the upper bound (last item ≤ x)." },
  ],
  template: {
    title: "first value where ok() becomes true",
    code: `def first_true(lo, hi, ok):
    # ok(v) must be False...False, True...True across lo..hi;
    # returns the first True, or hi if none is True in [lo, hi).
    while lo < hi:
        mid = (lo + hi) // 2
        if ok(mid):
            hi = mid        # mid works; maybe something smaller does too
        else:
            lo = mid + 1    # mid fails; the answer is to the right
    return lo

# lower bound:   first_true(0, len(nums), lambda i: nums[i] >= x)
# Koko's speed:  first_true(1, max(piles) + 1, lambda k: hours(k) <= h)
`,
    note: "On the answer, 'largest v that works' is just the first v that **fails**, minus 1.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `nums = [2, 4, 4, 4, 8]
lo, hi = 0, len(nums)
while lo < hi:
    mid = (lo + hi) // 2
    if nums[mid] > 4:
        hi = mid
    else:
        lo = mid + 1
print(lo)
`,
      options: ["4", "1", "3", "5"],
      answer: 0,
      explanation: "This is the upper bound of 4: the first index with a value > 4 is 4 (the 8).",
    },
    {
      question: "Koko must eat all bananas within h hours. Why can we binary search her speed k?",
      options: ["Because the piles are sorted", "Because if speed k is fast enough, every speed above k is also fast enough", "Because h is small", "Because each pile is eaten in one hour"],
      answer: 1,
      explanation: "Feasibility is monotonic in k, so the feasible speeds form a block [answer, ∞).",
    },
    {
      question: "In [5, 6, 7, 1, 2, 3, 4], mid lands on 1 (index 3). Which half is sorted?",
      options: ["The left half [5, 6, 7, 1]", "The right half [1, 2, 3, 4]", "Neither", "Both"],
      answer: 1,
      explanation: "nums[mid] = 1 ≤ nums[hi] = 4, so mid..hi is sorted. The rotation point is in the left half.",
    },
  ],
  guide: {
    intro: "Identify the yes/no question first. On sorted lists it's about the values; in the 'on answers' problems it's 'can we do it with v?'.",
    groups: [
      { technique: "Searching a sorted list", problems: [
        { id: "s05-search-x-in-sorted-array", tip: "Classic binary search: compare with the middle and keep the half that can still contain target." },
        { id: "s05-lower-bound", tip: "First index with `nums[i] >= x` (the template)." },
        { id: "s05-upper-bound", tip: "First index with `nums[i] > x`." },
        { id: "s05-search-insert-position", tip: "Exactly the lower bound." },
        { id: "s05-floor-and-ceil-in-sorted-array", tip: "Ceil is the item at the lower bound; floor is the item just before the upper bound. Return −1 where none exists." },
        { id: "s05-first-and-last-occurrence", tip: "First = lower bound of target; last = upper bound − 1. Check that target is really there." },
        { id: "s05-single-element-in-sorted-array", tip: "Before the single item, pairs start at even indexes; after it, at odd ones. Search for the first even index i where `nums[i] != nums[i+1]`." },
        { id: "s05-count-occurrences-in-a-sorted-array", tip: "Upper bound − lower bound: the run of x starts at one and ends just before the other." },
      ] },
      { technique: "Rotated sorted lists", problems: [
        { id: "s05-search-in-rotated-sorted-array-i", tip: "At each mid, find the sorted half; if target is inside its range go there, otherwise go to the other half." },
        { id: "s05-search-in-rotated-sorted-array-ii", tip: "Same, but when `nums[lo] == nums[mid] == nums[hi]`, shrink both ends by one." },
        { id: "s05-find-minimum-in-rotated-sorted-array", tip: "If `nums[mid] > nums[hi]`, the minimum is right of mid; else it's at mid or left of it." },
        { id: "s05-find-out-how-many-times-the-array-is-rotated", tip: "The number of rotations is the index of the minimum." },
        { id: "s05-find-peak-element", tip: "If `nums[mid] < nums[mid+1]`, a peak lies to the right (you're on an upward slope); otherwise at mid or to the left." },
      ] },
      { technique: "Binary search on the answer", text: "Find the range of possible answers, write a greedy `feasible(v)`, then search.", problems: [
        { id: "s05-find-square-root-of-a-number", tip: "Largest r with `r * r <= n`: search r in 0..n." },
        { id: "s05-find-nth-root-of-a-number", tip: "Search x in 1..m comparing `x ** n` with m (stop early once the power passes m)." },
        { id: "s05-find-the-smallest-divisor", tip: "Feasible(d): `sum(ceil(x / d)) <= threshold`. Search d in 1..max(nums)." },
        { id: "s05-koko-eating-bananas", tip: "Feasible(k): `sum(ceil(p / k)) <= h`. Search k in 1..max(piles)." },
        { id: "s05-minimum-days-to-make-m-bouquets", tip: "Feasible(day): scan bloom days counting runs of bloomed flowers, adding `run // k` bouquets. Search day between min and max bloom. If m·k > n, return −1." },
        { id: "s05-capacity-to-ship-packages-within-d-days", tip: "Feasible(cap): load in order, starting a new day when the next parcel doesn't fit; count days ≤ d. Search cap in max(w)..sum(w)." },
        { id: "s05-kth-missing-positive-number", tip: "Up to index i, `arr[i] - (i + 1)` numbers are missing. Find the first i where that's ≥ k; the answer is `i + k`." },
        { id: "s05-painters-partition", tip: "Feasible(limit): greedily give each painter boards until the next would exceed the limit; count painters ≤ k. Search limit in max..sum." },
        { id: "s05-split-array-largest-sum", tip: "Same as the painter's partition: the largest part sum is the limit." },
        { id: "s05-book-allocation-problem", tip: "Same shape again: pages per student is the limit, students are the groups. If m > number of books, return −1." },
        { id: "s05-aggressive-cows", tip: "Sort the stalls. Feasible(d): place cows greedily, each at the first stall ≥ d past the last cow; check ≥ k cows fit. Search the **largest** feasible d." },
        { id: "s05-minimize-max-distance-to-gas-station", tip: "Real-valued answer: Feasible(d) counts the extra stations each gap needs, `ceil(gap / d) - 1`, summed ≤ k. Bisect about 100 times." },
      ] },
      { technique: "Two sorted lists", problems: [
        { id: "s05-median-of-2-sorted-arrays", tip: "Binary search how many items to take from the shorter list for the left half, so that every left item ≤ every right item. The median comes from the four border items." },
        { id: "s05-kth-element-of-2-sorted-arrays", tip: "The same partition idea with the left side holding exactly k items." },
      ] },
      { technique: "2D grids", problems: [
        { id: "s05-find-row-with-maximum-1s", tip: "Each row's 1s start at its lower bound of 1, so count = m − lower bound. (Or walk a staircase from the top-right.)" },
        { id: "s05-search-in-a-2d-matrix", tip: "Treat the matrix as one sorted list of n·m items: index k is at `matrix[k // m][k % m]`." },
        { id: "s05-search-in-2d-matrix-ii", tip: "Start at the top-right: too big → move left, too small → move down. O(n + m)." },
        { id: "s05-find-peak-element-ii", tip: "Binary search the column: find the max of the middle column, then move towards a bigger left or right neighbour." },
        { id: "s05-matrix-median", tip: "Binary search the value v: count items ≤ v with an upper bound on each row. The median is the first v whose count exceeds n·m // 2." },
      ] },
    ],
  },
};

export default content;
