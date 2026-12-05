import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s03-move-zeros-to-end",
  story: "Tidying a bookshelf: slide the real books to the left, keeping their order, and leave the empty slots at the right.",
  task: [
    "Given a list `nums`, move all `0`s to the end **in place**, keeping the order of the non-zero items. Return nothing.",
  ],
  examples: [
    { input: "nums = [0, 1, 0, 3, 12]", output: "[1, 3, 12, 0, 0]", why: "nums becomes [1, 3, 12, 0, 0]." },
    { input: "nums = [0]", output: "[0]", why: "A single zero stays put." },
    { input: "nums = [4, 2]", output: "[4, 2]", why: "No zeros: nothing changes." },
  ],
  constraints: ["1 ≤ len(nums) ≤ 10⁶"],
  starter: `def move_zeros(nums: list[int]) -> None:
    # Move zeros to the end in place, keeping the other items in order.
    pass
`,
  judge: {
    mode: "inplace",
    fn: "move_zeros",
    arg: 0,
    complexity: "O(n)",
    reference: `def move_zeros(nums: list[int]) -> None:
    write = 0
    for read in range(len(nums)):
        if nums[read] != 0:
            nums[write], nums[read] = nums[read], nums[write]
            write += 1
`,
    tests: [
      { args: "[0, 1, 0, 3, 12]", visible: true, note: "example 1" },
      { args: "[0]", visible: true, note: "example 2" },
      { args: "[4, 2]", visible: true, note: "example 3 – no zeros" },
      { args: "[0, 0, 1]", note: "zeros first" },
      { args: "[1, 0, 0]", note: "already done" },
      { args: "[-1, 0, -2, 0]", note: "negatives" },
      { args: "[0, 0, 0]", note: "all zeros" },
      { gen: "args = ([random.choice((0, 0, random.randint(1, 9))) for _ in range(10**6)],)", large: true, note: "a million numbers, lots of zeros" },
    ],
  },
  hints: [
    "Think of two fingers: one reading every item, one marking where the next non-zero should go.",
    "Walk with `read`. When `nums[read]` isn't zero, swap it into position `write` and move `write` forward.",
    "write = 0\nfor read in 0..n-1:\n    if nums[read] != 0:\n        swap nums[write], nums[read]\n        write += 1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Collect the non-zero items in a new list, pad it with zeros, and copy it back."],
      code: `def move_zeros(nums: list[int]) -> None:
    kept = [x for x in nums if x != 0]
    nums[:] = kept + [0] * (len(nums) - len(kept))
`,
      time: "O(n)",
      space: "O(n) for the extra list",
    },
    {
      name: "Optimal",
      idea: ["**Two pointers** (read and write). Non-zero items are swapped forward in order; zeros drift to the end."],
      code: `def move_zeros(nums: list[int]) -> None:
    write = 0
    for read in range(len(nums)):
        if nums[read] != 0:
            nums[write], nums[read] = nums[read], nums[write]
            write += 1
`,
      time: "O(n), one pass",
      space: "O(1)",
      why: "Truly in place. The read/write pointer idea shows up again in Remove Duplicates and partitioning.",
    },
  ],
  vizInput: "[0, 1, 0, 3, 12]",
};

export default content;
