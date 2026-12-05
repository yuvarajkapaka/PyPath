import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s05-capacity-to-ship-packages-within-d-days",
  story: "A ferry carries parcels in a fixed order, one trip a day. What's the smallest boat that delivers everything in d days?",
  task: [
    "Parcels with `weights` must ship **in order**. Each day you load parcels onto the ship until the next one wouldn't fit, then sail.",
    "Return the least ship capacity that ships everything within `days` days.",
  ],
  examples: [
    { input: "weights = [1, …, 10], days = 5", output: "15", why: "Capacity 15: [1-5], [6, 7], [8], [9], [10]." },
    { input: "weights = [3, 2, 2, 4, 1, 4], days = 3", output: "6", why: "[3, 2], [2, 4], [1, 4] with capacity 6." },
    { input: "weights = [1, 2, 3, 1, 1], days = 4", output: "3", why: "Capacity 3." },
  ],
  constraints: ["1 ≤ days ≤ len(weights) ≤ 5 × 10⁴", "1 ≤ weights[i] ≤ 500"],
  starter: `def ship_within_days(weights: list[int], days: int) -> int:
    # Return the smallest capacity that ships everything in order within days.
    pass
`,
  judge: {
    mode: "exact",
    fn: "ship_within_days",
    complexity: "O(n log sum)",
    reference: `def ship_within_days(weights: list[int], days: int) -> int:
    def days_needed(cap: int) -> int:
        need, load = 1, 0
        for w in weights:
            if load + w > cap:
                need += 1
                load = 0
            load += w
        return need

    lo, hi = max(weights), sum(weights)
    while lo < hi:
        mid = (lo + hi) // 2
        if days_needed(mid) <= days:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
    tests: [
      { args: "[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5", visible: true, note: "example 1" },
      { args: "[3, 2, 2, 4, 1, 4], 3", visible: true, note: "example 2" },
      { args: "[1, 2, 3, 1, 1], 4", visible: true, note: "example 3" },
      { args: "[7], 1", note: "one parcel" },
      { args: "[5, 5, 5], 1", note: "everything in one day" },
      { args: "[5, 5, 5], 3", note: "one per day" },
      { args: "[10, 50, 10], 2", note: "a heavy parcel in the middle" },
      { gen: "args = ([random.randint(1, 500) for _ in range(5 * 10**4)], 50)", large: true, note: "50,000 parcels, 50 days" },
      { gen: "args = ([random.randint(1, 500) for _ in range(5 * 10**4)], 2)", large: true, note: "50,000 parcels, 2 days" },
    ],
  },
  hints: [
    "The capacity is at least the heaviest parcel and at most the total weight.",
    "Binary search the capacity in `[max(weights), sum(weights)]`. To test one, simulate the days greedily: start a new day when the next parcel doesn't fit.",
    "lo, hi = max(w), sum(w)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if days_needed(mid) <= days: hi = mid\n    else: lo = mid + 1\nreturn lo",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every capacity from the heaviest parcel upward."],
      code: `def ship_within_days(weights: list[int], days: int) -> int:
    cap = max(weights)
    while True:
        need, load = 1, 0
        for w in weights:
            if load + w > cap:
                need += 1
                load = 0
            load += w
        if need <= days:
            return cap
        cap += 1
`,
      time: "O(n · sum)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["Binary search on capacity, with a greedy simulation as the test. A bigger ship never needs more days, and the greedy fill is the best possible for a fixed capacity."],
      code: `def ship_within_days(weights: list[int], days: int) -> int:
    def days_needed(cap: int) -> int:
        need, load = 1, 0
        for w in weights:
            if load + w > cap:
                need += 1
                load = 0
            load += w
        return need

    lo, hi = max(weights), sum(weights)
    while lo < hi:
        mid = (lo + hi) // 2
        if days_needed(mid) <= days:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
      time: "O(n log sum)",
      space: "O(1)",
      why: "About 25 simulations instead of millions.",
    },
  ],
  vizInput: "[3, 2, 2, 4, 1, 4], 3",
};

export default content;
