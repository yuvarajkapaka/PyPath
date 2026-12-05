import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-number-of-islands-ii",
  story: "Volcanoes are raising land out of the sea one square at a time. After each eruption, how many islands are there?",
  task: [
    "A `rows × cols` grid starts as all water. `operators[i] = [r, c]` turns that cell into land. Return the number of islands (4-directional) **after each** operation. Turning a cell that is already land changes nothing.",
  ],
  examples: [
    { input: "rows = 4, cols = 5, operators = [[1, 1], [0, 1], [3, 3], [3, 4]]", output: "[1, 1, 2, 2]", why: "A 4 × 5 sea: [1, 1, 2, 2]." },
    { input: "rows = 2, cols = 2, operators = [[0, 0], [1, 1], [0, 1]]", output: "[1, 2, 1]", why: "Two corners, then a bridge: [1, 2, 1]." },
    { input: "rows = 1, cols = 1, operators = [[0, 0], [0, 0]]", output: "[1, 1]", why: "The same cell twice: [1, 1]." },
  ],
  constraints: ["1 ≤ rows, cols ≤ 1000", "1 ≤ operators ≤ 10⁴"],
  starter: `def num_islands_2(rows: int, cols: int, operators: list[list[int]]) -> list[int]:
    # Return the island count after each addition.
    pass
`,
  judge: {
    mode: "exact",
    fn: "num_islands_2",
    complexity: "O(k α(rows · cols))",
    reference: `def num_islands_2(rows: int, cols: int, operators: list[list[int]]) -> list[int]:
    parent = {}

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    count = 0
    out = []
    for r, c in operators:
        cell = r * cols + c
        if cell not in parent:
            parent[cell] = cell
            count += 1  # a new island, until it joins its neighbours
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                nb = nr * cols + nc
                if 0 <= nr < rows and 0 <= nc < cols and nb in parent:
                    a, b = find(cell), find(nb)
                    if a != b:
                        parent[a] = b
                        count -= 1
        out.append(count)
    return out
`,
    tests: [
      { args: "4, 5, [[1, 1], [0, 1], [3, 3], [3, 4]]", visible: true, note: "example 1" },
      { args: "2, 2, [[0, 0], [1, 1], [0, 1]]", visible: true, note: "example 2" },
      { args: "1, 1, [[0, 0], [0, 0]]", visible: true, note: "example 3 – repeated" },
      { args: "3, 3, [[0, 0], [0, 2], [2, 0], [2, 2], [1, 1]]", note: "corners then centre" },
      { args: "3, 3, [[0, 1], [1, 0], [1, 2], [2, 1], [1, 1]]", note: "four merge into one" },
      { args: "1, 5, [[0, 0], [0, 4], [0, 2], [0, 1], [0, 3]]", note: "one row" },
      { args: "2, 1, [[1, 0], [0, 0]]", note: "one column" },
      { gen: "args = (1000, 1000, [[random.randrange(1000), random.randrange(1000)] for _ in range(10**4)])", large: true, note: "1000 × 1000, 10,000 random cells" },
      { gen: "args = (100, 100, [[random.randrange(100), random.randrange(100)] for _ in range(10**4)])", large: true, note: "100 × 100, 10,000 cells (lots of merging)" },
    ],
  },
  hints: [
    "Recounting islands from scratch after every operation repeats a lot of work.",
    "Each new land cell is a new island, then merges with any land neighbours. Use a disjoint set: every successful union of different islands reduces the count by one. Skip cells that are already land.",
    "if cell is new: add to DSU; count += 1\n    for land neighbours: if different roots: union; count -= 1\nappend count",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["After every operation, count islands again with a flood fill."],
      code: `def num_islands_2(rows: int, cols: int, operators: list[list[int]]) -> list[int]:
    land = set()
    out = []
    for r, c in operators:
        land.add((r, c))
        seen = set()
        count = 0
        for cell in land:
            if cell in seen:
                continue
            count += 1
            seen.add(cell)
            stack = [cell]
            while stack:
                y, x = stack.pop()
                for nb in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                    if nb in land and nb not in seen:
                        seen.add(nb)
                        stack.append(nb)
        out.append(count)
    return out
`,
      time: "O(k²)",
      space: "O(k)",
      mustTLE: true,
    },
    {
      name: "Optimal",
      idea: ["**Online union–find.** Each operation does at most four unions."],
      code: `def num_islands_2(rows: int, cols: int, operators: list[list[int]]) -> list[int]:
    parent = {}

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    count = 0
    out = []
    for r, c in operators:
        cell = r * cols + c
        if cell not in parent:
            parent[cell] = cell
            count += 1  # a new island, until it joins its neighbours
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                nb = nr * cols + nc
                if 0 <= nr < rows and 0 <= nc < cols and nb in parent:
                    a, b = find(cell), find(nb)
                    if a != b:
                        parent[a] = b
                        count -= 1
        out.append(count)
    return out
`,
      time: "O(k α(rows · cols))",
      space: "O(k)",
      why: "DSU shines when edges arrive over time.",
    },
  ],
  vizInput: "4, 5, [[1, 1], [0, 1], [3, 3], [3, 4]]",
};

export default content;
