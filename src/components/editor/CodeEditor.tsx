import { lazy, Suspense, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { cn } from "@/lib/cn";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { Icon } from "@/components/ui/Icon";
import { GUTTER, LINE_HEIGHT, PADDING, StaticCode } from "./StaticCode";
import { useRegisterEditor } from "./skipToEditor";

/** Monaco is big (~700 KB gzipped), so it downloads the first time someone clicks into an editor. */
let monacoLoaded = false;
let monacoPromise: Promise<typeof import("./MonacoEditor")> | null = null;
const loadMonaco = () => {
  monacoPromise ??= import("./MonacoEditor").then(
    (m) => {
      monacoLoaded = true;
      return m;
    },
    (e) => {
      monacoPromise = null; // let "Try again" download it afresh
      throw e;
    },
  );
  return monacoPromise;
};
// Recreated on "Try again", because React.lazy remembers a failed download for good.
let MonacoEditor = lazy(loadMonaco);

export interface CodeEditorProps {
  value: string;
  onChange?: (v: string) => void;
  /** Ctrl/Cmd+Enter */
  onRun?: () => void;
  /** Ctrl/Cmd+Shift+Enter */
  onCheck?: () => void;
  error?: { line?: number | null; message: string } | null;
  highlightLine?: number | null;
  readOnly?: boolean;
  minLines?: number;
  maxLines?: number;
  ariaLabel?: string;
  autoFocus?: boolean;
  /** Where to put the cursor when the editor opens from a click on the light view. */
  initialPosition?: { lineNumber: number; column: number };
}

/** Plain-text stand-in shown while Monaco downloads, laid out like the real editor so nothing jumps. */
function EditorFallback({ value, minLines = 6, maxLines = 28, loading = true }: Pick<CodeEditorProps, "value" | "minLines" | "maxLines"> & { loading?: boolean }) {
  return (
    <div className="relative" aria-busy={loading}>
      <StaticCode code={value} minLines={minLines} maxLines={maxLines} />
      {loading && <div className="pp-shimmer pointer-events-none absolute inset-0" />}
    </div>
  );
}

/** The editor's files didn't download: keep the code visible and offer a retry. */
function EditorFailed({ value, minLines, maxLines, onRetry }: Pick<CodeEditorProps, "value" | "minLines" | "maxLines"> & { onRetry: () => void }) {
  return (
    <div>
      <div role="alert" className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-line bg-surface-2 px-4 py-2.5 text-sm">
        <Icon name="info" size={16} className="shrink-0 text-accent" />
        <span className="min-w-0 flex-1 text-ink-2">The editor couldn't load. Check your internet connection.</span>
        <button
          type="button"
          onClick={onRetry}
          className="rounded-lg border border-line-2 px-3 py-1 font-medium text-ink transition-colors hover:border-primary-2/60 hover:bg-surface"
        >
          Try again
        </button>
      </div>
      <EditorFallback value={value} minLines={minLines} maxLines={maxLines} loading={false} />
    </div>
  );
}

type Pos = { lineNumber: number; column: number };

const PAIRS: Record<string, string> = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'" };
/** Monaco only auto-closes when the next character is one of these (or the line ends). */
const CLOSE_BEFORE = new Set(";:.,=}])> \t".split(""));
// The same rules as the Monaco setup (monacoSetup.ts).
const OPENS_BLOCK = /^\s*(?:async\s+)?(?:def|class|for|if|elif|else|while|try|with|finally|except|match|case)\b.*:\s*(?:#.*)?$/;
const ENDS_BLOCK = /^\s*(?:pass|break|continue|(?:return|raise)(?:\s+[^([{#]*)?)\s*(?:#.*)?$/;
const DEDENTS = /^\s*(?:elif|else|except|finally)\b.*:\s*(?:#.*)?$/;

/**
 * Type into code held as text (before Monaco is ready): one key at a time, returning the new text and
 * caret. Behaves like the editor for the basics: bracket and quote pairs, typing over a closer,
 * deleting an empty pair, Tab, and Python's indent rules.
 */
function typeKey(value: string, at: Pos, key: string): { value: string; at: Pos } | null {
  const lines = value.split("\n");
  const ln = Math.min(Math.max(at.lineNumber, 1), lines.length);
  const line = lines[ln - 1];
  const col = Math.min(Math.max(at.column, 1), line.length + 1);
  const before = line.slice(0, col - 1);
  const after = line.slice(col - 1);
  const put = (text: string, column: number, lineNumber = ln) => {
    lines[ln - 1] = text;
    return { value: lines.join("\n"), at: { lineNumber, column } };
  };
  if (key === "Enter") {
    const own = /^\s*/.exec(line)?.[0] ?? "";
    let indent = own;
    if (OPENS_BLOCK.test(before)) indent += "    ";
    else if (ENDS_BLOCK.test(before)) indent = indent.slice(0, Math.max(0, indent.length - 4));
    // Enter between a pair, e.g. f(|): the closer goes on its own line below.
    const between = before.length > 0 && PAIRS[before[before.length - 1]] === after[0] && "([{".includes(before[before.length - 1]);
    if (between) {
      lines.splice(ln - 1, 1, before, own + "    ", own + after);
      return { value: lines.join("\n"), at: { lineNumber: ln + 1, column: own.length + 5 } };
    }
    lines.splice(ln - 1, 1, before, indent + after.trimStart());
    return { value: lines.join("\n"), at: { lineNumber: ln + 1, column: indent.length + 1 } };
  }
  if (key === "Tab") {
    const spaces = 4 - ((col - 1) % 4);
    return put(before + " ".repeat(spaces) + after, col + spaces);
  }
  if (key === "Backspace") {
    if (col > 1) {
      const prev = before[before.length - 1];
      if (PAIRS[prev] && after[0] === PAIRS[prev]) return put(before.slice(0, -1) + after.slice(1), col - 1);
      // In leading spaces, step back a whole indent level.
      if (/^ +$/.test(before)) {
        const drop = ((before.length - 1) % 4) + 1;
        return put(before.slice(0, -drop) + after, col - drop);
      }
      return put(before.slice(0, -1) + after, col - 1);
    }
    if (ln === 1) return null;
    const prevLen = lines[ln - 2].length;
    lines.splice(ln - 2, 2, lines[ln - 2] + line);
    return { value: lines.join("\n"), at: { lineNumber: ln - 1, column: prevLen + 1 } };
  }
  if (key.length !== 1) return null;
  // Type over a closer that's already there.
  if (")]}\"'".includes(key) && after[0] === key) return put(line, col + 1);
  const closer = PAIRS[key];
  const canClose = after === "" || CLOSE_BEFORE.has(after[0]);
  if (closer && canClose && (key === closer ? !/[\w"']$/.test(before) && !inString(before) : true)) {
    return put(before + key + closer + after, col + 1);
  }
  const typed = before + key;
  // Typing the ":" of else/elif/except/finally lines it up one level out from the code above (as Monaco does).
  if (key === ":" && DEDENTS.test(typed + after)) {
    const above = lines.slice(0, ln - 1).reverse().find((l) => l.trim() !== "");
    if (above !== undefined) {
      const aboveIndent = /^\s*/.exec(above)![0].length;
      const target = Math.max(0, OPENS_BLOCK.test(above) ? aboveIndent : aboveIndent - 4);
      const own = /^\s*/.exec(typed)![0].length;
      if (target < own) return put(" ".repeat(target) + typed.trimStart() + after, col + 1 - (own - target));
    }
  }
  return put(typed + after, col + 1);
}

/** Is the end of this text inside a string literal? (Good enough for one line of code.) */
function inString(text: string) {
  let q: string | null = null;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === "\\") i++;
      else if (c === q) q = null;
    } else if (c === "#") return false;
    else if (c === '"' || c === "'") q = c;
  }
  return q !== null;
}

/**
 * The light editor: highlighted code that looks like the real one. Clicking, tapping or typing into
 * it starts the Monaco download; until Monaco is ready, what you type goes straight into the code
 * (a caret shows where), so nothing is lost. Ctrl+Enter still runs the code.
 */
function LightEditor({
  props,
  caret,
  loading,
  onOpen,
  onCaret,
}: {
  props: CodeEditorProps;
  caret: Pos | null;
  loading: boolean;
  onOpen: (pos: Pos) => void;
  onCaret: (pos: Pos) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const lines = props.value.split("\n");
  const end = (): Pos => ({ lineNumber: lines.length, column: lines[lines.length - 1].length + 1 });
  function posFrom(e: PointerEvent): Pos {
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const lineNumber = Math.max(1, Math.min(lines.length, Math.floor((e.clientY - r.top + el.scrollTop - PADDING) / LINE_HEIGHT) + 1));
    const ch = parseFloat(getComputedStyle(el).fontSize) * 0.6;
    const column = Math.max(1, Math.round((e.clientX - r.left - GUTTER + el.scrollLeft) / ch) + 1);
    return { lineNumber, column: Math.min(column, (lines[lineNumber - 1]?.length ?? 0) + 1) };
  }
  function onKey(e: KeyboardEvent) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      if (e.shiftKey) props.onCheck?.();
      else props.onRun?.();
      return;
    }
    if (props.readOnly || e.ctrlKey || e.metaKey || e.altKey) return;
    // Tab types an indent once you're editing (as in the editor); before that it moves focus as usual.
    const typing = e.key === "Enter" || e.key === "Backspace" || e.key.length === 1 || (e.key === "Tab" && !!caret && !e.shiftKey);
    if (!typing) return;
    e.preventDefault();
    const at = caret ?? end();
    // A plain Enter on a closed editor just opens it (the keyboard way in); anything else is typed.
    if (!caret && e.key === "Enter") return onOpen(at);
    const r = typeKey(props.value, at, e.key);
    if (r) props.onChange?.(r.value);
    const next = r?.at ?? at;
    if (caret) onCaret(next);
    else onOpen(next);
  }
  const readOnly = props.readOnly;
  return (
    <div
      ref={ref}
      role="textbox"
      data-code-editor={readOnly ? undefined : ""}
      aria-multiline="true"
      aria-readonly={readOnly || undefined}
      aria-busy={loading || undefined}
      aria-label={`${props.ariaLabel ?? "Python code editor"}${readOnly ? "" : ". Press Enter to edit"}`}
      tabIndex={0}
      onPointerEnter={readOnly ? undefined : () => void loadMonaco().catch(() => {})}
      onPointerDown={readOnly ? undefined : (e) => e.button === 0 && (caret ? onCaret(posFrom(e)) : onOpen(posFrom(e)))}
      onKeyDown={onKey}
      className={cn(
        "relative",
        readOnly ? "outline-none" : "cursor-text outline-none focus-visible:ring-2 focus-visible:ring-primary-2/60 focus-visible:ring-inset",
      )}
    >
      <StaticCode
        code={props.value}
        minLines={props.minLines ?? 6}
        maxLines={props.maxLines ?? 28}
        highlightLine={props.highlightLine}
        errorLine={props.error?.line}
        caret={caret}
        title={props.error?.message}
      />
      {loading && <div className="pp-shimmer pointer-events-none absolute inset-0" />}
    </div>
  );
}

type Phase = "light" | "loading" | "monaco";

export function CodeEditor(props: CodeEditorProps) {
  const [attempt, setAttempt] = useState(0);
  const [phase, setPhase] = useState<Phase>(() => (monacoLoaded || props.autoFocus ? "monaco" : "light"));
  // Where the caret is while Monaco loads; Monaco opens with its cursor there.
  const [caret, setCaret] = useState<Pos | null>(null);
  // Opened by the learner (click, tap, typing), so Monaco takes the focus once it's ready.
  const [focus, setFocus] = useState(false);
  const [failed, setFailed] = useState(false);
  useRegisterEditor(!props.readOnly);

  // Fetch the full editor once the page has settled, so it's usually ready before the first click.
  // (Skipped when the browser asks to save data; then it loads on first use, as before.)
  useEffect(() => {
    if (props.readOnly || monacoLoaded) return;
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const fetchIt = () => void loadMonaco().catch(() => {});
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (h: number) => void };
    let idle = 0;
    const t = setTimeout(() => {
      if (w.requestIdleCallback) idle = w.requestIdleCallback(fetchIt, { timeout: 3000 });
      else fetchIt();
    }, 1500);
    return () => {
      clearTimeout(t);
      if (idle) w.cancelIdleCallback?.(idle);
    };
  }, [props.readOnly]);

  function open(pos: Pos) {
    setCaret(pos);
    setFocus(true);
    setPhase("loading");
    loadMonaco().then(
      () => setPhase("monaco"),
      () => setFailed(true),
    );
  }

  const retry = () => {
    MonacoEditor = lazy(loadMonaco);
    setFailed(false);
    setAttempt((a) => a + 1);
    if (phase === "loading") open(caret ?? { lineNumber: 1, column: 1 });
  };
  const failure = <EditorFailed value={props.value} minLines={props.minLines} maxLines={props.maxLines} onRetry={retry} />;

  if (failed) return failure;
  if (phase !== "monaco" || (props.readOnly && !monacoLoaded)) {
    return <LightEditor props={props} caret={phase === "loading" ? caret : null} loading={phase === "loading"} onOpen={open} onCaret={setCaret} />;
  }
  return (
    <ErrorBoundary resetKey={attempt} fallback={() => failure}>
      <Suspense fallback={<EditorFallback value={props.value} minLines={props.minLines} maxLines={props.maxLines} />}>
        <MonacoEditor {...props} autoFocus={props.autoFocus || focus} initialPosition={caret ?? undefined} />
      </Suspense>
    </ErrorBoundary>
  );
}
