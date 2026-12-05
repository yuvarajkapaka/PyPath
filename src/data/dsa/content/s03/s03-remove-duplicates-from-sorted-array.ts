import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-remove-duplicates-from-sorted-array",
  story: "A sorted guest list printed twice by mistake: cross out the repeats so each name appears once.",
  task: [
    "Given a list `nums` sorted in non-decreasing order, remove the duplicates **in place** so each value appears once, keeping the order.",
    "Return `k`, the number of unique values. The first `k` items of `nums` must hold them; what's after them doesn't matter.",
  ],
  examples: [
    { input: "nums = [1, 1, 2]", output: "[1, 2]", why: "Return 2; nums starts with [1, 2]." },
    { input: "nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]", output: "[0, 1, 2, 3, 4]", why: "Return 5; nums starts with [0, 1, 2, 3, 4]." },
    { input: "nums = [7]", output: "[7]", why: "Return 1." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁶", "nums is sorted"],
  starter: `def remove_duplicates(nums: list[int]) -> int:
    # Keep each value once at the front; return how many unique values there are.
    pass
`,
  judge: {
    mode: "inplace",
    fn: "remove_duplicates",
    arg: 0,
    prefix: true,
    complexity: "O(n)",
    reference: `def remove_duplicates(nums: list[int]) -> int:
    k = 1
    for i in range(1, len(nums)):
        if nums[i] != nums[k - 1]:
            nums[k] = nums[i]
            k += 1
    return k
`,
    tests: [
      { args: "[1, 1, 2]", visible: true, note: "example 1" },
      { args: "[0, 0, 1, 1, 1, 2, 2, 3, 3, 4]", visible: true, note: "example 2" },
      { args: "[7]", visible: true, note: "example 3 – one item" },
      { args: "[2, 2, 2]", note: "all the same" },
      { args: "[1, 2, 3]", note: "no duplicates" },
      { args: "[-3, -3, 0, 5, 5]", note: "negatives" },
      { args: "[1, 1, 1, 2]", note: "a long run first" },
      { gen: "args = (sorted(random.randint(0, 10**5) for _ in range(10**6)),)", large: true, note: "a million sorted numbers" },
    ],
  },
  hints: [
    "Because the list is sorted, duplicates sit next to each other.",
    "Keep `k` = how many unique values you've placed. Copy `nums[i]` to `nums[k]` only when it differs from the last placed value `nums[k - 1]`.",
    "k = 1\nfor i in 1..n-1:\n    if nums[i] != nums[k-1]:\n        nums[k] = nums[i]; k += 1\nreturn k",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Collect the unique values (a dict keeps first-seen order), write them to the front, and return how many there are."],
      code: `def remove_duplicates(nums: list[int]) -> int:
    unique = list(dict.fromkeys(nums))
    nums[: len(unique)] = unique
    return len(unique)
`,
      time: "O(n)",
      space: "O(n) for the unique values",
    },
    {
      name: "Optimal",
      idea: ["**Two pointers:** `i` reads every value; `k` is where the next unique value goes. Sorted order means you only compare with the last kept value."],
      code: `def remove_duplicates(nums: list[int]) -> int:
    k = 1
    for i in range(1, len(nums)):
        if nums[i] != nums[k - 1]:
            nums[k] = nums[i]
            k += 1
    return k
`,
      time: "O(n)",
      space: "O(1)",
      why: "No extra memory, and it uses the fact that the input is sorted.",
    },
  ],
  vizInput: "[1, 1, 2, 3, 3]",
};

export default content;
