import type { ConceptContent } from "../content-types.ts";

const content: ConceptContent = {
  id: "primer-s02",
  kind: "concept",
  story: { title: "Sorting a hand of cards", text: ["Pick up five playing cards one at a time. Most people slide each new card into the right spot among the cards already in their hand. That's a sorting algorithm, and it's called insertion sort.", "A librarian with ten thousand returned books works differently. They split the pile, sort the smaller piles, then merge them. That's merge sort. Same goal, very different speed on big inputs."] },
  idea: [
    "A **comparison sort** puts items in order by comparing two at a time. The three simple ones each keep a **sorted part** of the list that grows by one item per pass. **Selection sort** finds the smallest remaining item and swaps it to the front. **Bubble sort** swaps neighbours that are out of order, so the largest item 'bubbles' to the end. **Insertion sort** takes the next item and slides it left into place. All three take O(n²) time in the worst case.",
    "The fast ones use **divide and conquer**. **Merge sort** splits the list in half, sorts each half, then merges the two sorted halves with two pointers, always O(n log n). **Quick sort** picks a **pivot**, moves smaller items to its left and larger ones to its right (partitioning), then sorts the two sides. It's O(n log n) on average but O(n²) if the pivot is always the smallest or largest item, so pick it at random.",
    "A sort is **stable** if equal items keep their original order. Insertion, bubble and merge sort are stable; selection and quick sort are not. In real code you'll call Python's `sorted()` (Timsort, stable, O(n log n)), but knowing how sorting works is what lets you count inversions, find the k-th smallest item, and spot when a problem is 'sort first, then scan'.",
  ],
  visual: {
    "kind": "scene",
    "title": "Insertion sort on [5, 2, 4, 1, 3]",
    "frames": [
      {
        "caption": "The first item on its own is already a sorted part (green).",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "for i in range(1, len(a)):\n    x, j = a[i], i - 1\n    while j >= 0 and a[j] > x:\n        a[j + 1] = a[j]\n        j -= 1\n    a[j + 1] = x",
            "line": 1
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              5,
              2,
              4,
              1,
              3
            ],
            "title": "a",
            "keys": [
              5,
              2,
              4,
              1,
              3
            ],
            "ok": [
              0
            ],
            "pointers": {
              "i": 1
            }
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "shifts",
                "value": 0
              }
            ]
          }
        ]
      },
      {
        "caption": "Take 2 and slide it left past 5. The sorted part is now [2, 5].",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "for i in range(1, len(a)):\n    x, j = a[i], i - 1\n    while j >= 0 and a[j] > x:\n        a[j + 1] = a[j]\n        j -= 1\n    a[j + 1] = x",
            "line": 6
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              2,
              5,
              4,
              1,
              3
            ],
            "title": "a",
            "keys": [
              2,
              5,
              4,
              1,
              3
            ],
            "ok": [
              1
            ],
            "hi": [
              0
            ],
            "pointers": {
              "i": 2
            }
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "shifts",
                "value": 1,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "Take 4: it slides past 5 and stops after 2.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "for i in range(1, len(a)):\n    x, j = a[i], i - 1\n    while j >= 0 and a[j] > x:\n        a[j + 1] = a[j]\n        j -= 1\n    a[j + 1] = x",
            "line": 6
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              2,
              4,
              5,
              1,
              3
            ],
            "title": "a",
            "keys": [
              2,
              4,
              5,
              1,
              3
            ],
            "ok": [
              0,
              2
            ],
            "hi": [
              1
            ],
            "pointers": {
              "i": 3
            }
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "shifts",
                "value": 2,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "Take 1: it is smaller than everything, so it slides all the way to the front (3 shifts).",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "for i in range(1, len(a)):\n    x, j = a[i], i - 1\n    while j >= 0 and a[j] > x:\n        a[j + 1] = a[j]\n        j -= 1\n    a[j + 1] = x",
            "line": 6
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              1,
              2,
              4,
              5,
              3
            ],
            "title": "a",
            "keys": [
              1,
              2,
              4,
              5,
              3
            ],
            "ok": [
              1,
              2,
              3
            ],
            "hi": [
              0
            ],
            "pointers": {
              "i": 4
            }
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "shifts",
                "value": 5,
                "tone": "hi"
              }
            ]
          }
        ]
      },
      {
        "caption": "Take 3: it stops after 2. Sorted. Item i can shift up to i places, so the worst case is O(n²); a nearly sorted list is close to O(n).",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "for i in range(1, len(a)):\n    x, j = a[i], i - 1\n    while j >= 0 and a[j] > x:\n        a[j + 1] = a[j]\n        j -= 1\n    a[j + 1] = x",
            "line": 6
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              1,
              2,
              3,
              4,
              5
            ],
            "title": "a",
            "keys": [
              1,
              2,
              3,
              4,
              5
            ],
            "ok": [
              0,
              1,
              2,
              3,
              4
            ]
          },
          {
            "kind": "vars",
            "id": "v",
            "title": "Variables",
            "items": [
              {
                "name": "shifts",
                "value": 7,
                "tone": "ok"
              }
            ]
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Selection, bubble and insertion sort grow a sorted part one item at a time: O(n²), O(1) extra space.",
    "Insertion sort is fast on **nearly sorted** input (each item moves only a little), and bubble sort can stop early when a pass makes no swaps.",
    "Merge sort: split, sort both halves, merge with two pointers. Always O(n log n), O(n) extra space, stable.",
    "Quick sort: partition around a pivot, then sort each side. O(n log n) on average; a random pivot avoids the O(n²) worst case.",
    "The **merge step** is reusable: it also counts inversions and reverse pairs in Step 3.",
  ],
  mistakes: [
    { title: "Off-by-one in the inner loop", text: "After pass i of bubble sort the last i items are already in place. Loop to `n - 1 - i`, not `n`, or you'll read past the end." },
    { title: "Forgetting the leftovers in merge", text: "When one half runs out, the rest of the other half still has to be copied. Add `out += left[i:] + right[j:]` after the loop." },
    { title: "Always using the first item as the pivot", text: "On already-sorted input every partition is lopsided and quick sort becomes O(n²), with recursion n levels deep. Choose a random pivot." },
    { title: "Recursing on the whole list", text: "Pass index ranges (`lo`, `hi`) rather than slicing new lists on every call, or quick sort loses its in-place advantage." },
  ],
  template: {
    title: "merge two sorted lists, then merge sort",
    code: `def merge(left, right):
    out, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:        # <= keeps the sort stable
            out.append(left[i]); i += 1
        else:
            out.append(right[j]); j += 1
    return out + left[i:] + right[j:]  # one side may have leftovers

def merge_sort(nums):
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    return merge(merge_sort(nums[:mid]), merge_sort(nums[mid:]))
`,
    note: "The recursion is only log₂(n) levels deep, so it's safe even for a million items.",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `nums = [4, 3, 1]
for i in range(len(nums) - 1):
    for j in range(len(nums) - 1 - i):
        if nums[j] > nums[j + 1]:
            nums[j], nums[j + 1] = nums[j + 1], nums[j]
    print(nums)
`,
      options: ["[3, 1, 4]\n[1, 3, 4]", "[3, 4, 1]\n[1, 3, 4]", "[1, 3, 4]\n[1, 3, 4]", "[3, 1, 4]\n[3, 1, 4]"],
      answer: 0,
      explanation: "Pass 1 swaps 4 past 3 and past 1, giving [3, 1, 4]: the largest item reaches the end. Pass 2 swaps 3 and 1.",
    },
    {
      question: "Which sort is O(n log n) even in its worst case?",
      options: ["Quick sort", "Merge sort", "Insertion sort", "Selection sort"],
      answer: 1,
      explanation: "Merge sort always splits exactly in half. Quick sort can degrade to O(n²) with bad pivots; insertion and selection sort are O(n²).",
    },
    {
      question: "Your list is already almost sorted: only two neighbours are swapped. Which simple sort finishes in about O(n)?",
      options: ["Selection sort", "Insertion sort", "Quick sort with the first item as pivot", "None of them"],
      answer: 1,
      explanation: "Insertion sort moves each item only as far as it's out of place. Selection sort still scans the whole rest of the list for every position.",
    },
  ],
  guide: {
    intro: "Every problem in this step asks you to sort a list with a **specific** algorithm, so the judge checks the method too, not just the result. Write each one yourself before looking at the approaches.",
    groups: [
      { technique: "Grow a sorted part (O(n²))", problems: [
        { id: "s02-selection-sort", tip: "For each position i, find the index of the smallest item in `nums[i:]` and swap it into position i." },
        { id: "s02-bubble-sort", tip: "Repeatedly swap out-of-order neighbours; after pass i the last i items are final. Stop early if a pass makes no swaps." },
        { id: "s02-insertion-sorting", tip: "For each item, shift bigger items in the sorted prefix one step right, then drop the item into the gap." },
        { id: "s02-recursive-bubble-sort", tip: "One bubble pass puts the largest item last; then call yourself on the first n − 1 items." },
        { id: "s02-recursive-insertion-sort", tip: "Call yourself on the first n − 1 items, then slide the last item left into place." },
      ] },
      { technique: "Divide and conquer (O(n log n))", problems: [
        { id: "s02-merge-sorting", tip: "Split in half, sort each half, merge with two pointers (see the template)." },
        { id: "s02-quick-sorting", tip: "Pick a random pivot, partition so smaller items go left and bigger go right, then sort both sides. Loop on the larger side to keep the recursion shallow." },
      ] },
    ],
  },
};

export default content;
