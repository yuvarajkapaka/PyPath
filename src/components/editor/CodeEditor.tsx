import { lazy, Suspense, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { Icon } from "@/components/ui/Icon";
import { LINE_HEIGHT, PADDING, StaticCode } from "./StaticCode";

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

/**
 * The light editor: highlighted code that looks like the real one. Clicking, tapping or tabbing
 * into it opens Monaco with the cursor where you clicked. Ctrl+Enter still runs the code.
 */
function LightEditor({ props, onOpen }: { props: CodeEditorProps; onOpen: (pos?: CodeEditorProps["initialPosition"]) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const lines = props.value.split("\n");
  function posFrom(e: PointerEvent) {
    const r = ref.current!.getBoundingClientRect();
    const lineNumber = Math.max(1, Math.min(lines.length, Math.floor((e.clientY - r.top + ref.current!.scrollTop - PADDING) / LINE_HEIGHT) + 1));
    const column = Math.max(1, Math.round((e.clientX - r.left - 52) / 8.43) + 1);
    return { lineNumber, column: Math.min(column, (lines[lineNumber - 1]?.length ?? 0) + 1) };
  }
  function onKey(e: KeyboardEvent) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      if (e.shiftKey) props.onCheck?.();
      else props.onRun?.();
    } else if (e.key === "Enter" || (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey)) {
      e.preventDefault();
      onOpen();
    }
  }
  const readOnly = props.readOnly;
  return (
    <div
      ref={ref}
      role="textbox"
      aria-multiline="true"
      aria-readonly={readOnly || undefined}
      aria-label={`${props.ariaLabel ?? "Python code editor"}${readOnly ? "" : ". Press Enter to edit"}`}
      tabIndex={0}
      onPointerEnter={readOnly ? undefined : () => void loadMonaco().catch(() => {})}
      onPointerDown={readOnly ? undefined : (e) => e.button === 0 && onOpen(posFrom(e))}
      onKeyDown={onKey}
      className={readOnly ? "outline-none" : "cursor-text outline-none focus-visible:ring-2 focus-visible:ring-primary-2/60 focus-visible:ring-inset"}
    >
      <StaticCode
        code={props.value}
        minLines={props.minLines ?? 6}
        maxLines={props.maxLines ?? 28}
        highlightLine={props.highlightLine}
        errorLine={props.error?.line}
        title={props.error?.message}
      />
    </div>
  );
}

export function CodeEditor(props: CodeEditorProps) {
  const [attempt, setAttempt] = useState(0);
  // `focus`: opened by the learner (click, tap, Tab + Enter), so the editor takes the focus once it's ready.
  const [open, setOpen] = useState<{ pos?: CodeEditorProps["initialPosition"]; focus?: boolean } | null>(() =>
    monacoLoaded || props.autoFocus ? {} : null,
  );
  if (!open || (props.readOnly && !monacoLoaded)) {
    return <LightEditor props={props} onOpen={(pos) => setOpen({ pos, focus: true })} />;
  }
  return (
    <ErrorBoundary
      resetKey={attempt}
      fallback={() => (
        <EditorFailed
          value={props.value}
          minLines={props.minLines}
          maxLines={props.maxLines}
          onRetry={() => {
            MonacoEditor = lazy(loadMonaco);
            setAttempt((a) => a + 1);
          }}
        />
      )}
    >
      <Suspense fallback={<EditorFallback value={props.value} minLines={props.minLines} maxLines={props.maxLines} />}>
        <MonacoEditor {...props} autoFocus={props.autoFocus || open.focus} initialPosition={open.pos} />
      </Suspense>
    </ErrorBoundary>
  );
}
