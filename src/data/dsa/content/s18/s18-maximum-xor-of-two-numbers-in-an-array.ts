import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s18-maximum-xor-of-two-numbers-in-an-array",
  story: "Two signal codes are most distinguishable when their XOR is largest. Find the most distinguishable pair.",
  task: [
    "Return the maximum value of `nums[i] XOR nums[j]` over all pairs (i may equal j).",
  ],
  examples: [
    { input: "nums = [3, 10, 5, 25, 2, 8]", output: "28", why: "5 XOR 25 = 28." },
    { input: "nums = [14, 70, 53, 83, 49, 91, 36, 80, 92, 51, 66, 70]", output: "127", why: "12 numbers: 127." },
    { input: "nums = [7]", output: "0", why: "7 XOR 7 = 0." },
  ],
  constraints: ["1 ≤ n ≤ 2 × 10⁴", "0 ≤ nums[i] < 2³¹"],
  starter: `def find_maximum_xor(nums: list[int]) -> int:
    # Return the largest XOR of two elements.
    pass
`,
  judge: {
    mode: "exact",
    fn: "find_maximum_xor",
    complexity: "O(31 · n)",
    reference: `def find_maximum_xor(nums: list[int]) -> int:
    BITS = 31
    trie = [[0, 0]]  # node -> [child for bit 0, child for bit 1]; 0 means none (the root is node 0)

    def add(x: int) -> None:
        node = 0
        for b in range(BITS - 1, -1, -1):
            bit = (x >> b) & 1
            if not trie[node][bit]:
                trie[node][bit] = len(trie)
                trie.append([0, 0])
            node = trie[node][bit]

    def best_with(x: int) -> int:
        node, res = 0, 0
        for b in range(BITS - 1, -1, -1):
            want = 1 - ((x >> b) & 1)  # prefer the opposite bit: it makes this bit of the XOR 1
            if trie[node][want]:
                res |= 1 << b
                node = trie[node][want]
            else:
                node = trie[node][1 - want]
        return res

    for x in nums:
        add(x)
    return max(best_with(x) for x in nums)
`,
    tests: [
      { args: "[3, 10, 5, 25, 2, 8]", visible: true, note: "example 1" },
      { args: "[14, 70, 53, 83, 49, 91, 36, 80, 92, 51, 66, 70]", visible: true, note: "example 2" },
      { args: "[7]", visible: true, note: "example 3" },
      { args: "[0, 0]", note: "zeros" },
      { args: "[1, 2]", note: "1 and 2" },
      { args: "[2147483647, 0]", note: "the largest value" },
      { args: "[8, 8, 8]", note: "all equal" },
      { gen: "args = ([random.randrange(2**31) for _ in range(2 * 10**4)],)", large: true, note: "20,000 random numbers" },
      { gen: "args = ([random.randrange(1024) for _ in range(2 * 10**4)],)", large: true, note: "20,000 small numbers" },
    ],
  },
  hints: [
    "To make the XOR large, the highest bit matters most. For a fixed x, which partner is best?",
    "Put every number's 31 bits into a binary trie (highest bit first). For each x, walk down preferring the **opposite** bit at each level; each success sets that bit of the result.",
    "insert all numbers bit by bit\nfor x: walk preferring opposite bits; build the XOR\nreturn the best",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try every pair."],
      code: `def find_maximum_xor(nums: list[int]) -> int:
    return max(a ^ b for a in nums for b in nums)
`,
      time: "O(n²)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Binary trie, greedy from the top bit.** A higher bit outweighs all lower bits together, so greedily choosing it is safe."],
      code: `def find_maximum_xor(nums: list[int]) -> int:
    BITS = 31
    trie = [[0, 0]]  # node -> [child for bit 0, child for bit 1]; 0 means none (the root is node 0)

    def add(x: int) -> None:
        node = 0
        for b in range(BITS - 1, -1, -1):
            bit = (x >> b) & 1
            if not trie[node][bit]:
                trie[node][bit] = len(trie)
                trie.append([0, 0])
            node = trie[node][bit]

    def best_with(x: int) -> int:
        node, res = 0, 0
        for b in range(BITS - 1, -1, -1):
            want = 1 - ((x >> b) & 1)  # prefer the opposite bit: it makes this bit of the XOR 1
            if trie[node][want]:
                res |= 1 << b
                node = trie[node][want]
            else:
                node = trie[node][1 - want]
        return res

    for x in nums:
        add(x)
    return max(best_with(x) for x in nums)
`,
      time: "O(31 · n)",
      space: "O(31 · n)",
      why: "Tries work on bits as well as letters.",
    },
  ],
  vizInput: "[3, 10, 5, 25, 2, 8]",
};

export default content;
