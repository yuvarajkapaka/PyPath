import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-making-a-large-island",
  story: "You can afford to fill in exactly one square of sea with sand. Which square creates the biggest island?",
  task: [
    "`grid` is an n × n 0/1 grid. You may change **at most one** 0 to 1. Return the size of the largest island (4-directional) possible afterwards.",
  ],
  examples: [
    { input: "grid = [[1, 0], [0, 1]]", output: "3", why: "Flip a 0 to join them: 3." },
    { input: "grid = [[1, 1], [1, 0]]", output: "4", why: "Fill it: 4." },
    { input: "grid = [[1, 1], [1, 1]]", output: "4", why: "Nothing to flip: 4." },
  ],
  constraints: ["1 ≤ n ≤ 300"],
  starter: `def largest_island(grid: list[list[int]]) -> int:
    # Return the largest island after flipping at most one 0.
    pass
`,
  judge: {
    mode: "exact",
    fn: "largest_island",
    complexity: "O(n²)",
    reference: `def largest_island(grid: list[list[int]]) -> int:
    n = len(grid)
    label = [[0] * n for _ in range(n)]
    sizes = [0, 0]  # island ids start at 2
    for r in range(n):
        for c in range(n):
            if grid[r][c] == 1 and label[r][c] == 0:
                lid = len(sizes)
                label[r][c] = lid
                stack, size = [(r, c)], 0
                while stack:
                    y, x = stack.pop()
                    size += 1
                    for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                        if 0 <= ny < n and 0 <= nx < n and grid[ny][nx] == 1 and label[ny][nx] == 0:
                            label[ny][nx] = lid
                            stack.append((ny, nx))
                sizes.append(size)
    best = max(sizes)
    for r in range(n):
        for c in range(n):
            if grid[r][c] == 0:
                ids = {label[y][x] for y, x in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)) if 0 <= y < n and 0 <= x < n}
                best = max(best, 1 + sum(sizes[i] for i in ids))  # distinct neighbouring islands join
    return best
`,
    tests: [
      { args: "[[1, 0], [0, 1]]", visible: true, note: "example 1" },
      { args: "[[1, 1], [1, 0]]", visible: true, note: "example 2" },
      { args: "[[1, 1], [1, 1]]", visible: true, note: "example 3 – all land" },
      { args: "[[0]]", note: "one water cell" },
      { args: "[[0, 0], [0, 0]]", note: "all water" },
      { args: "[[1, 0, 1], [0, 0, 0], [1, 0, 1]]", note: "no cell touches two islands" },
      { args: "[[1, 1, 0], [1, 0, 1], [0, 1, 1]]", note: "one flip joins two" },
      { args: "[[1, 0, 1], [1, 0, 1], [1, 1, 1]]", note: "the same island on both sides" },
      { gen: "grid = [[1 if random.random() < 0.65 else 0 for _ in range(300)] for _ in range(300)]\nargs = (grid,)", large: true, note: "300 × 300, 65% land" },
      { gen: "grid = [[1 if random.random() < 0.4 else 0 for _ in range(300)] for _ in range(300)]\nargs = (grid,)", large: true, note: "300 × 300, 40% land" },
    ],
  },
  hints: [
    "Trying every 0 and flooding from scratch is too slow. Precompute something about the existing islands.",
    "Label every island with an id and record its size. For each 0, collect the **distinct** island ids among its 4 neighbours: the flip gives 1 + the sum of their sizes. Don't count an island twice when it touches the cell from two sides.",
    "label islands; sizes[id]\nbest = biggest island\nfor each 0: ids = set of neighbour labels; best = max(best, 1 + sum(sizes[i] for i in ids))",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try flipping every 0 and flood fill from it."],
      code: `def largest_island(grid: list[list[int]]) -> int:
    n = len(grid)

    def flood(sr: int, sc: int) -> int:
        seen = {(sr, sc)}
        stack = [(sr, sc)]
        while stack:
            y, x = stack.pop()
            for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                if 0 <= ny < n and 0 <= nx < n and (ny, nx) not in seen and (grid[ny][nx] == 1 or (ny, nx) == (sr, sc)):
                    seen.add((ny, nx))
                    stack.append((ny, nx))
        return len(seen)

    zeros = [(r, c) for r in range(n) for c in range(n) if grid[r][c] == 0]
    if not zeros:
        return n * n
    return max(flood(r, c) for r, c in zeros)
`,
      time: "O(n⁴)",
      space: "O(n²)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Label islands once, then score each 0 from its neighbours' labels.** Using a set of ids avoids double-counting an island that wraps around the cell. (A disjoint set works the same way.)"],
      code: `def largest_island(grid: list[list[int]]) -> int:
    n = len(grid)
    label = [[0] * n for _ in range(n)]
    sizes = [0, 0]  # island ids start at 2
    for r in range(n):
        for c in range(n):
            if grid[r][c] == 1 and label[r][c] == 0:
                lid = len(sizes)
                label[r][c] = lid
                stack, size = [(r, c)], 0
                while stack:
                    y, x = stack.pop()
                    size += 1
                    for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                        if 0 <= ny < n and 0 <= nx < n and grid[ny][nx] == 1 and label[ny][nx] == 0:
                            label[ny][nx] = lid
                            stack.append((ny, nx))
                sizes.append(size)
    best = max(sizes)
    for r in range(n):
        for c in range(n):
            if grid[r][c] == 0:
                ids = {label[y][x] for y, x in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)) if 0 <= y < n and 0 <= x < n}
                best = max(best, 1 + sum(sizes[i] for i in ids))  # distinct neighbouring islands join
    return best
`,
      time: "O(n²)",
      space: "O(n²)",
      why: "Precompute per-component data, then answer each candidate in O(1).",
    },
  ],
  vizInput: "[[1, 0], [0, 1]]",
};

export default content;
