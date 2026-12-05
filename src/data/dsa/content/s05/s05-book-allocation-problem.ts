import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-book-allocation-problem",
  story: "A librarian hands out a shelf of books to m students. Each student gets a run of neighbouring books; nobody should get stuck with too many pages.",
  task: [
    "`pages[i]` is the page count of book i. Give every book to one of `m` students: each student gets at least one book, and each gets a **contiguous** run.",
    "Minimise the maximum pages any student gets and return it. If there are fewer books than students, return `-1`.",
  ],
  examples: [
    { input: "pages = [12, 34, 67, 90], m = 2", output: "113", why: "[12, 34, 67] and [90]: the max is 113." },
    { input: "pages = [25, 46, 28, 49, 24], m = 4", output: "71", why: "The best maximum is 71." },
    { input: "pages = [15, 17], m = 3", output: "-1", why: "Only 2 books for 3 students." },
  ],
  constraints: ["1 ≤ len(pages), m ≤ 10⁵", "1 ≤ pages[i] ≤ 10⁴"],
  starter: `def allocate_books(pages: list[int], m: int) -> int:
    # Return the minimum possible maximum pages per student, or -1.
    pass
`,
  judge: {
    mode: "exact",
    fn: "allocate_books",
    complexity: "O(n log sum)",
    reference: `def allocate_books(pages: list[int], m: int) -> int:
    if m > len(pages):
        return -1

    def students_needed(limit: int) -> int:
        count, load = 1, 0
        for p in pages:
            if load + p > limit:
                count += 1
                load = 0
            load += p
        return count

    lo, hi = max(pages), sum(pages)
    while lo < hi:
        mid = (lo + hi) // 2
        if students_needed(mid) <= m:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
    tests: [
      { args: "[12, 34, 67, 90], 2", visible: true, note: "example 1" },
      { args: "[25, 46, 28, 49, 24], 4", visible: true, note: "example 2" },
      { args: "[15, 17], 3", visible: true, note: "example 3 – impossible" },
      { args: "[10], 1", note: "one book" },
      { args: "[10, 20, 30], 3", note: "one each" },
      { args: "[10, 20, 30], 1", note: "one student" },
      { args: "[5, 5, 5, 5, 100], 2", note: "a heavy last book" },
      { gen: "args = ([random.randint(1, 10**4) for _ in range(10**5)], 100)", large: true, note: "100,000 books, 100 students" },
      { gen: "args = ([random.randint(1, 10**4) for _ in range(10**5)], 10**5)", large: true, note: "100,000 books, one each" },
    ],
  },
  hints: [
    "Guess a page limit. How many students do you need if nobody may exceed it?",
    "Greedy count: fill each student up to the limit, then move to the next. Fewer students needed ≤ m means the limit works (a spare student can always take one book off someone). Binary search the limit in `[max, sum]`.",
    "if m > n: return -1\nlo, hi = max(pages), sum(pages)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if students_needed(mid) <= m: hi = mid\n    else: lo = mid + 1\nreturn lo",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every limit from the biggest book upward."],
      code: `def allocate_books(pages: list[int], m: int) -> int:
    if m > len(pages):
        return -1
    limit = max(pages)
    while True:
        count, load = 1, 0
        for p in pages:
            if load + p > limit:
                count += 1
                load = 0
            load += p
        if count <= m:
            return limit
        limit += 1
`,
      time: "O(n · sum)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["Binary search on the limit with the greedy count. It's Painter's Partition with the extra '-1 if impossible' rule."],
      code: `def allocate_books(pages: list[int], m: int) -> int:
    if m > len(pages):
        return -1

    def students_needed(limit: int) -> int:
        count, load = 1, 0
        for p in pages:
            if load + p > limit:
                count += 1
                load = 0
            load += p
        return count

    lo, hi = max(pages), sum(pages)
    while lo < hi:
        mid = (lo + hi) // 2
        if students_needed(mid) <= m:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
      time: "O(n log sum)",
      space: "O(1)",
      why: "About 30 greedy passes.",
    },
  ],
  vizInput: "[12, 34, 67, 90], 2",
};

export default content;
