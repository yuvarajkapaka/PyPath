import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s04-count-subarrays-with-given-xor-k",
  story: "A checksum system: count the runs of consecutive data blocks whose XOR equals the expected code.",
  task: [
    "Given a list of non-negative integers `nums` and an integer `k`, return how many contiguous subarrays have a bitwise **XOR** equal to `k`.",
  ],
  examples: [
    { input: "nums = [4, 2, 2, 6, 4], k = 6", output: "4", why: "[4, 2], [4, 2, 2, 6, 4], [2, 2, 6] and [6]." },
    { input: "nums = [5, 6, 7, 8, 9], k = 5", output: "2", why: "[5] and [5, 6, 7, 8, 9]." },
    { input: "nums = [1, 2], k = 7", output: "0", why: "None." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁵", "0 ≤ nums[i], k ≤ 10⁹"],
  starter: `def count_subarrays_xor(nums: list[int], k: int) -> int:
    # Count the slices whose XOR is k.
    pass
`,
  judge: {
    mode: "exact",
    fn: "count_subarrays_xor",
    complexity: "O(n)",
    reference: `def count_subarrays_xor(nums: list[int], k: int) -> int:
    seen = {0: 1}
    prefix = count = 0
    for x in nums:
        prefix ^= x
        count += seen.get(prefix ^ k, 0)
        seen[prefix] = seen.get(prefix, 0) + 1
    return count
`,
    tests: [
      { args: "[4, 2, 2, 6, 4], 6", visible: true, note: "example 1" },
      { args: "[5, 6, 7, 8, 9], 5", visible: true, note: "example 2" },
      { args: "[1, 2], 7", visible: true, note: "example 3 – none" },
      { args: "[3], 3", note: "one number" },
      { args: "[0, 0, 0], 0", note: "zeros" },
      { args: "[1, 1, 1, 1], 0", note: "pairs cancel" },
      { args: "[8, 2, 10, 12], 0", note: "the whole list XORs to 0" },
      { gen: "args = ([random.randint(0, 15) for _ in range(10**5)], 5)", large: true, note: "100,000 small numbers" },
      { gen: "args = ([random.randint(0, 10**9) for _ in range(10**5)], 12345)", large: true, note: "100,000 big numbers" },
    ],
  },
  hints: [
    "XOR has a prefix trick too: the XOR of `nums[i+1..j]` is `prefix[j] ^ prefix[i]`.",
    "You need `prefix[i] = prefix[j] ^ k`. Count earlier prefixes in a dict, exactly like counting subarrays with sum k.",
    "seen = {0: 1}; prefix = count = 0\nfor x in nums:\n    prefix ^= x\n    count += seen.get(prefix ^ k, 0)\n    seen[prefix] += 1\nreturn count",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Every start, extend the end with a running XOR."],
      code: `def count_subarrays_xor(nums: list[int], k: int) -> int:
    count = 0
    for i in range(len(nums)):
        x = 0
        for j in range(i, len(nums)):
            x ^= nums[j]
            if x == k:
                count += 1
    return count
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Prefix XOR + counts.** XOR undoes itself (`a ^ a = 0`), so `prefix[j] ^ prefix[i]` is the XOR between them. The needed earlier prefix is `prefix ^ k`."],
      code: `def count_subarrays_xor(nums: list[int], k: int) -> int:
    seen = {0: 1}
    prefix = count = 0
    for x in nums:
        prefix ^= x
        count += seen.get(prefix ^ k, 0)
        seen[prefix] = seen.get(prefix, 0) + 1
    return count
`,
      time: "O(n)",
      space: "O(n)",
      why: "The same prefix-and-dict pattern as sums, with XOR in place of + and −.",
    },
  ],
  vizInput: "[4, 2, 2, 6, 4], 6",
};

export default content;
