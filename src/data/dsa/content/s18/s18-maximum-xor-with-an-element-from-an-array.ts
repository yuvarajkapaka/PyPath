import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s18-maximum-xor-with-an-element-from-an-array",
  story: "A key-matching machine: for each query key, find the stored key that gives the biggest XOR, but only among stored keys not above a size limit.",
  task: [
    "For each query `[x, m]`, return the maximum of `x XOR nums[j]` over all `nums[j] ≤ m`, or `-1` if no element is ≤ m. Return the answers in query order.",
  ],
  examples: [
    { input: "nums = [0, 1, 2, 3, 4], queries = [[3, 1], [1, 3], [5, 6]]", output: "[3, 3, 7]", why: "3 queries: [3, 3, 7]." },
    { input: "nums = [5, 2, 4, 6, 6, 3], queries = [[12, 4], [8, 1], [6, 3]]", output: "[15, -1, 5]", why: "3 queries: [15, -1, 5]." },
    { input: "nums = [7], queries = [[7, 7]]", output: "[0]", why: "One number: [0]." },
  ],
  constraints: ["1 ≤ n, queries ≤ 2 × 10⁴", "0 ≤ values < 2³¹"],
  starter: `def maximize_xor(nums: list[int], queries: list[list[int]]) -> list[int]:
    # Answer each [x, m] query.
    pass
`,
  judge: {
    mode: "exact",
    fn: "maximize_xor",
    complexity: "O(31 · (n + q) + sorting)",
    reference: `def maximize_xor(nums: list[int], queries: list[list[int]]) -> list[int]:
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

    nums = sorted(nums)
    order = sorted(range(len(queries)), key=lambda q: queries[q][1])  # answer queries by increasing m
    out = [-1] * len(queries)
    i = 0
    for q in order:
        x, m = queries[q]
        while i < len(nums) and nums[i] <= m:  # only numbers <= m are in the trie
            add(nums[i])
            i += 1
        if i:
            out[q] = best_with(x)
    return out
`,
    tests: [
      { args: "[0, 1, 2, 3, 4], [[3, 1], [1, 3], [5, 6]]", visible: true, note: "example 1" },
      { args: "[5, 2, 4, 6, 6, 3], [[12, 4], [8, 1], [6, 3]]", visible: true, note: "example 2" },
      { args: "[7], [[7, 7]]", visible: true, note: "example 3" },
      { args: "[5], [[1, 4]]", note: "nothing allowed" },
      { args: "[1, 2, 3], [[0, 100], [0, 0], [7, 2]]", note: "a mix" },
      { args: "[0], [[2147483647, 0]]", note: "big x" },
      { args: "[4, 4, 4], [[3, 4], [3, 3]]", note: "duplicates" },
      { gen: "args = ([random.randrange(2**31) for _ in range(2 * 10**4)], [[random.randrange(2**31), random.randrange(2**31)] for _ in range(2 * 10**4)])", large: true, note: "20,000 numbers and queries" },
      { gen: "args = ([random.randrange(2**20) for _ in range(2 * 10**4)], [[random.randrange(2**20), random.randrange(2**20)] for _ in range(2 * 10**4)])", large: true, note: "20,000 smaller numbers" },
    ],
  },
  hints: [
    "Without the limit m this is Maximum XOR of Two Numbers. How can you make the trie contain only numbers ≤ m?",
    "Answer the queries **offline** in increasing order of m: sort the numbers, and before each query insert all numbers ≤ m. Then query the trie greedily as before. Write each answer back at its original position.",
    "sort nums; sort query indices by m\nfor each query: insert nums <= m; answer = best_with(x) or -1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Scan every number for every query."],
      code: `def maximize_xor(nums: list[int], queries: list[list[int]]) -> list[int]:
    return [max((x ^ v for v in nums if v <= m), default=-1) for x, m in queries]
`,
      time: "O(n · q)",
      space: "O(1)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Offline queries sorted by m + a growing binary trie.** Sorting turns the 'only values ≤ m' filter into 'insert as you go'."],
      code: `def maximize_xor(nums: list[int], queries: list[list[int]]) -> list[int]:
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

    nums = sorted(nums)
    order = sorted(range(len(queries)), key=lambda q: queries[q][1])  # answer queries by increasing m
    out = [-1] * len(queries)
    i = 0
    for q in order:
        x, m = queries[q]
        while i < len(nums) and nums[i] <= m:  # only numbers <= m are in the trie
            add(nums[i])
            i += 1
        if i:
            out[q] = best_with(x)
    return out
`,
      time: "O((n + q) · 31 + sorting)",
      space: "O(31 · n)",
      why: "Reordering queries is a powerful trick when answers don't depend on each other.",
    },
  ],
  vizInput: "[0, 1, 2, 3, 4], [[3, 1], [1, 3], [5, 6]]",
};

export default content;
