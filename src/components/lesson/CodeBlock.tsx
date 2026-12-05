import { useMemo } from "react";
import { highlightPython } from "@/lib/highlight";
import { cn } from "@/lib/cn";

/** Read-only, syntax-highlighted Python. */
export function CodeBlock({
  code,
  className,
  tone,
  label,
}: {
  code: string;
  className?: string;
  tone?: "good" | "bad";
  label?: string;
}) {
  const tokens = useMemo(() => highlightPython(code.replace(/\n+$/, "")), [code]);
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border bg-code",
        tone === "bad" ? "border-danger/30" : tone === "good" ? "border-success/30" : "border-line",
        className,
      )}
    >
      {label && (
        <div
          className={cn(
            "border-b px-3 py-1.5 text-[11px] font-semibold tracking-wider uppercase",
            tone === "bad"
              ? "border-danger/20 text-danger"
              : tone === "good"
                ? "border-success/20 text-success"
                : "border-line text-muted",
          )}
        >
          {label}
        </div>
      )}
      <pre className="overflow-x-auto px-4 py-3 font-mono text-[13px] leading-[1.7]">
        <code>
          {tokens.map((t, i) =>
            t.cls ? (
              <span key={i} className={t.cls}>
                {t.text}
              </span>
            ) : (
              t.text
            ),
          )}
        </code>
      </pre>
    </div>
  );
}
