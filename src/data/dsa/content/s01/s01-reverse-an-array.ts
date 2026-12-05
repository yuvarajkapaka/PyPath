import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s01-reverse-an-array",
  story: "Turning a stack of pancakes upside down, so the bottom one ends up on top.",
  task: [
    "Given a list `nums`, reverse it **in place**: change the list itself so its order is reversed. Return nothing.",
    "Don't build a new list and return it. The judge looks at the list you were given.",
  ],
  examples: [
    { input: "nums = [1, 2, 3, 4, 5]", output: "[5, 4, 3, 2, 1]", why: "After the call nums is [5, 4, 3, 2, 1]." },
    { input: "nums = [7, 8]", output: "[8, 7]", why: "Two numbers swap." },
    { input: "nums = []", output: "[]", why: "Nothing to do." },
  ],
  constraints: ["0 ≤ len(nums) ≤ 10⁶"],
  starter: `def reverse_array(nums: list[int]) -> None:
    # Reverse nums in place. Don't return anything.
    pass
`,
  judge: {
    mode: "inplace",
    fn: "reverse_array",
    arg: 0,
    complexity: "O(n)",
    reference: `def reverse_array(nums: list[int]) -> None:
    left, right = 0, len(nums) - 1
    while left < right:
        nums[left], nums[right] = nums[right], nums[left]
        left += 1
        right -= 1
`,
    tests: [
      { args: "[1, 2, 3, 4, 5]", visible: true, note: "example 1 – odd length" },
      { args: "[7, 8]", visible: true, note: "example 2" },
      { args: "[]", visible: true, note: "example 3 – empty" },
      { args: "[9]", note: "one element" },
      { args: "[1, 2, 3, 4]", note: "even length" },
      { args: "[3, 3, 3]", note: "all equal" },
      { args: "[-1, 0, 1]", note: "negatives" },
      { gen: "args = ([random.randint(-10**9, 10**9) for _ in range(10**6)],)", large: true, note: "a million numbers" },
    ],
  },
  hints: [
    "Swap the first and last, then the second and second-last…",
    "Two pointers: `left` starts at 0, `right` at the end. Swap, move them towards each other, stop when they meet.",
    "left, right = 0, len(nums) - 1\nwhile left < right:\n    swap nums[left], nums[right]\n    left += 1; right -= 1",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Build the reversed list and copy it back over the original with slice assignment `nums[:] = …`.", "(Writing `nums = nums[::-1]` would only rebind the local name; the caller's list wouldn't change.)"],
      code: `def reverse_array(nums: list[int]) -> None:
    nums[:] = nums[::-1]
`,
      time: "O(n)",
      space: "O(n) for the temporary copy",
    },
    {
      name: "Optimal",
      idea: ["**Two pointers.** Swap the ends and walk inward. Each swap fixes two positions."],
      code: `def reverse_array(nums: list[int]) -> None:
    left, right = 0, len(nums) - 1
    while left < right:
        nums[left], nums[right] = nums[right], nums[left]
        left += 1
        right -= 1
`,
      time: "O(n): n/2 swaps",
      space: "O(1)",
      why: "No extra list. The two-pointer swap shows up again in palindromes, partitioning and more. (In real code, `nums.reverse()` does this.)",
    },
  ],
  vizInput: "[1, 2, 3, 4, 5]",
};

export default content;
