import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s10-assign-cookies",
  story: "A parent with a bag of cookies of different sizes and children who each need a cookie at least so big to be happy.",
  task: [
    "Child i is content with a cookie of size at least `greed[i]`. Each child gets at most one cookie, and each cookie goes to at most one child. Return the maximum number of content children.",
  ],
  examples: [
    { input: "greed = [1, 2, 3], sizes = [1, 1]", output: "1", why: "Only the child with greed 1 can be satisfied." },
    { input: "greed = [1, 2], sizes = [1, 2, 3]", output: "2", why: "Both children." },
    { input: "greed = [10], sizes = [1, 2]", output: "0", why: "No cookie is big enough." },
  ],
  constraints: ["1 ≤ len(greed), len(sizes) ≤ 10⁵", "1 ≤ values ≤ 10⁹"],
  starter: `def find_content_children(greed: list[int], sizes: list[int]) -> int:
    # Return the most children that can be made content.
    pass
`,
  judge: {
    mode: "exact",
    fn: "find_content_children",
    complexity: "O(n log n + m log m)",
    reference: `def find_content_children(greed: list[int], sizes: list[int]) -> int:
    greed = sorted(greed)
    sizes = sorted(sizes)
    child = 0
    for s in sizes:
        if child < len(greed) and s >= greed[child]:
            child += 1
    return child
`,
    tests: [
      { args: "[1, 2, 3], [1, 1]", visible: true, note: "example 1" },
      { args: "[1, 2], [1, 2, 3]", visible: true, note: "example 2" },
      { args: "[10], [1, 2]", visible: true, note: "example 3 – none" },
      { args: "[1, 1, 1], [1, 1, 1]", note: "exact match" },
      { args: "[5, 1, 3], [3, 1]", note: "unsorted" },
      { args: "[2, 2], [1, 3]", note: "one cookie too small" },
      { args: "[1], [100]", note: "one big cookie" },
      { gen: "args = ([random.randint(1, 10**9) for _ in range(10**5)], [random.randint(1, 10**9) for _ in range(10**5)])", large: true, note: "100,000 children and cookies" },
      { gen: "args = (list(range(1, 10**5 + 1)), list(range(1, 10**5 + 1)))", large: true, note: "100,000, all matching" },
    ],
  },
  hints: [
    "Should the least greedy child get the biggest cookie? Probably not: that wastes it.",
    "Sort both lists. Walk the cookies from small to large; give a cookie to the least greedy unsatisfied child if it's big enough, otherwise it's too small for everyone left, so skip it.",
    "sort greed, sort sizes\nchild = 0\nfor s in sizes:\n    if child < len(greed) and s >= greed[child]: child += 1\nreturn child",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["For each child (least greedy first), search all remaining cookies for the smallest one that fits."],
      code: `def find_content_children(greed: list[int], sizes: list[int]) -> int:
    sizes = sorted(sizes)
    used = [False] * len(sizes)
    count = 0
    for g in sorted(greed):
        for j, s in enumerate(sizes):
            if not used[j] and s >= g:
                used[j] = True
                count += 1
                break
    return count
`,
      time: "O(n · m)",
      space: "O(m)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Greedy with two sorted lists.** Satisfying the least greedy child with the smallest cookie that works never hurts: any bigger cookie is more useful later.", "Two pointers walk both sorted lists once."],
      code: `def find_content_children(greed: list[int], sizes: list[int]) -> int:
    greed = sorted(greed)
    sizes = sorted(sizes)
    child = 0
    for s in sizes:
        if child < len(greed) and s >= greed[child]:
            child += 1
    return child
`,
      time: "O(n log n + m log m)",
      space: "O(1) besides sorting",
      why: "Sorting is the only expensive part.",
    },
  ],
  vizInput: "[1, 2, 3], [1, 1]",
};

export default content;
