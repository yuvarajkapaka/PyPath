# PyPath

Learn Python from your first `print()` to decorators and generators, right in the browser. Real Python runs on the page (Pyodide), so there is nothing to install.

- **35 lessons in 3 levels** (Basics, Intermediate, Advanced). Each level ends with a project.
- **Audio guides:** every lesson opens with a short talk (about a minute) that reads itself aloud, lights up each word, and stops twice to ask you a question. On every visual, **Explain it** brings in two buddies: Mithu the parrot explains and points, and Bindu the snake asks what a beginner would ask. DSA problems read aloud too: the story, the task and one example, and then each approach once it's unlocked. The audio uses the browser's own voices: nothing to download, and it falls back to silent word highlighting where there's no voice.
- **Every lesson has 6 parts:** the idea (with a step-by-step **Picture it** visual), a live example, key points and one common mistake, predict the output, 3 exercises with hints, and a quiz.
- **Practice arena:** 18 challenges you can filter by level, difficulty, topic and status.
- **Playground:** a free editor with 10 examples, your own saved snippets, `input()` support, a `.py` download, and share links (the code rides inside the link's `#fragment`, so nothing is uploaded).
- **Visualize mode:** step through any program line by line and watch its variables change. It says what each line just did, marks names that share one list (`b = a`), and **Predict** mode asks what a value will be before the line runs.
- **Progress:** XP, levels, a daily streak and 15 badges. It saves in your browser automatically.
- **Plain-English errors:** a friendly explanation of every Python error, with the line highlighted.
- **Search everything:** press Ctrl/Cmd + K (or `/`) to jump to any lesson, practice challenge, DSA problem or page.
- **Works offline, installable:** after one visit, Python and every page you've loaded work without internet, and the browser can install PyPath as an app.

## Quick start

Needs Node 22.18 or newer (built with Node 24). `npm run verify` imports the TypeScript content directly, which needs that version.

```bash
npm install
npm run dev        # http://localhost:5173
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Type-check, then production build into `dist/` |
| `npm run preview` | Serve the production build (http://localhost:4173) |
| `npm run typecheck` | TypeScript only |
| `npm test` | Unit tests for the app's own logic: the progress merge and cloud sync (nothing is lost, changes made on purpose stick), XP, streaks, reviews and unlocking (`*.test.ts` next to the code) |
| `npm run verify` | Runs every solution, starter and predict answer through real Python (see below) |
| `npm run gen:catalog` | Regenerates `src/content/catalog.ts` from `lessons.ts` (runs automatically before dev and build; `-- --check` only checks) |

## How Python runs

- Pyodide (CPython compiled to WebAssembly) runs in a **Web Worker** (`src/python/pyodide.worker.ts`), so the page never freezes. It is fetched from the jsDelivr CDN the first time an editor is opened, so **you need to be online the first time**. After that the service worker keeps it (see Offline below).
- `src/python/harness.py` wraps each run, with three modes:
  - **run:** streams `print()` output and feeds `input()` from the Input box.
  - **check:** runs the exercise's hidden `assert` tests and reports each one in plain English.
  - **trace:** records each step with `sys.settrace` for Visualize mode (capped at 1,000 steps).
- A run that takes more than **5 seconds** is stopped and the worker restarts: "Your code ran too long. Check for an infinite loop." The **Stop** button does the same thing straight away.
- `src/python/friendlyErrors.ts` turns tracebacks into a short explanation plus the line number.

## Project layout

```
src/
  content/          lessons (level1-3/), challenges/, badges, playground examples, landing scripts
  python/           worker, harness.py, runner (timeouts, restarts), friendly errors
  components/
    editor/         Monaco editor (lazy-loaded), Workbench (Run / Check / Visualize), output panel
    visualize/      TracePlayer + value boxes for Visualize mode
    lesson/         the six lesson sections, exercises, quiz
    map/            skill map nodes and the path
    game/           XP ring, streak flame, badge medals, celebration toasts
    landing/        typing hero editor, parallax shapes
    layout/ ui/     app shell, nav, buttons, segmented control, error boundary
  pages/            Landing, LearningPath, LessonPage, Practice, ChallengePage, Playground, Progress
  store/            Zustand stores saved to localStorage (progress, playground, settings)
scripts/
  verify-solutions.mjs
```

## Adding a lesson

1. Copy a file in `src/content/level1/` (or level2/3) and fill in the `Lesson` fields. The comments in `src/content/types.ts` explain each part.
2. Import it in `src/content/lessons.ts` and add it to its level's list. The position in the list is its position on the map, and a lesson unlocks once all 3 exercises of the lesson before it are solved. `npm run dev` and `npm run build` then regenerate `src/content/catalog.ts` (titles and map info only, so the first page load stays small; each lesson's content loads when opened). Run `npm run gen:catalog` yourself if the dev server is already running.
3. Add its **Picture it** visual to that level's `visuals.ts` (keyed by lesson id) and set `visual: VISUALS["your-lesson-id"]` in the lesson file. A visual is 3–8 frames; each frame is a caption plus panels (variables, list cells with pointers, tables, a call stack, code, output, linked lists, trees, graphs, grids, nested boxes, flows, notes). `src/content/visual.ts` documents every panel kind.
4. Write its **audio guide** in that level's `talks.ts` and set `talk: TALKS["your-lesson-id"]`. A talk is 5–9 short parts written for the ear, with at least two questions (`src/content/talk.ts`). `npm run check:talks -- --say your-lesson-id` prints how it will sound.
5. Write what the **buddies** say over its picture in that level's `chats.ts`: one list of lines per visual frame, `"B: "` for Bindu's questions and the rest for Mithu (`src/content/chat.ts`). Mithu points at whatever the words name; `npm run check:talks -- --aim your-lesson-id` prints where.
6. Run `npm run check:talks`, `npm run verify -- --only your-lesson-id` and `npm run check:visuals` (every lesson must have a valid visual: indexes, pointers and edges in range).

The verifier imports the content straight from TypeScript and runs it all through Pyodide in Node. It checks that:

- every **solution passes** its tests and every **starter fails** them, so an exercise can't be passed without changes;
- every **predict-the-output** answer matches what Python really prints;
- every live example, playground example and landing-page script runs.

Use `--verbose` to see each run. Run it before you ship any content change.

## The DSA track

The `/dsa` metro map follows Striver's A2Z DSA sheet step by step, in Python. It opens after Python Level 1 and the "Python for DSA" level, or after the 10-question quick test.

- **Concepts** teach an idea through a story, an animated visual (linked lists, stacks, trees, heaps and graphs are drawn as real diagrams), key points, common mistakes, a code template and a 3-question quiz. Mithu and Bindu explain the visual out loud, as they do in the Python lessons.
- **Problems** have tabs for the problem, 3 hints, approaches (Brute → Better → Optimal, unlocked after 3 failed checks or a solve; each has **Watch it run**, which steps through that solution on the example input), Visualize and notes. **Interview mode** runs a 30- or 45-minute timer and hides the hints and solutions until you end it.
- **The judge** runs hidden tests in the browser's Python, including big inputs with time limits, so a slow approach fails with "too slow" rather than passing.
- **Revision:** every problem you solve comes back for review after 1, 3, 7 and 15 days. Solve it again to move it on; fail a review and its schedule starts over. After the 4th review it counts as mastered. The metro page shows what's due, your solves by difficulty, and recent submissions.
- **Celebrations:** XP, the daily streak and badges are shared with the Python track. Clearing a whole step and passing a review get their own toasts.

| Command | What it does |
| --- | --- |
| `npm run check:roadmap` | Checks that the 20 step files match `scripts/a2z-appendix.md` exactly (titles, order, topics), that every item marked `ready` has a content file and vice versa, and that every problem has 8–15 tests. |
| `npm run verify:dsa` | Runs every problem through the judge: the reference must pass all tests within the time limit, the starter must fail, every approach must pass (or time out on a big test if it's marked too slow), and every "What does this print?" quiz must match real output. Add `-- --step 16` or `-- --only s16-dijkstras-algorithm` to narrow it, and `-- --pyodide` to repeat the checks in Pyodide. |

The local run needs `python3` (3.10 or newer) on your PATH, or set `PYTHON=/path/to/python`.

## How to add a problem

1. **Find its entry.** Every item from the sheet is already listed in `src/data/dsa/step-NN-*.ts` with `status: "coming-soon"`. Don't add or reorder items by hand: the order comes from `scripts/a2z-appendix.md`, and `check:roadmap` enforces it.
2. **Write the content file** at `src/data/dsa/content/sNN/<id>.ts`, with a default export of type `ProblemContent` (or `ConceptContent` for a concept). Copy a similar problem as a starting point. The comments in `src/data/dsa/content-types.ts` explain every field. In short:
   - `story`, `task`, 2–3 `examples` (with the real input, output and a short why), `constraints`, and a `starter` with the function signature.
   - `judge`: the `mode` (`exact`, `unordered`, `unordered-nested`, `float`, `custom` with a `checker`, `inplace`, `stdout` or `ops` for class designs), the function or class name, a `reference` solution and 8–15 `tests`. A test has either `args` (a Python expression list) or `gen` (Python that sets `args`, seeded per test). Mark big inputs `large: true`. Mark the first examples `visible: true`.
   - 3 `hints` (a nudge, the key idea, then pseudo-code) and the `approaches`, each named `Brute`, `Better` or `Optimal`, with its code, complexity and a one-line why. Set `tle: true` on a slow approach. It must then time out on at least one big test.
   - Write the statement, hints and solutions in your own words. Don't copy from takeuforward, LeetCode or GeeksforGeeks.
   For a concept or a step primer, also write the buddies' lines for its visual in `src/data/dsa/chats/sNN.ts`, keyed by its id (`src/content/chat.ts`). `npm run check:talks -- --aim <id>` prints where Mithu points.
3. **Mark it ready.** Change the item's `status` to `"ready"` in its step file. The content loads lazily through `src/data/dsa/content/index.ts`; there's nothing to register.
4. **Check it.** Run:
   ```bash
   npm run check:roadmap
   npm run verify:dsa -- --only <id>
   npm run verify:dsa -- --only <id> --pyodide
   npm run typecheck
   ```
   Keep recursion under about 500 levels in tests: the judge's recursion limit is 1000.

## Design and motion

- Dark (default) and light themes. Colours: primary `#3776AB`, accent `#FFD43B`. Fonts: Sora (headings), Inter (text), JetBrains Mono (code).
- Animations use Motion (`motion/react`) and only move `transform` and `opacity`, mostly with springs of 150–400 ms.
- With **reduce motion** turned on in the OS, everything still works but appears instantly (`MotionConfig reducedMotion="user"`, plus per-component checks).
- Layouts are checked at 360, 768 and 1440 px wide.

## Keyboard

| Keys | Action |
| --- | --- |
| Ctrl/Cmd + K, or `/` | Search lessons, challenges, DSA problems and pages |
| `?` | Show every shortcut |
| Ctrl/Cmd + Enter | Run |
| Ctrl/Cmd + Shift + Enter | Check (run the tests) |
| Ctrl/Cmd + S | Save snippet (Playground) |
| Ctrl/Cmd + / · Alt + ↑/↓ · Ctrl/Cmd + D · Ctrl/Cmd + F | Editor: comment a line, move a line, select the next match, find |
| Ctrl + M (Ctrl + Shift + M on Mac) | Editor: let Tab move focus out instead of indenting |
| ← / → · Home / End · Space · Esc | Visualize: step, jump, play/pause, back to editing |
| 1–4 | Visualize, Predict mode: pick an answer |

A "Skip to content" link is the first thing you reach with Tab; on pages with an editor, "Skip to the code editor" comes next.

## Deploying

**Live:** https://pypath-learn.pages.dev (Cloudflare Pages). To publish a new version, run `npm run deploy`: it builds, then uploads `dist/` to the `pypath-learn` Pages project. The first time on a new machine, sign in with `npx wrangler login`. Pages serves `index.html` for unknown paths, so deep links work on reload.

**Automatic deploys:** every push to `main` that passes CI is deployed by the `deploy` job in `.github/workflows/ci.yml`. It uploads the same `dist/` the checks built. It needs two repository secrets (Settings → Secrets and variables → Actions): `CLOUDFLARE_API_TOKEN` (a Cloudflare API token with the **Cloudflare Pages: Edit** permission) and `CLOUDFLARE_ACCOUNT_ID`. Pull requests are checked but never deployed. `npm run deploy` still works for a manual deploy.

`npm run build` creates a static site in `dist/`. Host it anywhere static. Set up a **single-page-app fallback** (serve `index.html` for unknown paths) so links like `/lesson/loops` work on reload.

- The first load is about 225 KB of gzipped JS (app, React, Motion). Lesson content (about 110 KB) is a separate chunk, fetched once the browser is idle or a lesson opens.
- Editors first show a light, highlighted copy of the code. The Monaco editor (about 720 KB gzipped) downloads when you click, tap or tab into one (or hover it, to get a head start), and then opens with the cursor where you clicked. Anything typed while it downloads goes straight into the code, so no keystrokes are lost. Pyodide loads only when a page shows an editor.

## Offline

`src/sw/sw.js` is built into `dist/sw.js` by a small plugin in `vite.config.ts`. That plugin stamps in a build id and the Pyodide version. The service worker is only registered in production builds, and caches three things:

- **Pages:** fetched from the network first, so a deploy shows up straight away. With no connection, the cached app shell is served.
- **`/assets/*`:** cache first. Their names are hashed, so they never change. The app preloads every page when idle, so one visit fills this cache. The last two builds are kept, so an open tab from the previous build can still load its chunks.
- **Pyodide** (about 12 MB from jsDelivr): cache first, and kept across app updates until the Pyodide version changes.

New deploys: `src/lib/updates.ts` registers the worker and asks for a new `sw.js` every 30 minutes and when the tab comes back (at most every 5 minutes). When a new worker takes over a tab that was already running, a "new version is ready" toast (`UpdateToast`) offers a reload.

## Your data

Progress, snippets and settings live only in your browser's `localStorage`: no account, no server. At the bottom of the Progress page, "Download backup" saves all of it as a `.json` file and "Restore…" loads one back (in this or another browser). "Reset progress" clears it.

## Credits

- **DSA track:** follows [Striver's A2Z DSA Sheet](https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/) by Raj Vikramaditya (Striver) and takeuforward.org: its steps, topics and problem order. Problem statements, hints and solutions in PyPath are written from scratch.
- **Problem links, difficulty and tier:** from [geckguy/striver-a2z-sheet](https://github.com/geckguy/striver-a2z-sheet) (MIT), an open tracker built from takeuforward's own sheet data.
- Runs on Pyodide, Monaco Editor, React, Motion, Zustand, Tailwind CSS and Vite.

PyPath is independent and not affiliated with takeuforward, LeetCode or GeeksforGeeks. The same credits are on the in-app About page (`/about`).
