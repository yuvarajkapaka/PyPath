import type { TraceValue } from "@/python/protocol";
import { cn } from "@/lib/cn";

const SIMPLE_CLASS: Record<string, string> = {
  int: "tok-number",
  float: "tok-number",
  complex: "tok-number",
  str: "tok-string",
  bool: "tok-keyword",
  NoneType: "tok-keyword",
};

/** Stable text for comparing two snapshots (to spot what changed). */
export function valueKey(v: TraceValue | undefined): string {
  return v ? JSON.stringify(v) : "";
}

/** Short, readable label for the type, as a beginner would say it. */
export function typeLabel(v: TraceValue): string {
  if (v.obj) return v.t;
  if (v.t === "type") return "class";
  return v.t;
}

/**
 * A Python value drawn as boxes: numbers and text inline, lists as a row of numbered cells,
 * dictionaries and objects as key → value rows.
 */
export function ValueView({ v, compact = false }: { v: TraceValue; compact?: boolean }) {
  // Containers
  if (v.items) {
    const indexed = v.t === "list" || v.t === "tuple";
    const [open, close] = v.t === "list" ? ["[", "]"] : v.t === "tuple" ? ["(", ")"] : ["{", "}"];
    if (v.items.length === 0) {
      return <span className="font-mono text-muted">{v.t === "set" ? "set()" : open + close}</span>;
    }
    return (
      <span className="inline-flex max-w-full flex-wrap items-end gap-1 align-middle">
        {v.items.map((item, i) => (
          <span key={i} className="inline-flex flex-col items-center">
            {indexed && !compact && <span className="font-mono text-[9px] leading-none text-muted">{i}</span>}
            <span
              className={cn(
                "inline-flex min-h-7 min-w-7 items-center justify-center border border-[color-mix(in_oklab,var(--k-row,var(--line-2))_45%,var(--line-2))] bg-[color-mix(in_oklab,var(--k-row,transparent)_9%,var(--elev))] px-1.5 font-mono text-[12.5px] shadow-[0_3px_8px_-6px_var(--k-row,transparent)]",
                v.t === "set" ? "rounded-full" : v.t === "tuple" ? "rounded-md" : "rounded-[5px]",
              )}
            >
              <ValueView v={item} compact />
            </span>
          </span>
        ))}
        {!!v.more && <span className="px-1 font-mono text-xs text-muted">+{v.more} more</span>}
      </span>
    );
  }
  if (v.pairs) {
    if (v.pairs.length === 0) return <span className="font-mono text-muted">{v.obj ? `${v.t}()` : "{}"}</span>;
    return (
      <span className="inline-grid max-w-full grid-cols-[auto_minmax(0,1fr)] gap-x-2 gap-y-1 rounded-lg border border-[color-mix(in_oklab,var(--k-table,var(--line-2))_40%,var(--line-2))] bg-[color-mix(in_oklab,var(--k-table,transparent)_7%,var(--elev))] p-1.5 align-middle">
        {v.pairs.map(([k, val], i) => (
          <span key={i} className="contents">
            <span className={cn("font-mono text-[12.5px]", v.obj ? "font-semibold text-[var(--k-table,var(--ink-2))]" : "")}>
              {v.obj ? (k.r ?? "").replace(/^'|'$/g, "") : <ValueView v={k} compact />}
            </span>
            <span className="min-w-0 font-mono text-[12.5px]">
              <span className="mr-1 text-muted">{v.obj ? "=" : ":"}</span>
              <ValueView v={val} compact />
            </span>
          </span>
        ))}
        {!!v.more && <span className="col-span-2 font-mono text-xs text-muted">+{v.more} more</span>}
      </span>
    );
  }
  // Functions and classes
  if (v.t === "function" || v.t === "builtin_function_or_method") {
    return (
      <span className="inline-flex items-center gap-1 rounded-md border border-line px-1.5 py-0.5 font-mono text-xs text-ink-2">
        <span className="tok-keyword">def</span> {v.r}()
      </span>
    );
  }
  if (v.t === "type") {
    return (
      <span className="inline-flex items-center gap-1 rounded-md border border-line px-1.5 py-0.5 font-mono text-xs text-ink-2">
        <span className="tok-keyword">class</span> {v.r}
      </span>
    );
  }
  // Simple values
  return <span className={cn("font-mono text-[13px] break-all", SIMPLE_CLASS[v.t] ?? "text-ink")}>{v.r}</span>;
}
