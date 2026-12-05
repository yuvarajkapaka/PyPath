import type { JudgeSpec } from "./content-types.ts";

/**
 * Judge self-test samples: one per judge mode, each with a correct, a wrong and (sometimes) a too-slow
 * solution. Used by `npm run verify:dsa -- --samples` and the dev-only /dsa/lab page.
 */
export interface JudgeSample {
  id: string;
  title: string;
  starter: string;
  spec: JudgeSpec;
  good: string;
  bad: string;
  slow?: string;
}

const twoSumRef = `def two_sum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
    return [-1, -1]
`;

const threeSumRef = `def three_sum(nums: list[int]) -> list[list[int]]:
    nums = sorted(nums)
    out = []
    for i in range(len(nums)):
        if i and nums[i] == nums[i - 1]:
            continue
        lo, hi = i + 1, len(nums) - 1
        while lo < hi:
            s = nums[i] + nums[lo] + nums[hi]
            if s < 0:
                lo += 1
            elif s > 0:
                hi -= 1
            else:
                out.append([nums[i], nums[lo], nums[hi]])
                lo += 1
                while lo < hi and nums[lo] == nums[lo - 1]:
                    lo += 1
                hi -= 1
    return out
`;

const moveZerosRef = `def move_zeros(nums: list[int]) -> None:
    write = 0
    for x in nums:
        if x != 0:
            nums[write] = x
            write += 1
    for k in range(write, len(nums)):
        nums[k] = 0
`;

const reverseRef = `def reverse_list(head: Optional[ListNode]) -> Optional[ListNode]:
    prev = None
    curr = head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev
`;

const minStackRef = `class MinStack:
    def __init__(self):
        self.items = []  # pairs: (value, smallest so far)

    def push(self, x: int) -> None:
        low = min(x, self.items[-1][1]) if self.items else x
        self.items.append((x, low))

    def pop(self) -> None:
        self.items.pop()

    def top(self) -> int:
        return self.items[-1][0]

    def get_min(self) -> int:
        return self.items[-1][1]
`;

