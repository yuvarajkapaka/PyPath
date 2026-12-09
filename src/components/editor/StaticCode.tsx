import { useEffect, useMemo, useRef, type HTMLAttributes } from "react";
import { highlightPython, type Token } from "@/lib/highlight";
import { cn } from "@/lib/cn";

/** Same metrics as the Monaco editor (MonacoEditor.tsx), so swapping one for the other doesn't move anything. */
export const LINE_HEIGHT = 22;
export const PADDING = 14;
/** Where the code text starts: Monaco's line numbers (3 characters, 25px) plus its 10px decoration lane. */
export const GUTTER = 35;

/** Highlighted tokens, split into lines (a token that spans lines, like a """docstring""", is cut at each newline). */
export function tokenLines(code: string): Token[][] {
  const lines: Token[][] = [[]];
  for (const t of highlightPython(code)) {
    const parts = t.text.split("\n");
    parts.forEach((p, i) => {
      if (i > 0) lines.push([]);
      if (p) lines[lines.length - 1].push({ text: p, cls: t.cls });
    });
  }
  return lines;
}

/**
 * Python with line numbers, laid out exactly like the editor. Marks the line about to run (Visualize)
 * or the line with an error. Used before Monaco loads, and to follow a solution as it runs.
 */
export function StaticCode({
  code,
  minLines = 1,
  maxLines,
  highlightLine,
  errorLine,
  caret,
  className,
  ...rest
}: {
  code: string;
  minLines?: number;
  maxLines?: number;
  highlightLine?: number | null;
  errorLine?: number | null;
  /** A text caret (while the light editor takes typing before Monaco is ready). */
  caret?: { lineNumber: number; column: number } | null;
  className?: string;
} & HTMLAttributes<HTMLDivElement>) {
  const lines = useMemo(() => tokenLines(code), [code]);
  const ref = useRef<HTMLDivElement>(null);
  // When the code scrolls by itself (maxLines), keep the marked line in view, a little off the edges.
  useEffect(() => {
    const el = ref.current;
    const n = errorLine ?? highlightLine;
    if (!el || !n || el.scrollHeight <= el.clientHeight) return;
    const top = PADDING + (n - 1) * LINE_HEIGHT;
    if (top < el.scrollTop + LINE_HEIGHT || top + LINE_HEIGHT * 2 > el.scrollTop + el.clientHeight)
      el.scrollTo({ top: Math.max(0, top - el.clientHeight / 3), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [highlightLine, errorLine]);
  const count = Math.max(lines.length, minLines);
  const shown = maxLines ? Math.min(count, maxLines) : count;
  return (
    <div
      {...rest}
      ref={ref}
      className={cn("relative overflow-auto bg-code font-mono text-[14px]", className)}
      style={{ maxHeight: maxLines ? shown * LINE_HEIGHT + PADDING * 2 : undefined, paddingBlock: PADDING, lineHeight: `${LINE_HEIGHT}px`, fontVariantLigatures: "none", ...rest.style }}
    >
      {Array.from({ length: count }, (_, i) => {
        const n = i + 1;
        const err = errorLine === n;
        const step = !err && highlightLine === n;
        return (
          <div key={i} className={cn("relative flex min-w-fit whitespace-pre", err && "pp-error-line", step && "pp-step-line")} aria-current={step ? "step" : undefined}>
            <span className="w-[25px] shrink-0 text-right text-muted/50 select-none">{n}</span>
            {step && <span aria-hidden="true" className="absolute top-0 bottom-0 left-[29px] w-[3px] rounded-sm bg-accent" />}
            {caret?.lineNumber === n && (
              <span
                aria-hidden="true"
                className="absolute top-[3px] bottom-[3px] w-[2px] bg-ink motion-safe:animate-pulse"
                style={{ left: `calc(${GUTTER}px + ${caret.column - 1}ch)` }}
              />
            )}
            <span className="pr-4 pl-[10px] text-ink">
              {(lines[i] ?? []).map((t, j) =>
                t.cls ? (
                  <span key={j} className={t.cls}>
                    {t.text}
                  </span>
                ) : (
                  t.text
                ),
              )}
            </span>
          </div>
        );
      })}
    </div>
  );
}
