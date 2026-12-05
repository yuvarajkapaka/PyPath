import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-koko-eating-bananas",
  story: "A hungry panda has h hours before the keeper comes back. What's the slowest eating speed that still clears every pile?",
  task: [
    "There are piles of bananas, `piles[i]` in each. Each hour the panda picks one pile and eats up to `k` bananas from it (if the pile has fewer, it finishes that pile and waits out the hour).",
    "Return the minimum integer speed `k` that finishes all piles within `h` hours. It's guaranteed that `h >= len(piles)`.",
  ],
  examples: [
    { input: "piles = [3, 6, 7, 11], h = 8", output: "4", why: "At k = 4: 1 + 2 + 2 + 3 = 8 hours." },
    { input: "piles = [30, 11, 23, 4, 20], h = 5", output: "30", why: "One hour per pile, so k must be 30." },
    { input: "piles = [30, 11, 23, 4, 20], h = 6", output: "23", why: "k = 23 works in 6 hours." },
  ],
  constraints: ["1 ≤ len(piles) ≤ 10⁴", "1 ≤ piles[i] ≤ 10⁹", "len(piles) ≤ h ≤ 10⁹"],
  starter: `def min_eating_speed(piles: list[int], h: int) -> int:
    # Return the smallest k that finishes every pile within h hours.
    pass
`,
  judge: {
    mode: "exact",
    fn: "min_eating_speed",
    complexity: "O(n log max)",
    reference: `def min_eating_speed(piles: list[int], h: int) -> int:
    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        if sum((p + mid - 1) // mid for p in piles) <= h:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
    tests: [
      { args: "[3, 6, 7, 11], 8", visible: true, note: "example 1" },
      { args: "[30, 11, 23, 4, 20], 5", visible: true, note: "example 2 – one hour each" },
      { args: "[30, 11, 23, 4, 20], 6", visible: true, note: "example 3" },
      { args: "[1], 1", note: "one banana" },
      { args: "[10**9], 2", large: true, note: "one huge pile" },
      { args: "[5, 5, 5], 15", note: "lots of time: k = 1" },
      { args: "[312884470], 312884469", note: "just short of one per hour" },
      { gen: "args = ([random.randint(1, 10**9) for _ in range(10**4)], 10**6)", large: true, note: "10,000 piles" },
      { gen: "args = ([10**9] * 10**4, 10**4)", large: true, note: "10,000 huge piles, one hour each" },
    ],
  },
  hints: [
    "It's the smallest-divisor problem in disguise.",
    "Hours needed at speed k is the sum of `ceil(p / k)`. Binary search k from 1 to `max(piles)`.",
    "lo, hi = 1, max(piles)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if hours(mid) <= h: hi = mid\n    else: lo = mid + 1\nreturn lo",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try k = 1, 2, 3, … until the hours fit."],
      code: `def min_eating_speed(piles: list[int], h: int) -> int:
    k = 1
    while sum((p + k - 1) // k for p in piles) > h:
        k += 1
    return k
`,
      time: "O(n · max)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["Binary search on k. Faster eating never takes longer, so the 'fits in h hours' test flips once."],
      code: `def min_eating_speed(piles: list[int], h: int) -> int:
    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        if sum((p + mid - 1) // mid for p in piles) <= h:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
      time: "O(n log max)",
      space: "O(1)",
      why: "About 30 checks for piles up to 10⁹.",
    },
  ],
  vizInput: "[3, 6, 7, 11], 8",
};

export default content;