export const JUDGE_SAMPLES: JudgeSample[] = [
  {
    id: "exact",
    title: "Count digits (exact)",
    starter: `def count_digits(n: int) -> int:\n    # Return how many digits n has\n    pass\n`,
    spec: {
      mode: "exact",
      fn: "count_digits",
      complexity: "O(log n)",
      reference: `def count_digits(n: int) -> int:\n    return len(str(abs(n)))\n`,
      tests: [
        { args: "12345", expected: "5", visible: true, note: "example 1" },
        {
          args: "7",
          expected: "1",
          visible: true,
          note: "example 2 – one digit",
        },
        { args: "0", note: "edge case – zero" },
        { args: "-908", note: "edge case – negative number" },
        { args: "1000000", note: "trailing zeros" },
        { args: "10 ** 18", note: "big number" },
      ],
    },
    good: `def count_digits(n: int) -> int:\n    n = abs(n)\n    count = 1\n    while n >= 10:\n        n //= 10\n        count += 1\n    return count\n`,
    bad: `def count_digits(n: int) -> int:\n    return len(str(n))\n`,
  },
  {
    id: "custom",
    title: "Two Sum (custom checker)",
    starter: `def two_sum(nums: list[int], target: int) -> list[int]:\n    # Return the indexes of two numbers that add up to target, or [-1, -1]\n    pass\n`,
    spec: {
      mode: "custom",
      fn: "two_sum",
      complexity: "O(n)",
      reference: twoSumRef,
      checker: `def check(args, result, expected):
    nums, target = args
    if expected == [-1, -1]:
        return list(result or []) == [-1, -1] or "No two numbers add up to target here, so return [-1, -1]."
    if not isinstance(result, (list, tuple)) or len(result) != 2:
        return "Return a list of two indexes, like [0, 3]."
    i, j = result
    if not (isinstance(i, int) and isinstance(j, int) and 0 <= i < len(nums) and 0 <= j < len(nums)):
        return "Those indexes are outside the list."
    if i == j:
        return "Use two different positions."
    if nums[i] + nums[j] != target:
        return f"nums[{i}] + nums[{j}] is {nums[i] + nums[j]}, not {target}."
    return True
`,
      tests: [
        { args: "[2, 7, 11, 15], 9", visible: true, note: "example 1" },
        { args: "[3, 2, 4], 6", visible: true, note: "example 2" },
        { args: "[3, 3], 6", note: "duplicates" },
        { args: "[1, 2, 3], 100", note: "no pair exists" },
        { args: "[-4, 10, 7, -6], 1", note: "negatives" },
        { args: "[5], 10", note: "edge case – single element" },
        {
          gen: "n = 60_000\nnums = list(range(1, n + 1))\nargs = (nums, 2 * n - 1)",
          large: true,
          note: "big input – 60,000 numbers",
        },
      ],
    },
    good: twoSumRef,
    bad: `def two_sum(nums: list[int], target: int) -> list[int]:\n    for i in range(len(nums)):\n        for j in range(len(nums)):\n            if nums[i] + nums[j] == target:\n                return [i, j]\n    return [-1, -1]\n`,
    slow: `def two_sum(nums: list[int], target: int) -> list[int]:\n    for i in range(len(nums)):\n        for j in range(i + 1, len(nums)):\n            if nums[i] + nums[j] == target:\n                return [i, j]\n    return [-1, -1]\n`,
  },
  {
    id: "unordered-nested",
    title: "3 Sum (order doesn't matter)",
    starter: `def three_sum(nums: list[int]) -> list[list[int]]:\n    pass\n`,
    spec: {
      mode: "unordered-nested",
      fn: "three_sum",
      complexity: "O(n²)",
      reference: threeSumRef,
      tests: [
        { args: "[-1, 0, 1, 2, -1, -4]", visible: true, note: "example 1" },
        { args: "[0, 0, 0]", visible: true, note: "example 2 – all zeros" },
        { args: "[1, 2, -2, -1]", note: "no triplet" },
        { args: "[]", note: "edge case – empty array" },
        { args: "[0, 0, 0, 0]", note: "duplicates" },
        { args: "[-2, 0, 1, 1, 2]", note: "several answers" },
      ],
    },
    good: threeSumRef,
    bad: `def three_sum(nums: list[int]) -> list[list[int]]:\n    out = []\n    n = len(nums)\n    for i in range(n):\n        for j in range(i + 1, n):\n            for k in range(j + 1, n):\n                if nums[i] + nums[j] + nums[k] == 0:\n                    out.append([nums[i], nums[j], nums[k]])\n    return out\n`,
  },
  {
    id: "float",
    title: "Square root (float with tolerance)",
    starter: `def square_root(x: float) -> float:\n    pass\n`,
    spec: {
      mode: "float",
      fn: "square_root",
      tol: 1e-6,
      reference: `def square_root(x: float) -> float:\n    return x ** 0.5\n`,
      tests: [
        { args: "4", visible: true, note: "example 1" },
        { args: "2", visible: true, note: "example 2 – not a whole number" },
        { args: "0", note: "edge case – zero" },
        { args: "0.25", note: "less than 1" },
        { args: "1e10", note: "big number" },
      ],
    },
    good: `def square_root(x: float) -> float:\n    lo, hi = 0.0, max(1.0, x)\n    for _ in range(100):\n        mid = (lo + hi) / 2\n        if mid * mid < x:\n            lo = mid\n        else:\n            hi = mid\n    return (lo + hi) / 2\n`,
    bad: `def square_root(x: float) -> float:\n    return x / 2\n`,
  },
  {
    id: "inplace",
    title: "Move zeros (in place)",
    starter: `def move_zeros(nums: list[int]) -> None:\n    # Change nums itself. Don't return anything.\n    pass\n`,
    spec: {
      mode: "inplace",
      fn: "move_zeros",
      complexity: "O(n)",
      reference: moveZerosRef,
      tests: [
        { args: "[0, 1, 0, 3, 12]", visible: true, note: "example 1" },
        { args: "[0]", visible: true, note: "example 2 – just a zero" },
        { args: "[1, 2, 3]", note: "no zeros" },
        { args: "[0, 0, 0]", note: "all zeros" },
        { args: "[]", note: "edge case – empty array" },
        {
          gen: "nums = [random.choice([0, 0, 1, 2, 3]) for _ in range(200_000)]\nargs = (nums,)",
          large: true,
          note: "big input – 200,000 numbers",
        },
      ],
    },
    good: moveZerosRef,
    bad: `def move_zeros(nums: list[int]) -> None:\n    return [x for x in nums if x] + [0] * nums.count(0)\n`,
    slow: `def move_zeros(nums: list[int]) -> None:\n    for _ in range(nums.count(0)):\n        nums.remove(0)\n        nums.append(0)\n`,
  },
  {
    id: "linked-list",
    title: "Reverse a linked list (ListNode)",
    starter: `# ListNode is ready to use: node.val, node.next\ndef reverse_list(head: Optional[ListNode]) -> Optional[ListNode]:\n    pass\n`,
    spec: {
      mode: "exact",
      fn: "reverse_list",
      convert: "list",
      complexity: "O(n)",
      reference: reverseRef,
      tests: [
        {
          args: "build_list([1, 2, 3, 4, 5])",
          expected: "[5, 4, 3, 2, 1]",
          visible: true,
          note: "example 1",
        },
        { args: "build_list([1, 2])", visible: true, note: "example 2" },
        { args: "build_list([])", note: "edge case – empty list" },
        { args: "build_list([7])", note: "single node" },
        {
          gen: "args = (build_list(range(100_000)),)",
          large: true,
          note: "big input – 100,000 nodes",
        },
      ],
    },
    good: reverseRef,
    bad: `def reverse_list(head: Optional[ListNode]) -> Optional[ListNode]:\n    return head\n`,
  },
  {
    id: "stdout",
    title: "Pattern (printed output)",
    starter: `def print_triangle(n: int) -> None:\n    # Print n rows: row i has i stars\n    pass\n`,
    spec: {
      mode: "stdout",
      fn: "print_triangle",
      reference: `def print_triangle(n: int) -> None:\n    for i in range(1, n + 1):\n        print("*" * i)\n`,
      tests: [
        { args: "3", visible: true, note: "example 1" },
        { args: "5", visible: true, note: "example 2" },
        { args: "1", note: "edge case – one row" },
        { args: "12", note: "taller triangle" },
      ],
    },
    good: `def print_triangle(n: int) -> None:\n    for row in range(n):\n        print("*" * (row + 1))\n`,
    bad: `def print_triangle(n: int) -> None:\n    for i in range(n + 1):\n        print("*" * i)\n`,
  },
  {
    id: "ops",
    title: "Min Stack (class operations)",
    starter: `class MinStack:\n    def __init__(self):\n        pass\n\n    def push(self, x: int) -> None:\n        pass\n\n    def pop(self) -> None:\n        pass\n\n    def top(self) -> int:\n        pass\n\n    def get_min(self) -> int:\n        pass\n`,
    spec: {
      mode: "ops",
      cls: "MinStack",
      complexity: "O(1) per call",
      reference: minStackRef,
      tests: [
        {
          args: '["MinStack", "push", "push", "push", "get_min", "pop", "top", "get_min"], [[], [-2], [0], [-3], [], [], [], []]',
          visible: true,
          note: "example 1",
        },
        {
          args: '["MinStack", "push", "top", "get_min"], [[], [5], [], []]',
          note: "one value",
        },
        {
          args: '["MinStack", "push", "push", "get_min", "pop", "get_min"], [[], [1], [1], [], [], []]',
          note: "duplicates",
        },
        {
          gen: "ops, params = ['MinStack'], [[]]\nfor i in range(60_000):\n    ops += ['push', 'get_min']\n    params += [[random.randint(-10**6, 10**6)], []]\nargs = (ops, params)",
          large: true,
          note: "big input – 120,000 calls",
        },
      ],
    },
    good: minStackRef,
    bad: `class MinStack:\n    def __init__(self):\n        self.items = []\n\n    def push(self, x: int) -> None:\n        self.items.append(x)\n\n    def pop(self) -> None:\n        self.items.pop(0)\n\n    def top(self) -> int:\n        return self.items[-1]\n\n    def get_min(self) -> int:\n        return min(self.items)\n`,
    slow: `class MinStack:\n    def __init__(self):\n        self.items = []\n\n    def push(self, x: int) -> None:\n        self.items.append(x)\n\n    def pop(self) -> None:\n        self.items.pop()\n\n    def top(self) -> int:\n        return self.items[-1]\n\n    def get_min(self) -> int:\n        return min(self.items)\n`,
  },
];
