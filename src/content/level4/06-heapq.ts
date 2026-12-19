import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "dsa-heapq",
  level: 4,
  title: "heapq: always grab the smallest",
  summary: "A priority queue in a plain list: smallest out first, in O(log n).",
  glyph: "heap",
  topic: "Heaps",
  minutes: 15,

  visual: VISUALS["dsa-heapq"],
  talk: TALKS["dsa-heapq"],

  idea: {
    text: [
      "In a hospital emergency room, patients aren't seen in arrival order: the most urgent goes next, even if they just walked in. A **heap** keeps things in exactly that kind of order: you can always take out the smallest (most urgent) item quickly.",
      "Python's `heapq` turns a normal list into a **min-heap**. `heappush(h, x)` and `heappop(h)` take O(log n), `h[0]` peeks at the smallest in O(1), and `heapify(list)` builds a heap from a list in O(n).",
      "There's no max-heap: push `-x` and negate again when you pop. To attach data, push tuples like `(priority, name)`: tuples compare by their first item, then the second.",
    ],
    example: {
      title: "The k largest trick",
      text: ["To keep the k largest numbers from a stream, keep a min-heap of size k: when it grows past k, pop the smallest. What stays are the k largest, and `h[0]` is the k-th largest."],
    },
  },

  example: {
    intro: "Patients by urgency, a max-heap with negatives, and the k largest from a list.",
    code: `import heapq

er = []
heapq.heappush(er, (3, "sprained ankle"))
heapq.heappush(er, (1, "chest pain"))
heapq.heappush(er, (2, "deep cut"))
while er:
    urgency, case = heapq.heappop(er)
    print(urgency, case)

scores = [40, 75, 10, 90, 60]
max_heap = [-s for s in scores]
heapq.heapify(max_heap)
print("highest:", -max_heap[0])

top = []
for s in scores:
    heapq.heappush(top, s)
    if len(top) > 3:
        heapq.heappop(top)            # drop the smallest
print("top 3:", sorted(top), "3rd largest:", top[0])
`,
    tryThis: ["Print `er` after the three pushes: is it sorted?", "Try `heapq.nlargest(2, scores)`."],
  },

  keyPoints: [
    "`heappush` and `heappop` are O(log n); `h[0]` is always the smallest; `heapify` turns a list into a heap in O(n).",
    "heapq is a **min**-heap. For a max-heap, push `-x` and negate on the way out.",
    "Push tuples `(priority, item)` to order by priority. Add a counter in the middle, `(priority, count, item)`, if items can't be compared.",
    "The heap list is **not** sorted: only `h[0]` is guaranteed to be the smallest.",
  ],
  mistake: {
    title: "Reading the heap as if it were sorted",
    wrong: `import heapq
h = [5, 1, 8, 3]
heapq.heapify(h)
second_smallest = h[1]     # not guaranteed!`,
    right: `import heapq
h = [5, 1, 8, 3]
heapq.heapify(h)
smallest = heapq.heappop(h)
second_smallest = h[0]     # after popping, the new top is the next smallest`,
    why: "A heap only promises that each parent is smaller than its children. h[1] might be bigger than h[2].",
  },

  predict: {
    code: `import heapq
h = []
for x in [5, 1, 8, 3]:
    heapq.heappush(h, x)
print(heapq.heappop(h), heapq.heappop(h), h[0])
`,
    options: ["1 3 5", "5 1 8", "1 3 8", "8 5 3"],
    answer: 0,
    explanation: "Pops come out smallest first: 1, then 3. What's left is {5, 8}, and h[0] is the smallest of those, 5.",
  },

  exercises: [
    {
      id: "dsapy-heap-1",
      title: "k smallest",
      difficulty: "easy",
      prompt: [
        "`k_smallest(nums, k)` returns the k smallest numbers in ascending order. If k is bigger than the list, return all of them, sorted.",
        "Use `heapq`: either heapify a copy and pop k times, or `heapq.nsmallest`.",
      ],
      starter: `import heapq

def k_smallest(nums, k):
    pass

print(k_smallest([7, 2, 9, 4, 1], 3))   # [1, 2, 4]
`,
      tests: `
assert k_smallest([7, 2, 9, 4, 1], 3) == [1, 2, 4], f"The 3 smallest are [1, 2, 4], got {k_smallest([7, 2, 9, 4, 1], 3)}."
assert k_smallest([5], 3) == [5], "k bigger than the list: return everything, sorted."
assert k_smallest([3, 3, 1], 2) == [1, 3], "Duplicates count separately: [1, 3]."
_orig = [4, 1, 3]
k_smallest(_orig, 2)
assert _orig == [4, 1, 3], "Don't change the caller's list: heapify a copy (nums[:]) if you need to."
`,
      hints: ["`h = nums[:]`, `heapq.heapify(h)`, then pop `min(k, len(h))` times into a result list.", "Or simply `return heapq.nsmallest(k, nums)`."],
      solution: `import heapq

def k_smallest(nums, k):
    h = nums[:]
    heapq.heapify(h)
    return [heapq.heappop(h) for _ in range(min(k, len(h)))]

print(k_smallest([7, 2, 9, 4, 1], 3))   # [1, 2, 4]
`,
    },
    {
      id: "dsapy-heap-2",
      title: "k-th largest",
      difficulty: "medium",
      prompt: [
        "`kth_largest(nums, k)` returns the k-th largest number (k = 1 is the largest). Duplicates count: in `[3, 3, 2]` the 2nd largest is 3.",
        "Keep a min-heap of the k largest seen so far: push each number, and pop when the heap grows past k. The answer is `heap[0]`.",
      ],
      starter: `import heapq

def kth_largest(nums, k):
    pass

print(kth_largest([3, 2, 1, 5, 6, 4], 2))   # 5
`,
      tests: `
assert kth_largest([3, 2, 1, 5, 6, 4], 2) == 5, f"The 2nd largest of [3, 2, 1, 5, 6, 4] is 5, got {kth_largest([3, 2, 1, 5, 6, 4], 2)!r}."
assert kth_largest([3, 3, 2], 2) == 3, "Duplicates count: the 2nd largest of [3, 3, 2] is 3."
assert kth_largest([9], 1) == 9, "One number: it's the largest."
assert kth_largest([-1, -5, -3], 3) == -5, "The 3rd largest of three numbers is the smallest: -5."
`,
      hints: ["`heap = []`; for each x: `heapq.heappush(heap, x)`, then `if len(heap) > k: heapq.heappop(heap)`.", "At the end, `return heap[0]`."],
      solution: `import heapq

def kth_largest(nums, k):
    heap = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]

print(kth_largest([3, 2, 1, 5, 6, 4], 2))   # 5
`,
    },
    {
      id: "dsapy-heap-3",
      title: "Merge sorted lists",
      difficulty: "tricky",
      prompt: [
        "`merge_sorted(lists)` merges several **sorted** lists into one sorted list.",
        "Put the first item of each list in a heap as `(value, list_index, item_index)`. Pop the smallest, add it to the result, and push the next item from the same list. Some lists may be empty.",
      ],
      starter: `import heapq

def merge_sorted(lists):
    pass

print(merge_sorted([[1, 4, 7], [2, 5], [0, 9]]))   # [0, 1, 2, 4, 5, 7, 9]
`,
      tests: `
assert merge_sorted([[1, 4, 7], [2, 5], [0, 9]]) == [0, 1, 2, 4, 5, 7, 9], f"Expected [0, 1, 2, 4, 5, 7, 9], got {merge_sorted([[1, 4, 7], [2, 5], [0, 9]])}."
assert merge_sorted([]) == [], "No lists: an empty result."
assert merge_sorted([[], [3], []]) == [3], "Empty lists are skipped: [3]."
assert merge_sorted([[1, 1], [1]]) == [1, 1, 1], "Equal values are all kept: [1, 1, 1]."
`,
      hints: [
        "Start: `for i, lst in enumerate(lists): if lst: heapq.heappush(heap, (lst[0], i, 0))`.",
        "Loop while the heap isn't empty: pop `(value, i, j)`, append value, and if `j + 1 < len(lists[i])` push `(lists[i][j + 1], i, j + 1)`.",
      ],
      solution: `import heapq

def merge_sorted(lists):
    heap = []
    for i, lst in enumerate(lists):
        if lst:
            heapq.heappush(heap, (lst[0], i, 0))
    result = []
    while heap:
        value, i, j = heapq.heappop(heap)
        result.append(value)
        if j + 1 < len(lists[i]):
            heapq.heappush(heap, (lists[i][j + 1], i, j + 1))
    return result

print(merge_sorted([[1, 4, 7], [2, 5], [0, 9]]))   # [0, 1, 2, 4, 5, 7, 9]
`,
    },
  ],

  quiz: [
    {
      question: "How long does `heapq.heappop(h)` take on a heap of n items?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
      answer: 1,
      explanation: "Removing the top and restoring the heap walks down one path of the tree: about log₂ n steps.",
    },
    {
      question: "How do you get a max-heap with heapq?",
      options: ["heapq.maxheap()", "Push negative values and negate when popping", "Sort the list in reverse", "It isn't possible"],
      answer: 1,
      explanation: "The smallest negative is the largest original value.",
    },
    {
      question: "After `heapify(h)`, which item is guaranteed?",
      options: ["h[-1] is the largest", "h is sorted", "h[0] is the smallest", "h[1] is the second smallest"],
      answer: 2,
      explanation: "Only the top of a heap is fixed. The rest is arranged loosely, parent smaller than children.",
    },
  ],
};

export default lesson;
