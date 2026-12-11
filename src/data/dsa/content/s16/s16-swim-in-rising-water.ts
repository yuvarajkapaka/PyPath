import type { ProblemContent } from "../../content-types.ts";

const content: ProblemContent = {
  id: "s16-swim-in-rising-water",
  story: "Rain fills a pool of uneven tiles. When is the water high enough to swim from one corner to the opposite one?",
  task: [
    "`grid[r][c]` is the height of each tile in an n × n pool (all heights different, from 0 to n² − 1). At time t the water is t deep everywhere, and you can swim between side-by-side tiles if both heights are ≤ t.",
    "Return the least time t at which you can swim from the top-left tile to the bottom-right one.",
  ],
  examples: [
    { input: "grid = [[0, 2], [1, 3]]", output: "3", why: "The last tile has height 3, so nothing works before t = 3." },
    { input: "grid = a 5 × 5 spiral", output: "16", why: "The best route has to pass a tile of height 16." },
    { input: "grid = [[0]]", output: "0", why: "Already there." },
  ],
  constraints: ["1 ≤ n ≤ 200", "the heights are a permutation of 0 … n² − 1"],
  starter: `def swim_in_water(grid: list[list[int]]) -> int:
    # Return the least time to swim from top-left to bottom-right.
    pass
`,
  judge: {
    mode: "exact",
    fn: "swim_in_water",
    complexity: "O(n² log n)",
    reference: `def swim_in_water(grid: list[list[int]]) -> int:
    n = len(grid)
    heap = [(grid[0][0], 0, 0)]  # (highest tile on the way, row, col)
    seen = {(0, 0)}
    while heap:
        t, r, c = heapq.heappop(heap)
        if r == n - 1 and c == n - 1:
            return t
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < n and 0 <= nc < n and (nr, nc) not in seen:
                seen.add((nr, nc))
                heapq.heappush(heap, (max(t, grid[nr][nc]), nr, nc))
    return -1
`,
    tests: [
      { args: "[[0, 2], [1, 3]]", visible: true, note: "example 1" },
      { args: "[[0, 1, 2, 3, 4], [24, 23, 22, 21, 5], [12, 13, 14, 15, 16], [11, 17, 18, 19, 20], [10, 9, 8, 7, 6]]", visible: true, note: "example 2" },
      { args: "[[0]]", visible: true, note: "example 3 – one tile" },
      { args: "[[3, 2], [0, 1]]", note: "the start is high" },
      { args: "[[0, 1], [2, 3]]", note: "2 × 2" },
      { args: "[[0, 8, 7], [1, 6, 5], [2, 3, 4]]", note: "go down then right" },
      { args: "[[7, 6, 5], [8, 0, 4], [1, 2, 3]]", note: "start tile 7" },
      { args: "[[0, 3, 4], [1, 8, 5], [2, 7, 6]]", note: "a winding path" },
      { gen: "n = 200\nh = list(range(n * n))\nrandom.shuffle(h)\nargs = ([h[r * n:(r + 1) * n] for r in range(n)],)", large: true, note: "200 × 200 random heights" },
      { gen: "n = 200\nargs = ([[r * n + c for c in range(n)] for r in range(n)],)", large: true, note: "200 × 200 rising heights" },
    ],
  },
  hints: [
    "A route is only as good as its highest tile. You want the route whose highest tile is lowest.",
    "Like Dijkstra, but a route's cost is the **max** height on it, not the sum. Pop the lowest-cost tile from a min-heap; when you push a neighbour its cost is `max(current cost, its height)`. The first time you pop the bottom-right tile, that's the answer.",
    "heap = [(grid[0][0], 0, 0)]\nwhile heap:\n    t, r, c = pop\n    if at the end: return t\n    for each unseen neighbour: push (max(t, height), nr, nc)",
  ],
  approaches: [
    {
      name: "Brute",
      idea: ["Try t = 0, 1, 2, … and run a BFS each time using only tiles ≤ t."],
      code: `def swim_in_water(grid: list[list[int]]) -> int:
    n = len(grid)
    for t in range(n * n):
        if grid[0][0] > t:
            continue
        seen = {(0, 0)}
        queue = deque([(0, 0)])
        while queue:
            r, c = queue.popleft()
            if r == n - 1 and c == n - 1:
                return t
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= nr < n and 0 <= nc < n and (nr, nc) not in seen and grid[nr][nc] <= t:
                    seen.add((nr, nc))
                    queue.append((nr, nc))
    return -1
`,
      time: "O(n⁴)",
      space: "O(n²)",
      why: "Up to n² BFS runs.",
      mustTLE: true,
    },
    {
      name: "Better",
      idea: ["**Binary search on t** with a BFS check: if you can swim at time t, you can at any later time."],
      code: `def swim_in_water(grid: list[list[int]]) -> int:
    n = len(grid)

    def can(t: int) -> bool:
        if grid[0][0] > t:
            return False
        seen = {(0, 0)}
        queue = deque([(0, 0)])
        while queue:
            r, c = queue.popleft()
            if r == n - 1 and c == n - 1:
                return True
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= nr < n and 0 <= nc < n and (nr, nc) not in seen and grid[nr][nc] <= t:
                    seen.add((nr, nc))
                    queue.append((nr, nc))
        return False

    lo, hi = 0, n * n - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if can(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
      time: "O(n² log n)",
      space: "O(n²)",
      why: "A nice use of 'binary search on the answer'.",
    },
    {
      name: "Optimal",
      idea: ["**Dijkstra on the max height.** The heap always expands the tile reachable with the lowest water level."],
      code: `def swim_in_water(grid: list[list[int]]) -> int:
    n = len(grid)
    heap = [(grid[0][0], 0, 0)]  # (highest tile on the way, row, col)
    seen = {(0, 0)}
    while heap:
        t, r, c = heapq.heappop(heap)
        if r == n - 1 and c == n - 1:
            return t
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < n and 0 <= nc < n and (nr, nc) not in seen:
                seen.add((nr, nc))
                heapq.heappush(heap, (max(t, grid[nr][nc]), nr, nc))
    return -1
`,
      time: "O(n² log n)",
      space: "O(n²)",
      why: "One pass, no guessing of t.",
    },
  ],
  vizInput: "[[0, 1, 2], [5, 4, 3], [6, 7, 8]]",
};

export default content;
