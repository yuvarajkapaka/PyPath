import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-minimum-days-to-make-m-bouquets",
  story: "A florist's garden blooms flower by flower. When can they first make m bouquets of k neighbouring blooms?",
  task: [
    "`bloom[i]` is the day flower i blooms. A bouquet needs `k` **adjacent** bloomed flowers, and each flower can be used once.",
    "Return the minimum day on which you can make `m` bouquets, or `-1` if it's impossible.",
  ],
  examples: [
    { input: "bloom = [1, 10, 3, 10, 2], m = 3, k = 1", output: "3", why: "By day 3, flowers 0, 2 and 4 have bloomed." },
    { input: "bloom = [1, 10, 3, 10, 2], m = 3, k = 2", output: "-1", why: "Needs 6 flowers, but there are only 5." },
    { input: "bloom = [7, 7, 7, 7, 12, 7, 7], m = 2, k = 3", output: "12", why: "On day 12 all bloom; on day 7 only one run of 3 is complete enough." },
  ],
  constraints: ["1 ≤ len(bloom) ≤ 10⁵", "1 ≤ bloom[i] ≤ 10⁹", "1 ≤ m, k ≤ 10⁶"],
  starter: `def min_days(bloom: list[int], m: int, k: int) -> int:
    # Return the first day m bouquets of k adjacent flowers are possible, or -1.
    pass
`,
  judge: {
    mode: "exact",
    fn: "min_days",
    complexity: "O(n log max)",
    reference: `def min_days(bloom: list[int], m: int, k: int) -> int:
    if m * k > len(bloom):
        return -1

    def bouquets(day: int) -> int:
        made = run = 0
        for b in bloom:
            if b <= day:
                run += 1
                if run == k:
                    made += 1
                    run = 0
            else:
                run = 0
        return made

    lo, hi = min(bloom), max(bloom)
    while lo < hi:
        mid = (lo + hi) // 2
        if bouquets(mid) >= m:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
    tests: [
      { args: "[1, 10, 3, 10, 2], 3, 1", visible: true, note: "example 1" },
      { args: "[1, 10, 3, 10, 2], 3, 2", visible: true, note: "example 2 – impossible" },
      { args: "[7, 7, 7, 7, 12, 7, 7], 2, 3", visible: true, note: "example 3" },
      { args: "[5], 1, 1", note: "one flower" },
      { args: "[1, 2, 3], 1, 3", note: "all three together" },
      { args: "[3, 1, 3], 1, 2", note: "a run of two" },
      { args: "[1000000000, 1000000000], 1, 1", note: "late bloomers" },
      { gen: "args = ([random.randint(1, 10**9) for _ in range(10**5)], 100, 50)", large: true, note: "100,000 flowers" },
      { gen: "args = ([random.randint(1, 10**9) for _ in range(10**5)], 10**5, 1)", large: true, note: "100,000 flowers, use every one" },
    ],
  },
  hints: [
    "If you can make m bouquets on day d, you can on day d + 1 too.",
    "Binary search the day between `min(bloom)` and `max(bloom)`. To test a day, walk the garden counting runs of bloomed flowers; every k in a row is one bouquet. Check `m * k > n` first.",
    "if m * k > n: return -1\nlo, hi = min(bloom), max(bloom)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if bouquets(mid) >= m: hi = mid\n    else: lo = mid + 1\nreturn lo",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every distinct bloom day in increasing order."],
      code: `def min_days(bloom: list[int], m: int, k: int) -> int:
    if m * k > len(bloom):
        return -1
    for day in sorted(set(bloom)):
        made = run = 0
        for b in bloom:
            run = run + 1 if b <= day else 0
            if run == k:
                made += 1
                run = 0
        if made >= m:
            return day
    return -1
`,
      time: "O(n²) in the worst case",
      space: "O(n)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["Binary search on the day. Waiting longer never hurts, so the 'enough bouquets' test flips once. Counting bouquets for a day is one linear walk."],
      code: `def min_days(bloom: list[int], m: int, k: int) -> int:
    if m * k > len(bloom):
        return -1

    def bouquets(day: int) -> int:
        made = run = 0
        for b in bloom:
            if b <= day:
                run += 1
                if run == k:
                    made += 1
                    run = 0
            else:
                run = 0
        return made

    lo, hi = min(bloom), max(bloom)
    while lo < hi:
        mid = (lo + hi) // 2
        if bouquets(mid) >= m:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
      time: "O(n log max)",
      space: "O(1)",
      why: "About 30 walks of the garden.",
    },
  ],
  vizInput: "[1, 10, 3, 10, 2], 3, 1",
};

export default content;
