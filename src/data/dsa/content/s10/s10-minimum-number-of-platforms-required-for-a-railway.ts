import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s10-minimum-number-of-platforms-required-for-a-railway",
  story: "A station manager needs enough platforms so no train ever waits for one.",
  task: [
    "Train i arrives at `arr[i]` and departs at `dep[i]` (times like 900 for 9:00). A platform is busy from arrival to departure **inclusive**, so a train arriving at the same minute another leaves needs a different platform.",
    "Return the minimum number of platforms needed.",
  ],
  examples: [
    { input: "arr = [900, 940, 950, 1100, 1500, 1800], dep = [910, 1200, 1120, 1130, 1900, 2000]", output: "3", why: "Between 11:00 and 11:20 three trains are in: 3." },
    { input: "arr = [900, 1100, 1235], dep = [1000, 1200, 1240]", output: "1", why: "Never two at once: 1." },
    { input: "arr = [1000, 1000], dep = [1030, 1015]", output: "2", why: "Two trains arrive together: 2." },
  ],
  constraints: ["1 ≤ n ≤ 10⁵", "0 ≤ arr[i] ≤ dep[i] ≤ 2359"],
  starter: `def min_platforms(arr: list[int], dep: list[int]) -> int:
    # Return the minimum number of platforms.
    pass
`,
  judge: {
    mode: "exact",
    fn: "min_platforms",
    complexity: "O(n log n)",
    reference: `def min_platforms(arr: list[int], dep: list[int]) -> int:
    a, d = sorted(arr), sorted(dep)
    i = j = 0
    now = best = 0
    while i < len(a):
        if a[i] <= d[j]:
            now += 1
            best = max(best, now)
            i += 1
        else:
            now -= 1
            j += 1
    return best
`,
    tests: [
      { args: "[900, 940, 950, 1100, 1500, 1800], [910, 1200, 1120, 1130, 1900, 2000]", visible: true, note: "example 1" },
      { args: "[900, 1100, 1235], [1000, 1200, 1240]", visible: true, note: "example 2" },
      { args: "[1000, 1000], [1030, 1015]", visible: true, note: "example 3" },
      { args: "[900], [900]", note: "one train" },
      { args: "[900, 1000], [1000, 1100]", note: "arrives as the other leaves: 2" },
      { args: "[900, 905, 910], [2000, 2000, 2000]", note: "all stay" },
      { args: "[100, 200, 300], [150, 250, 350]", note: "one at a time" },
      { gen: "n = 10**5\na = [random.randint(0, 2300) for _ in range(n)]\nargs = (a, [x + random.randint(0, 59) for x in a])", large: true, note: "100,000 trains" },
    ],
  },
  hints: [
    "The answer is the largest number of trains present at the same moment.",
    "Sort arrivals and departures separately. Sweep through time with two pointers: an arrival (if it's ≤ the next departure) adds a train, otherwise a departure removes one. Track the maximum.",
    "sort arr, sort dep; i = j = 0\nwhile i < n:\n    if arr[i] <= dep[j]: now += 1; best = max(best, now); i += 1\n    else: now -= 1; j += 1\nreturn best",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For each train, count how many trains overlap it."],
      code: `def min_platforms(arr: list[int], dep: list[int]) -> int:
    best = 0
    for i in range(len(arr)):
        overlap = 1
        for j in range(len(arr)):
            if i != j and arr[j] <= arr[i] <= dep[j] and (arr[j], j) < (arr[i], i):
                overlap += 1
        best = max(best, overlap)
    return best
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Sweep line over sorted events.** You don't need to know which train leaves, only when the count goes down. Ties go to the arrival (`<=`) because a departing train still occupies its platform at that minute."],
      code: `def min_platforms(arr: list[int], dep: list[int]) -> int:
    a, d = sorted(arr), sorted(dep)
    i = j = 0
    now = best = 0
    while i < len(a):
        if a[i] <= d[j]:
            now += 1
            best = max(best, now)
            i += 1
        else:
            now -= 1
            j += 1
    return best
`,
      time: "O(n log n)",
      space: "O(n)",
      why: "Two sorts and a merge-like sweep.",
    },
  ],
  vizInput: "[900, 940, 950, 1100, 1500, 1800], [910, 1200, 1120, 1130, 1900, 2000]",
};

export default content;
