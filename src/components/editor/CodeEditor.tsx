import { lazy, Suspense, useState } from "react";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { Icon } from "@/components/ui/Icon";

const loadMonaco = () => import("./MonacoEditor");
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
}

/** Plain-text stand-in shown while Monaco downloads, laid out like the real editor so nothing jumps. */
function EditorFallback({
  value,
  minLines = 6,
  loading = true,
}: Pick<CodeEditorProps, "value" | "minLines"> & { loading?: boolean }) {
  const lines = value.split("\n");
  const count = Math.max(lines.length, minLines);
  return (
    <div className="relative overflow-hidden bg-code py-[14px] font-mono text-[14px] leading-[22px]" aria-busy={loading}>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="flex whitespace-pre">
          <span className="w-[42px] shrink-0 pr-[10px] text-right text-muted/50 select-none">{i + 1}</span>
          <span className="pl-[10px] text-ink-2">{lines[i] ?? ""}</span>
        </div>
      ))}
      {loading && <div className="pp-shimmer absolute inset-0" />}
    </div>
  );
}

/** The editor's files didn't download: keep the code visible and offer a retry. */
function EditorFailed({ value, minLines, onRetry }: Pick<CodeEditorProps, "value" | "minLines"> & { onRetry: () => void }) {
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
      <EditorFallback value={value} minLines={minLines} loading={false} />
    </div>
  );
}

export function CodeEditor(props: CodeEditorProps) {
  const [attempt, setAttempt] = useState(0);
  return (
    <ErrorBoundary
      resetKey={attempt}
      fallback={() => (
        <EditorFailed
          value={props.value}
          minLines={props.minLines}
          onRetry={() => {
            MonacoEditor = lazy(loadMonaco);
            setAttempt((a) => a + 1);
          }}
        />
      )}
    >
      <Suspense fallback={<EditorFallback value={props.value} minLines={props.minLines} />}>
        <MonacoEditor {...props} />
      </Suspense>
    </ErrorBoundary>
  );
}
