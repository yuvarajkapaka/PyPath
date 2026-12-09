import type { ConceptContent } from "../content-types.ts";

const content: ConceptContent = {
  id: "primer-s03",
  kind: "concept",
  story: { title: "A row of parking spaces", text: ["A car park has numbered spaces in one long row. The attendant can walk straight to space 37 without looking at the others: that's an array's O(1) index access.", "But asking 'is there a red car anywhere?' means walking the whole row. And moving every car one space left is a lot of work. Most array problems are about getting the answer in **one walk** along the row, using as little extra room as possible."] },
  idea: [
    "Almost every array problem is solved by one of a few moves. The most common is **one pass with a running answer**: walk left to right and keep just enough state (the best so far, a count, a sum) to answer at the end. Kadane's algorithm, the largest element and majority voting are all this pattern.",
    "**Two pointers** handle in-place rearranging and sorted data. A *read* pointer scans every item while a *write* pointer marks where the next kept item goes (move zeros, remove duplicates). Pointers at **both ends** walk towards each other (3 Sum after sorting). One pointer per list walks two sorted lists at once (union, intersection, merge).",
    "When you need 'have I seen this before?', use a **dict or set** (Two Sum). When positions matter less than values, **sorting first** often turns an O(n²) search into a scan. And some tricks are pure maths: the sum 0 + 1 + … + n finds a missing number, and reversing pieces of a list rotates it in place.",
  ],
  visual: {
    "kind": "scene",
    "title": "Move zeros: read and write pointers",
    "frames": [
      {
        "caption": "w marks where the next non-zero goes. r reads a 0: skip it.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "w = 0\nfor r in range(len(a)):\n    if a[r] != 0:\n        a[w], a[r] = a[r], a[w]\n        w += 1",
            "line": 3
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              0,
              1,
              0,
              3,
              12
            ],
            "title": "a",
            "keys": [
              "z1",
              "a",
              "z2",
              "b",
              "c"
            ],
            "pointers": {
              "w": 0,
              "r": 0
            },
            "dim": [
              0
            ]
          }
        ]
      },
      {
        "caption": "r reads 1: swap it into position w, then move w on.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "w = 0\nfor r in range(len(a)):\n    if a[r] != 0:\n        a[w], a[r] = a[r], a[w]\n        w += 1",
            "line": 4
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              1,
              0,
              0,
              3,
              12
            ],
            "title": "a",
            "keys": [
              "a",
              "z1",
              "z2",
              "b",
              "c"
            ],
            "pointers": {
              "w": 1,
              "r": 1
            },
            "ok": [
              0
            ]
          }
        ]
      },
      {
        "caption": "r reads 0: skip. w stays put, waiting for the next non-zero.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "w = 0\nfor r in range(len(a)):\n    if a[r] != 0:\n        a[w], a[r] = a[r], a[w]\n        w += 1",
            "line": 3
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              1,
              0,
              0,
              3,
              12
            ],
            "title": "a",
            "keys": [
              "a",
              "z1",
              "z2",
              "b",
              "c"
            ],
            "pointers": {
              "w": 1,
              "r": 2
            },
            "ok": [
              0
            ],
            "dim": [
              2
            ]
          }
        ]
      },
      {
        "caption": "r reads 3: swap it into position w.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "w = 0\nfor r in range(len(a)):\n    if a[r] != 0:\n        a[w], a[r] = a[r], a[w]\n        w += 1",
            "line": 4
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              1,
              3,
              0,
              0,
              12
            ],
            "title": "a",
            "keys": [
              "a",
              "b",
              "z2",
              "z1",
              "c"
            ],
            "pointers": {
              "w": 2,
              "r": 3
            },
            "ok": [
              0,
              1
            ]
          }
        ]
      },
      {
        "caption": "r reads 12: swap. One pass, O(n), no extra list: the non-zeros kept their order and the zeros ended up at the back.",
        "panels": [
          {
            "kind": "code",
            "id": "c",
            "code": "w = 0\nfor r in range(len(a)):\n    if a[r] != 0:\n        a[w], a[r] = a[r], a[w]\n        w += 1",
            "line": 5
          },
          {
            "kind": "row",
            "id": "a",
            "cells": [
              1,
              3,
              12,
              0,
              0
            ],
            "title": "a",
            "keys": [
              "a",
              "b",
              "c",
              "z1",
              "z2"
            ],
            "pointers": {
              "w": 3
            },
            "ok": [
              0,
              1,
              2
            ],
            "dim": [
              3,
              4
            ]
          }
        ]
      }
    ]
  },
  keyPoints: [
    "Before coding, ask: can I answer in **one pass** if I remember the right thing (best so far, current run, a count)?",
    "In-place rearranging → a **read** pointer and a **write** pointer. Sorted data → pointers that move towards each other or along two lists.",
    "'Find a partner value' → a **dict** from value to index. 'Unique triplets' → **sort**, fix one item, then two pointers, skipping repeats.",
    "Matrices: walk with **boundaries** (spiral), or combine simple moves (rotate = transpose, then reverse each row).",
    "Rotating by k: use `k %= n` first, then three reversals. Counting pairs i < j with a condition is often a **merge sort** in disguise.",
  ],
  mistakes: [
    { title: "Forgetting k can exceed n", text: "Rotating a list of 5 by 7 places is the same as by 2. Always reduce with `k %= n` (and handle an empty list)." },
    { title: "Duplicate answers in 3 Sum / 4 Sum", text: "After sorting, skip an item if it equals the previous one at the same loop level, both for the fixed item and when moving the pointers." },
    { title: "Kadane with an all-negative list", text: "Start the best answer at `nums[0]` (or −∞), not 0, or you'll return 0 for [−3, −1]." },
    { title: "Overwriting markers too early", text: "In Set Matrix Zeroes, if you zero rows while still reading the markers in row 0 and column 0, you'll wipe out information you haven't used yet. Remember separately whether the first column needs zeroing." },
  ],
  template: {
    title: "one pass with a running answer (Kadane)",
    code: `def max_subarray(nums):
    best = cur = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)   # extend the current run, or start fresh at x
        best = max(best, cur)
    return best
`,
    note: "The same shape (a 'current' value and a 'best' value updated per item) solves consecutive ones, max product (track a max and a min) and the leaders problem (scan from the right).",
  },
  quiz: [
    {
      question: "What does this print?",
      code: `nums = [1, 2, 3, 4, 5]
k = 7 % len(nums)
nums[:] = nums[k:] + nums[:k]
print(nums)
`,
      options: ["[3, 4, 5, 1, 2]", "[4, 5, 1, 2, 3]", "[1, 2, 3, 4, 5]", "[5, 1, 2, 3, 4]"],
      answer: 0,
      explanation: "7 % 5 is 2, so this is a left rotation by 2: [3, 4, 5] then [1, 2].",
    },
    {
      question: "Two Sum asks for the indexes of two numbers that add up to target. What makes it O(n)?",
      options: ["Sorting, then binary search for each number", "A dict from value to index: for each x, check whether target − x was already seen", "Two nested loops", "Kadane's algorithm"],
      answer: 1,
      explanation: "Each lookup is O(1), so one pass is enough. Sorting would also work in O(n log n), but it loses the original indexes.",
    },
    {
      question: "What does this print?",
      code: `nums = [3, 3, 4, 2, 3, 3, 1]
cand, count = None, 0
for x in nums:
    if count == 0:
        cand = x
    count += 1 if x == cand else -1
print(cand)
`,
      options: ["3", "4", "1", "2"],
      answer: 0,
      explanation: "Boyer–Moore voting: each non-matching item cancels one vote. A value appearing more than half the time can't be cancelled out.",
    },
  ],
  guide: {
    intro: "Read the technique headings first: once you know which pattern a problem uses, the code is usually short.",
    groups: [
      { technique: "One pass with a running answer", problems: [
        { id: "s03-linear-search", tip: "Walk the list; return the first index where the item equals target, else −1." },
        { id: "s03-largest-element", tip: "Keep the biggest value seen so far." },
        { id: "s03-second-largest-element", tip: "Keep two values, `first` and `second`. A bigger item pushes `first` down to `second`; an item strictly between them replaces `second`. Ignore items equal to `first`." },
        { id: "s03-maximum-consecutive-ones", tip: "Count the current run of 1s (reset to 0 on a 0) and keep the longest run." },
        { id: "s03-leaders-in-an-array", tip: "Scan from the **right**, keeping the maximum so far: an item bigger than it is a leader. Reverse the leaders at the end." },
        { id: "s03-find-missing-number", tip: "The full range 0..n sums to n(n+1)/2; subtract the actual sum. (XOR of everything also works.)" },
        { id: "s03-majority-element-i", tip: "Boyer–Moore voting: keep a candidate and a count; a different item cancels one vote (see the quiz)." },
        { id: "s03-majority-element-ii", tip: "At most **two** values can appear more than n/3 times: run voting with two candidates, then count both again to confirm." },
        { id: "s03-kadanes-algorithm", tip: "Extend the current subarray or restart at the current item, whichever is bigger (the template)." },
        { id: "s03-maximum-product-subarray-in-an-array", tip: "A negative number flips the biggest product into the smallest, so track both the max and min product ending here. Or take the best of prefix and suffix products, restarting after a 0." },
        { id: "s03-find-the-repeating-and-missing-number", tip: "Compare with 1..n: the sum difference gives repeating − missing and the sum-of-squares difference gives repeating² − missing². Solve the two equations. (A count array also works in O(n) space.)" },
      ] },
      { technique: "Rearranging in place", problems: [
        { id: "s03-left-rotate-array-by-one", tip: "Save the first item, shift everything left by one, put the saved item at the end." },
        { id: "s03-left-rotate-array-by-k-places", tip: "`k %= n`, then reverse the first k items, reverse the rest, and reverse the whole list." },
        { id: "s03-move-zeros-to-end", tip: "Read pointer + write pointer: swap each non-zero into the write position (the visual above)." },
        { id: "s03-remove-duplicates-from-sorted-array", tip: "Write pointer: copy an item only when it differs from the last item written. Return the new length." },
        { id: "s03-rearrange-array-elements-by-sign", tip: "Make a result list and two write indexes: positives go to 0, 2, 4…, negatives to 1, 3, 5…" },
        { id: "s03-sort-an-array-of-0s-1s-and-2s", tip: "Dutch national flag: pointers `low`, `mid`, `high`. A 0 swaps to low, a 2 swaps to high (don't advance mid), a 1 just advances mid." },
        { id: "s03-next-permutation", tip: "From the right, find the first i with `nums[i] < nums[i+1]`. Swap it with the rightmost item bigger than it, then reverse everything after i. If there's no such i, reverse the whole list." },
      ] },
      { technique: "Two sorted lists, two pointers", problems: [
        { id: "s03-union-of-two-sorted-arrays", tip: "Walk both lists, always taking the smaller head; skip a value equal to the last one added." },
        { id: "s03-intersection-of-two-sorted-arrays", tip: "Walk both: if the heads are equal, keep it and move both; otherwise move the smaller one." },
        { id: "s03-merge-two-sorted-arrays-without-extra-space", tip: "Compare a's largest with b's smallest: swap while a's end is bigger, moving inwards. Then sort each list. (The 'gap' method does it without sorting.)" },
      ] },
      { technique: "Hashing, or sort + pointers", problems: [
        { id: "s03-two-sum", tip: "Dict from value to index: for each x, look up `target - x` before storing x." },
        { id: "s03-3-sum", tip: "Sort. Fix `nums[i]`, then move two pointers from both ends of the rest towards each other. Skip repeated values." },
        { id: "s03-4-sum", tip: "Sort. Fix two items with two loops, then two pointers for the other pair. Skip repeats at every level." },
      ] },
      { technique: "Counting pairs with merge sort", problems: [
        { id: "s03-count-inversions", tip: "During merge, when an item from the right half is taken first, it's smaller than **all** remaining left items: add that many." },
        { id: "s03-reverse-pairs", tip: "Before merging two sorted halves, for each left item move a pointer through the right half while `left > 2 * right`, and add the count. Then merge as usual." },
      ] },
      { technique: "Matrices", problems: [
        { id: "s03-print-the-matrix-in-spiral-manner", tip: "Keep four boundaries (top, bottom, left, right). Walk one side, then shrink that boundary. Check top ≤ bottom and left ≤ right before the last two sides." },
        { id: "s03-rotate-matrix-by-90-degrees", tip: "Transpose (swap `m[i][j]` with `m[j][i]` for j > i), then reverse each row." },
        { id: "s03-set-matrix-zeroes", tip: "Use row 0 and column 0 as markers for which rows and columns to zero, with one extra flag for column 0. Fill from the bottom-right so the markers are read before they're overwritten." },
        { id: "s03-pascals-triangle-i", tip: "The value at row r, column c is the binomial coefficient C(r−1, c−1). Build it with a running product: multiply by (r − k), divide by k." },
        { id: "s03-pascals-triangle-ii", tip: "Build the row term by term: each term is the previous one × (n − k) / k." },
        { id: "s03-pascals-triangle-iii", tip: "Each row starts and ends with 1; each inner item is the sum of the two items above it in the previous row." },
      ] },
    ],
  },
};

export default content;
