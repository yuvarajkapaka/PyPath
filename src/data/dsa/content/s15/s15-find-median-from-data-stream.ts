import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s15-find-median-from-data-stream",
  story: "A live speedometer for a delivery fleet shows the median speed, updated every time a new reading arrives.",
  task: [
    "Implement `MedianFinder()`. `add_num(num)` adds a number from the stream, and `find_median()` returns the median of everything added so far (the middle value, or the average of the two middle values when the count is even). There's at least one number before `find_median` is called.",
  ],
  examples: [
    { input: "add 1, 2, then 3", output: "[None, None, None, 1.5, None, 2.0]", why: "After 1, 2 the median is 1.5; after 3 it's 2." },
    { input: "one number", output: "[None, None, -5.0]", why: "-5." },
    { input: "6, 10, 2, 6", output: "[None, None, None, None, None, 6.0]", why: "Sorted 2, 6, 6, 10: (6 + 6) / 2 = 6." },
  ],
  constraints: ["up to 5 · 10⁴ calls", "−10⁵ ≤ num ≤ 10⁵"],
  starter: `class MedianFinder:
    # Keep the median of a growing stream of numbers.
    def __init__(self):
        pass

    def add_num(self, num: int) -> None:
        pass

    def find_median(self) -> float:
        pass
`,
  judge: {
    mode: "ops",
    cls: "MedianFinder",
    complexity: "O(log n) per add",
    reference: `class MedianFinder:
    def __init__(self):
        self.low = []   # max-heap (negated): the smaller half
        self.high = []  # min-heap: the larger half

    def add_num(self, num: int) -> None:
        heapq.heappush(self.low, -num)
        heapq.heappush(self.high, -heapq.heappop(self.low))  # move the biggest of the low half up
        if len(self.high) > len(self.low):  # keep low the same size or one bigger
            heapq.heappush(self.low, -heapq.heappop(self.high))

    def find_median(self) -> float:
        if len(self.low) > len(self.high):
            return float(-self.low[0])
        return (-self.low[0] + self.high[0]) / 2
`,
    tests: [
      { args: "[\"MedianFinder\", \"add_num\", \"add_num\", \"find_median\", \"add_num\", \"find_median\"], [[], [1], [2], [], [3], []]", visible: true, note: "example 1" },
      { args: "[\"MedianFinder\", \"add_num\", \"find_median\"], [[], [-5], []]", visible: true, note: "example 2" },
      { args: "[\"MedianFinder\", \"add_num\", \"add_num\", \"add_num\", \"add_num\", \"find_median\"], [[], [6], [10], [2], [6], []]", visible: true, note: "example 3" },
      { args: "[\"MedianFinder\", \"add_num\", \"find_median\", \"add_num\", \"find_median\", \"add_num\", \"find_median\"], [[], [5], [], [5], [], [5], []]", note: "equal numbers" },
      { args: "[\"MedianFinder\"] + [\"add_num\", \"find_median\"] * 5, [[]] + [x for v in [5, 4, 3, 2, 1] for x in ([v], [])]", note: "decreasing stream" },
      { args: "[\"MedianFinder\"] + [\"add_num\", \"find_median\"] * 5, [[]] + [x for v in [1, 2, 3, 4, 5] for x in ([v], [])]", note: "increasing stream" },
      { args: "[\"MedianFinder\", \"add_num\", \"add_num\", \"find_median\"], [[], [-100000], [100000], []]", note: "extremes cancel out" },
      { args: "[\"MedianFinder\", \"add_num\", \"add_num\", \"add_num\", \"find_median\"], [[], [3], [-1], [2], []]", note: "mixed signs" },
      { gen: "ops = ['MedianFinder']\nparams = [[]]\nfor _ in range(25000):\n    ops += ['add_num', 'find_median']\n    params += [[random.randint(-10**5, 10**5)], []]\nargs = (ops, params)", large: true, note: "25,000 adds, each followed by a median" },
      { gen: "ops = ['MedianFinder']\nparams = [[]]\nfor v in range(25000):\n    ops += ['add_num', 'find_median']\n    params += [[v], []]\nargs = (ops, params)", large: true, note: "25,000 increasing numbers" },
    ],
  },
  hints: [
    "You only need the middle. What if the smaller half and the larger half were kept separately?",
    "Keep the smaller half in a **max-heap** and the larger half in a **min-heap**, balanced so their sizes differ by at most one. The median is the top of the bigger heap, or the average of both tops.",
    "add: push into low; move low's max into high; if high is bigger, move high's min back\nmedian: low's max if low is bigger, else (low's max + high's min) / 2",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Keep every number in a list and sort it whenever the median is asked for."],
      code: `class MedianFinder:
    def __init__(self):
        self.nums = []

    def add_num(self, num: int) -> None:
        self.nums.append(num)

    def find_median(self) -> float:
        s = sorted(self.nums)
        n = len(s)
        return float(s[n // 2]) if n % 2 else (s[n // 2 - 1] + s[n // 2]) / 2
`,
      time: "O(n log n) per median",
      space: "O(n)",
      why: "Sorts the whole history on every query.",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["**Keep the list sorted** with `bisect.insort`; the median is then just an index."],
      code: `class MedianFinder:
    def __init__(self):
        self.nums = []

    def add_num(self, num: int) -> None:
        bisect.insort(self.nums, num)

    def find_median(self) -> float:
        s = self.nums
        n = len(s)
        return float(s[n // 2]) if n % 2 else (s[n // 2 - 1] + s[n // 2]) / 2
`,
      time: "O(n) per add",
      space: "O(n)",
      why: "Each insert shifts up to n items, though Python does that shift very quickly.",
    },
    {
      name: "Optimal",
      idea: ["**Two heaps.** A max-heap for the low half and a min-heap for the high half; their tops are the middle values."],
      code: `class MedianFinder:
    def __init__(self):
        self.low = []   # max-heap (negated): the smaller half
        self.high = []  # min-heap: the larger half

    def add_num(self, num: int) -> None:
        heapq.heappush(self.low, -num)
        heapq.heappush(self.high, -heapq.heappop(self.low))  # move the biggest of the low half up
        if len(self.high) > len(self.low):  # keep low the same size or one bigger
            heapq.heappush(self.low, -heapq.heappop(self.high))

    def find_median(self) -> float:
        if len(self.low) > len(self.high):
            return float(-self.low[0])
        return (-self.low[0] + self.high[0]) / 2
`,
      time: "O(log n) per add, O(1) per median",
      space: "O(n)",
      why: "A classic: balanced heaps give the median of a stream.",
    },
  ],
  vizInput: "[\"MedianFinder\", \"add_num\", \"add_num\", \"find_median\", \"add_num\", \"find_median\"], [[], [1], [2], [], [3], []]",
};

export default content;
