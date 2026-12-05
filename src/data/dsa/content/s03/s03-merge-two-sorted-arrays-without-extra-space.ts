import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-merge-two-sorted-arrays-without-extra-space",
  story: "Two sorted bookshelves side by side: rearrange the books so the left shelf has the smallest ones, in order, without a third shelf.",
  task: [
    "Given two sorted lists `a` (length m) and `b` (length n), rearrange their items **in place** so that `a` holds the m smallest items in sorted order and `b` holds the rest in sorted order.",
    "Return nothing. The judge looks at both lists afterwards.",
  ],
  examples: [
    { input: "a = [1, 4, 8, 10], b = [2, 3, 9]", output: "[[1, 2, 3, 4], [8, 9, 10]]", why: "a becomes [1, 2, 3, 4], b becomes [8, 9, 10]." },
    { input: "a = [1, 3], b = [2]", output: "[[1, 2], [3]]", why: "a becomes [1, 2], b becomes [3]." },
    { input: "a = [5], b = [1, 2]", output: "[[1], [2, 5]]", why: "a becomes [1], b becomes [2, 5]." },
  ],
  constraints: ["1 ≤ m, n ≤ 10⁴", "both sorted"],
  starter: `def merge_in_place(a: list[int], b: list[int]) -> None:
    # Make a hold the smallest len(a) items and b the rest, both sorted, in place.
    pass
`,
  judge: {
    mode: "inplace",
    fn: "merge_in_place",
    arg: [0, 1],
    complexity: "O((m + n) log(m + n))",
    timeLimitMs: 3000,
    reference: `def merge_in_place(a: list[int], b: list[int]) -> None:
    i, j = len(a) - 1, 0
    while i >= 0 and j < len(b) and a[i] > b[j]:
        a[i], b[j] = b[j], a[i]
        i -= 1
        j += 1
    a.sort()
    b.sort()
`,
    tests: [
      { args: "[1, 4, 8, 10], [2, 3, 9]", visible: true, note: "example 1" },
      { args: "[1, 3], [2]", visible: true, note: "example 2" },
      { args: "[5], [1, 2]", visible: true, note: "example 3" },
      { args: "[1, 2], [3, 4]", note: "already in place" },
      { args: "[3, 4], [1, 2]", note: "fully swapped" },
      { args: "[1, 1], [1]", note: "duplicates" },
      { args: "[-5, 0], [-10, 10]", note: "negatives" },
      { gen: "a = sorted(random.randint(0, 10**6) for _ in range(2 * 10**4))\nb = sorted(random.randint(0, 10**6) for _ in range(2 * 10**4))\nargs = (a, b)", large: true, note: "two lists of 20,000" },
    ],
  },
  hints: [
    "Every item in `a` must end up ≤ every item in `b`. Which items are in the wrong list?",
    "Compare `a`'s largest items with `b`'s smallest: walk `i` from the end of `a` and `j` from the start of `b`, swapping while `a[i] > b[j]`. Then sort each list. (The **gap method** does it without the sorts.)",
    "i, j = len(a) - 1, 0\nwhile i >= 0 and j < len(b) and a[i] > b[j]:\n    swap a[i], b[j]; i -= 1; j += 1\nsort a; sort b",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Merge both into a new list (two pointers), then copy the halves back. Simple, but it uses O(m + n) extra space."],
      code: `def merge_in_place(a: list[int], b: list[int]) -> None:
    merged = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            merged.append(a[i])
            i += 1
        else:
            merged.append(b[j])
            j += 1
    merged += a[i:] + b[j:]
    a[:] = merged[: len(a)]
    b[:] = merged[len(a):]
`,
      time: "O(m + n)",
      space: "O(m + n)",
    },
    {
      name: "Better",
      idea: ["Swap `a`'s biggest items with `b`'s smallest while they're out of order, then sort each list on its own.", "After the swaps, every item in `a` is ≤ every item in `b`; each list just needs its own order fixed."],
      code: `def merge_in_place(a: list[int], b: list[int]) -> None:
    i, j = len(a) - 1, 0
    while i >= 0 and j < len(b) and a[i] > b[j]:
        a[i], b[j] = b[j], a[i]
        i -= 1
        j += 1
    a.sort()
    b.sort()
`,
      time: "O(min(m, n) + m log m + n log n)",
      space: "O(1) extra (besides what the sort uses)",
      why: "No merged copy. In Python it's also the fastest in practice, because the sorts run in C.",
    },
    {
      name: "Optimal",
      idea: ["**Gap method** (from Shell sort). Treat `a` and `b` as one virtual list. Compare items `gap` apart and swap if out of order, then shrink the gap to `ceil(gap / 2)` until it reaches 1.", "Each pass fixes distant disorder first; the final gap-1 pass leaves everything sorted."],
      code: `def merge_in_place(a: list[int], b: list[int]) -> None:
    m, total = len(a), len(a) + len(b)
    gap = (total + 1) // 2
    while gap > 0:
        for i in range(total - gap):
            j = i + gap
            if j < m:
                if a[i] > a[j]:
                    a[i], a[j] = a[j], a[i]
            elif i < m:
                if a[i] > b[j - m]:
                    a[i], b[j - m] = b[j - m], a[i]
            elif b[i - m] > b[j - m]:
                b[i - m], b[j - m] = b[j - m], b[i - m]
        gap = 0 if gap == 1 else (gap + 1) // 2
`,
      time: "O((m + n) log(m + n))",
      space: "O(1)",
      why: "Truly O(1) extra space and no library sort. It's the version interviewers usually ask for.",
    },
  ],
  vizInput: "[1, 4, 8, 10], [2, 3, 9]",
};

export default content;
