import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s11-subarrays-with-k-different-integers",
  story: "A playlist of song ids. How many continuous stretches play exactly k different songs?",
  task: [
    "Return the number of subarrays that contain **exactly `k` different** integers.",
  ],
  examples: [
    { input: "nums = [1, 2, 1, 2, 3], k = 2", output: "7", why: "7 subarrays." },
    { input: "k = 3", output: "3", why: "[1, 2, 1, 3], [2, 1, 3], [1, 3, 4]: 3." },
    { input: "k = 1", output: "6", why: "All 6." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁵", "1 ≤ nums[i], k ≤ len(nums)"],
  starter: `def subarrays_with_k_distinct(nums: list[int], k: int) -> int:
    # Count subarrays with exactly k distinct values.
    pass
`,
  judge: {
    mode: "exact",
    fn: "subarrays_with_k_distinct",
    complexity: "O(n)",
    reference: `def subarrays_with_k_distinct(nums: list[int], k: int) -> int:
    def at_most(g: int) -> int:
        count = {}
        left = total = 0
        for right, v in enumerate(nums):
            count[v] = count.get(v, 0) + 1
            while len(count) > g:
                u = nums[left]
                count[u] -= 1
                if count[u] == 0:
                    del count[u]
                left += 1
            total += right - left + 1
        return total

    return at_most(k) - at_most(k - 1)
`,
    tests: [
      { args: "[1, 2, 1, 2, 3], 2", visible: true, note: "example 1" },
      { args: "[1, 2, 1, 3, 4], 3", visible: true, note: "example 2" },
      { args: "[5, 5, 5], 1", visible: true, note: "example 3" },
      { args: "[1], 1", note: "one item" },
      { args: "[1, 2, 3], 4", note: "k too big" },
      { args: "[1, 2, 3], 3", note: "the whole list" },
      { args: "[2, 1, 2, 1, 2], 2", note: "alternating" },
      { gen: "args = ([random.randint(1, 3) for _ in range(10**5)], 3)", large: true, note: "100,000 numbers, k = 3" },
      { gen: "args = ([random.randint(1, 1000) for _ in range(10**5)], 500)", large: true, note: "100,000 numbers, k = 500" },
    ],
  },
  hints: [
    "A window rule like 'exactly k distinct' isn't monotonic. 'At most k distinct' is.",
    "exactly(k) = at_most(k) − at_most(k − 1), where at_most uses a count dict and adds `right − left + 1` per step.",
    "def at_most(g):\n    count = {}\n    for right: add nums[right]; while len(count) > g: remove nums[left]; left += 1\n    total += right - left + 1\nreturn at_most(k) - at_most(k - 1)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["From each start, extend while there are at most k distinct values, counting windows with exactly k."],
      code: `def subarrays_with_k_distinct(nums: list[int], k: int) -> int:
    count = 0
    for i in range(len(nums)):
        seen = set()
        for j in range(i, len(nums)):
            seen.add(nums[j])
            if len(seen) > k:
                break
            if len(seen) == k:
                count += 1
    return count
`,
      time: "O(n²)",
      space: "O(k)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**At most k − at most (k − 1)**, each a count-map window. The difference is exactly the windows with k distinct values."],
      code: `def subarrays_with_k_distinct(nums: list[int], k: int) -> int:
    def at_most(g: int) -> int:
        count = {}
        left = total = 0
        for right, v in enumerate(nums):
            count[v] = count.get(v, 0) + 1
            while len(count) > g:
                u = nums[left]
                count[u] -= 1
                if count[u] == 0:
                    del count[u]
                left += 1
            total += right - left + 1
        return total

    return at_most(k) - at_most(k - 1)
`,
      time: "O(n)",
      space: "O(k)",
      why: "Two linear passes.",
    },
  ],
  vizInput: "[1, 2, 1, 2, 3], 2",
};

export default content;
