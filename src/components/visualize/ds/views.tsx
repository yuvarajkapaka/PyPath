import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { DsStruct } from "@/python/protocol";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { bouncy, Ping } from "@/components/visual/fx";

type Of<K extends DsStruct["k"]> = Extract<DsStruct, { k: K }>;

/** A pointer under an array cell: a little triangle and the name in its colour. */
export function PtrPin({ name }: { name: string }) {
  return (
    <span className={cn("flex flex-col items-center border-0 bg-transparent", ptrTone(name).split(" ")[0])}>
      <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true">
        <path d="M5 0 10 6H0Z" fill="currentColor" />
      </svg>
      <span className={cn("rounded-full border px-1.5 font-mono text-[10.5px] leading-4 font-bold", ptrTone(name))}>{name}</span>
    </span>
  );
}

/** Colour for a pointer name: left-ish pointers violet, right-ish amber, middle green. */
export function ptrTone(name: string): string {
  if (["lo", "low", "left", "l", "start", "slow", "i", "p", "read", "top", "row"].includes(name)) return "text-dsa border-dsa bg-dsa/12";
  if (["hi", "high", "right", "r", "end", "fast", "j", "q", "write", "bottom", "col"].includes(name)) return "text-accent-ink border-accent bg-accent/15";
  if (["mid", "k", "pivot", "pos", "neg", "idx"].includes(name)) return "text-success border-success bg-success/12";
  return "text-ink-2 border-line-2 bg-surface-2";
}

const RANGE_PAIRS: [string, string, "search" | "window"][] = [
  ["lo", "hi", "search"],
  ["low", "high", "search"],
  ["left", "right", "window"],
  ["l", "r", "window"],
  ["start", "end", "window"],
];

function rangeOf(ptr: Record<string, number>) {
  for (const [a, b, kind] of RANGE_PAIRS) {
    if (a in ptr && b in ptr) return { from: ptr[a], to: ptr[b], kind: "mid" in ptr ? "search" : kind };
  }
  return null;
}

const CELL = 40;

/** A list as boxes (or bars) with pointer arrows, a binary-search range or a sliding-window band. */
export function ArrayView({ s, prev, bars, uid }: { s: Of<"array">; prev?: Of<"array">; bars: boolean; uid: string }) {
  const n = s.items.length;
  const range = rangeOf(s.ptr);
  const byIndex = new Map<number, string[]>();
  for (const [name, i] of Object.entries(s.ptr)) byIndex.set(i, [...(byIndex.get(i) ?? []), name]);
  const slots = Math.max(n, ...Object.values(s.ptr).map((i) => i + 1), 1);
  const lo = range ? Math.min(range.from, range.to) : 0;
  const hi = range ? Math.max(range.from, range.to) : 0;
  const inRange = (i: number) => !range || (i >= lo && i <= hi);
  const nums = s.nums;
  const min = nums ? Math.min(0, ...nums) : 0;
  const max = nums ? Math.max(1, ...nums) : 1;

  return (
    <div className="overflow-x-auto pb-1">
      <div className="relative inline-block min-w-full px-1 pt-1" style={{ width: slots * CELL + 8 }}>
        {range && range.kind === "window" && hi >= lo && (
          <motion.div
            className="absolute top-0 rounded-lg border border-dsa/50 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--dsa)_16%,transparent),color-mix(in_oklab,var(--dsa)_4%,transparent))] shadow-[0_0_18px_-6px_var(--dsa)]"
            style={{ height: bars ? 104 : 46 }}
            animate={{ left: 4 + Math.max(0, lo) * CELL - 2, width: (Math.min(hi, slots - 1) - Math.max(0, lo) + 1) * CELL + 4 }}
            transition={spring}
            aria-hidden
          />
        )}
        <div className="relative flex" role="list" aria-label={`${s.name}: ${s.len} items`}>
          {Array.from({ length: slots }, (_, i) => {
            const real = i < n;
            const changed = real && prev && prev.items.length === s.items.length && prev.items[i] !== s.items[i];
            const isMid = s.ptr.mid === i;
            const dim = range?.kind === "search" && !inRange(i);
            const h = nums && real ? 12 + ((nums[i] - min) / (max - min || 1)) * 84 : 0;
            return (
              <div key={i} role="listitem" className="flex flex-col items-center" style={{ width: CELL }}>
                {bars && nums ? (
                  <div className="flex h-24 items-end">
                    <motion.div
                      className={cn(
                        "w-7 rounded-t-md transition-colors duration-300",
                        isMid
                          ? "bg-[linear-gradient(to_top,var(--success),color-mix(in_oklab,var(--success)_55%,white))]"
                          : changed
                            ? "bg-[linear-gradient(to_top,var(--accent),color-mix(in_oklab,var(--accent)_55%,white))]"
                            : dim
                              ? "bg-line-2"
                              : "bg-[linear-gradient(to_top,var(--dsa),var(--dsa-2))]",
                      )}
                      animate={{ height: real ? h : 0 }}
                      transition={spring}
                    />
                  </div>
                ) : null}
                <motion.div
                  className={cn(
                    "relative mt-1 grid h-9 w-[36px] place-items-center rounded-lg border font-mono text-[13px] font-semibold transition-[background,border-color,opacity] duration-300",
                    !real
                      ? "border-dashed border-line text-muted"
                      : isMid
                        ? "border-success bg-[linear-gradient(160deg,color-mix(in_oklab,var(--success)_30%,transparent),color-mix(in_oklab,var(--success)_10%,transparent))] text-ink shadow-[0_6px_16px_-8px_var(--success)]"
                        : changed
                          ? "border-accent bg-[linear-gradient(160deg,color-mix(in_oklab,var(--accent)_32%,transparent),color-mix(in_oklab,var(--accent)_10%,transparent))] text-ink shadow-[0_6px_16px_-8px_var(--accent)]"
                          : dim
                            ? "border-line bg-surface text-muted opacity-45"
                            : "border-line-2 bg-code text-ink",
                  )}
                  animate={changed ? { scale: [1, 1.16, 1], y: [0, -4, 0] } : { scale: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  {real ? s.items[i] : ""}
                  {changed && <Ping sig={`${i}:${s.items[i]}`} color="var(--accent)" />}
                </motion.div>
                <span className={cn("mt-0.5 font-mono text-[10px]", isMid ? "font-bold text-success" : "text-muted")}>{i}</span>
                <div className="flex min-h-5 flex-col items-center gap-0.5">
                  {(byIndex.get(i) ?? []).map((name) => (
                    <motion.span key={name} layoutId={`${uid}-${s.name}-ptr-${name}`} transition={bouncy}>
                      <PtrPin name={name} />
                    </motion.span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {s.len > n && <p className="mt-1 text-xs text-muted">Showing the first {n} of {s.len} items.</p>}
      {range && (
        <p className="mt-1 text-xs text-muted">
          {range.kind === "search"
            ? hi < lo
              ? "The search range is empty, so the search stops."
              : `Still in play: indexes ${lo} to ${hi}. Greyed-out items have been ruled out.`
            : `The window covers indexes ${lo} to ${hi}.`}
        </p>
      )}
    </div>
  );
}

/** A matrix or DP table. The cell written this step glows; in DP tables, arrows show the usual inputs (up and left). */
export function GridView({ s, prev }: { s: Of<"grid">; prev?: Of<"grid"> }) {
  const W = 40;
  const H = 32;
  const changed: [number, number][] = [];
  s.rows.forEach((row, r) =>
    row.forEach((v, c) => {
      if (prev && prev.rows[r] && prev.rows[r][c] !== undefined && prev.rows[r][c] !== v) changed.push([r, c]);
    }),
  );
  const focus = changed.length === 1 ? changed[0] : s.cell;
  const cols = Math.max(...s.rows.map((r) => r.length), 0);
  const deps: [number, number][] =
    s.dp && focus
      ? (
          [
            [focus[0] - 1, focus[1]],
            [focus[0], focus[1] - 1],
            [focus[0] - 1, focus[1] - 1],
          ] as [number, number][]
        ).filter(([r, c]) => r >= 0 && c >= 0 && r < s.rows.length && c < (s.rows[r]?.length ?? 0))
      : [];
  return (
    <div className="overflow-x-auto pb-1">
      <div className="inline-flex flex-col">
        <div className="flex pl-7">
          {Array.from({ length: cols }, (_, c) => (
            <span key={c} className="text-center font-mono text-[10px] text-muted" style={{ width: W }}>
              {c}
            </span>
          ))}
        </div>
        <div className="flex">
          <div className="flex w-7 flex-col">
            {s.rows.map((_, r) => (
              <span key={r} className="grid place-items-center font-mono text-[10px] text-muted" style={{ height: H }}>
                {r}
              </span>
            ))}
          </div>
          <div className="relative" style={{ width: cols * W, height: s.rows.length * H }}>
            {s.rows.map((row, r) =>
              row.map((v, c) => {
                const isFocus = focus && focus[0] === r && focus[1] === c;
                const isChanged = changed.some(([a, b]) => a === r && b === c);
                const isDep = deps.some(([a, b]) => a === r && b === c);
                return (
                  <motion.div
                    key={`${r}-${c}`}
                    className={cn(
                      "absolute grid place-items-center border font-mono text-[12.5px] transition-[background,border-color] duration-300",
                      isFocus
                        ? "z-10 border-dsa bg-[linear-gradient(160deg,color-mix(in_oklab,var(--dsa)_34%,transparent),color-mix(in_oklab,var(--dsa)_12%,transparent))] font-semibold text-ink shadow-[0_0_0_3px_color-mix(in_oklab,var(--dsa)_22%,transparent)]"
                        : isChanged ? "border-accent bg-accent/20 text-ink" : isDep ? "border-dsa/50 border-dashed bg-dsa/[0.06] text-ink" : "border-line bg-code text-ink-2",
                    )}
                    style={{ left: c * W, top: r * H, width: W - 2, height: H - 2, borderRadius: 6 }}
                    animate={isChanged ? { scale: [1, 1.1, 1] } : { scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {v}
                    {isChanged && <Ping sig={`${r}-${c}:${v}`} color={isFocus ? "var(--dsa)" : "var(--accent)"} />}
                  </motion.div>
                );
              }),
            )}
            {focus && deps.length > 0 && (
              <svg className="pointer-events-none absolute inset-0 z-20 overflow-visible" width={cols * W} height={s.rows.length * H} aria-hidden>
                <defs>
                  <marker id="dp-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M0,0 L8,4 L0,8 z" className="fill-dsa" />
                  </marker>
                </defs>
                {deps.map(([r, c]) => {
                  const x1 = c * W + W / 2 - 1;
                  const y1 = r * H + H / 2 - 1;
                  const x2 = focus[1] * W + W / 2 - 1;
                  const y2 = focus[0] * H + H / 2 - 1;
                  const k = 0.32;
                  return (
                    <line
                      key={`${r}-${c}`}
                      x1={x1 + (x2 - x1) * k}
                      y1={y1 + (y2 - y1) * k}
                      x2={x2 - (x2 - x1) * k}
                      y2={y2 - (y2 - y1) * k}
                      className="stroke-dsa"
                      strokeWidth={1.6}
                      markerEnd="url(#dp-arrow)"
                    />
                  );
                })}
              </svg>
            )}
          </div>
        </div>
      </div>
      {(s.nrows > s.rows.length || s.ncols > cols) && (
        <p className="mt-1 text-xs text-muted">
          Showing {s.rows.length} × {cols} of {s.nrows} × {s.ncols}.
        </p>
      )}
      {s.dp && focus && deps.length > 0 && <p className="mt-1 text-xs text-muted">Arrows point from the neighbouring cells a DP step usually reads (above and to the left).</p>}
    </div>
  );
}

function bucketOf(key: string, buckets: number) {
  let h = 5381;
  for (let i = 0; i < key.length; i++) h = ((h << 5) + h + key.charCodeAt(i)) | 0;
  return Math.abs(h) % buckets;
}

/** A dict drawn as hash buckets: each key lands in a bucket by its hash. New or changed entries glow. */
export function MapView({ s, prev }: { s: Of<"map">; prev?: Of<"map"> }) {
  const B = s.pairs.length > 12 ? 8 : 6;
  const before = new Map(prev?.pairs ?? []);
  const buckets: [string, string][][] = Array.from({ length: B }, () => []);
  for (const p of s.pairs) buckets[bucketOf(p[0], B)].push(p);
  return (
    <div className="space-y-1">
      {s.pairs.length === 0 && <p className="text-sm text-muted">The dict is empty.</p>}
      {s.pairs.length > 0 &&
        buckets.map((items, b) => (
          <div key={b} className="flex items-center gap-2">
            <span className={cn("w-16 shrink-0 rounded-md px-1.5 py-0.5 text-center font-mono text-[10.5px] font-semibold", items.length ? "bg-[color-mix(in_oklab,var(--k-table)_16%,transparent)] text-[var(--k-table)]" : "text-muted")}>
              bucket {b}
            </span>
            <div className={cn("flex min-h-8 flex-1 flex-wrap items-center gap-1.5 rounded-lg border px-1.5 py-1 transition-colors", items.length ? "border-[color-mix(in_oklab,var(--k-table)_30%,var(--line))] bg-surface" : "border-dashed border-line")}>
              {items.map(([k, v]) => {
                const isNew = prev && !before.has(k);
                const isChanged = prev && before.has(k) && before.get(k) !== v;
                return (
                  <motion.span
                    key={k}
                    layout
                    initial={isNew ? { opacity: 0, scale: 0.5, y: -10 } : false}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={bouncy}
                    className={cn(
                      "relative rounded-md border px-1.5 py-0.5 font-mono text-[12px]",
                      isNew ? "border-success bg-success/15" : isChanged ? "border-accent bg-accent/20" : "border-line-2 bg-code",
                    )}
                  >
                    <span className="text-dsa">{k}</span>
                    <span className="text-muted"> : </span>
                    <span className="text-ink">{v}</span>
                    {(isNew || isChanged) && <Ping sig={`${k}:${v}`} color={isNew ? "var(--success)" : "var(--accent)"} />}
                  </motion.span>
                );
              })}
            </div>
          </div>
        ))}
      {s.len > s.pairs.length && <p className="text-xs text-muted">Showing {s.pairs.length} of {s.len} entries.</p>}
    </div>
  );
}

/** Sets as chips, stacks as a vertical pile of plates (top first), queues as a line (front on the left). */
export function ItemsView({ s, prev }: { s: Of<"set" | "stack" | "queue">; prev?: Of<"set" | "stack" | "queue"> }) {
  const reduce = useReducedMotion();
  const empty = s.items.length === 0;
  const keyed = keyItems(s.items, prev?.items ?? [], s.k === "queue");
  const fresh = (f: boolean) =>
    f
      ? "border-success bg-[linear-gradient(160deg,color-mix(in_oklab,var(--success)_28%,transparent),color-mix(in_oklab,var(--success)_8%,transparent))] shadow-[0_6px_16px_-8px_var(--success)]"
      : "border-line-2 bg-code";
  if (s.k === "stack") {
    return (
      <div className="flex flex-col items-start">
        <span className="mb-1 w-40 text-center font-mono text-[10px] font-semibold tracking-wider text-[var(--k-stack)] uppercase">top ↓</span>
        <div className="flex w-40 flex-col-reverse gap-1 rounded-b-xl border-x-2 border-b-2 border-[color-mix(in_oklab,var(--k-stack)_45%,var(--line-2))] p-1.5">
          <AnimatePresence initial={false}>
            {keyed.map(({ v, key, fresh: f }, i) => (
              <motion.div
                key={key}
                layout={!reduce}
                initial={f && !reduce ? { opacity: 0, y: -34, rotate: -3 } : false}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -30, x: 26, rotate: 8, scale: 0.9 }}
                transition={bouncy}
                className={cn(
                  "relative rounded-md border border-b-[3px] px-2 py-1 text-center font-mono text-[13px]",
                  fresh(f),
                  i === keyed.length - 1 && !f && "border-[color-mix(in_oklab,var(--k-stack)_60%,transparent)]",
                )}
              >
                {v}
                {f && <Ping sig={key} color="var(--success)" />}
              </motion.div>
            ))}
          </AnimatePresence>
          {empty && <span className="py-1 text-center text-xs text-muted">empty</span>}
        </div>
        {s.len > s.items.length && <p className="mt-1 text-xs text-muted">Showing {s.items.length} of {s.len}.</p>}
      </div>
    );
  }
  const queue = s.k === "queue";
  return (
    <div>
      {queue && (
        <div className="mb-1 flex justify-between font-mono text-[10.5px] font-semibold tracking-wide text-[var(--k-row)] uppercase">
          <span>← front (leaves first)</span>
          <span>back (joins here) ←</span>
        </div>
      )}
      <div
        className={cn(
          "flex min-h-11 flex-wrap items-center gap-1.5 border p-1.5",
          queue
            ? "flex-nowrap overflow-x-auto rounded-xl border-[color-mix(in_oklab,var(--k-row)_35%,var(--line))] bg-[repeating-linear-gradient(90deg,transparent_0_10px,color-mix(in_oklab,var(--k-row)_5%,transparent)_10px_11px)]"
            : "rounded-full border-line bg-surface px-2.5",
        )}
      >
        <AnimatePresence initial={false} mode="popLayout">
          {keyed.map(({ v, key, fresh: f }) => (
            <motion.span
              key={key}
              layout={!reduce}
              initial={f && !reduce ? (queue ? { opacity: 0, x: 30 } : { opacity: 0, scale: 0.5 }) : false}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : queue ? { opacity: 0, x: -30 } : { opacity: 0, scale: 0.5 }}
              transition={bouncy}
              className={cn("relative shrink-0 border px-2 py-1 font-mono text-[13px]", s.k === "set" ? "rounded-full" : "rounded-md", fresh(f))}
            >
              {v}
              {f && <Ping sig={key} color="var(--success)" />}
            </motion.span>
          ))}
        </AnimatePresence>
        {empty && <span className="px-1 text-xs text-muted">empty</span>}
      </div>
      {s.len > s.items.length && <p className="mt-1 text-xs text-muted">Showing {s.items.length} of {s.len}.</p>}
    </div>
  );
}

/** Keys and "just added" flags for list items. Queues key by value (so items slide left when the front is popped); stacks and sets by position. */
function keyItems(items: string[], prev: string[], fromFront: boolean) {
  let offset = 0;
  if (fromFront && prev.length) {
    offset = prev.length;
    for (let d = 0; d <= prev.length; d++) {
      if (prev.slice(d).every((v, i) => items[i] === v)) {
        offset = d;
        break;
      }
    }
  }
  const counts = new Map<string, number>();
  return items.map((v, i) => {
    const c = (counts.get(v) ?? 0) + 1;
    counts.set(v, c);
    const pi = i + offset;
    const fresh = prev.length > 0 && (pi >= prev.length || prev[pi] !== v);
    return { v, key: fromFront ? `${v}#${c}` : `${i}:${v}`, fresh };
  });
}

/** A heap drawn twice, as a tree and as its array, kept in sync: hover either to see the other. */
export function HeapView({ s, prev }: { s: Of<"heap">; prev?: Of<"heap"> }) {
  const [hover, setHover] = useState<number | null>(null);
  const n = s.items.length;
  const depth = Math.max(1, Math.ceil(Math.log2(n + 1)));
  const width = Math.max(2 ** (depth - 1) * 44, 200);
  const pos = (i: number) => {
    const level = Math.floor(Math.log2(i + 1));
    const first = 2 ** level - 1;
    const slots = 2 ** level;
    return { x: ((i - first + 0.5) / slots) * width, y: 22 + level * 52 };
  };
  const changed = (i: number) => prev && prev.items[i] !== s.items[i];
  return (
    <div className="space-y-3">
      <div className="overflow-x-auto">
        <svg width={width} height={depth * 52 + 8} className="block" role="img" aria-label={`Heap ${s.name} as a tree`}>
          {s.items.map((_, i) =>
            i > 0 ? (
              <motion.line key={`e${i}`} animate={{ x1: pos((i - 1) >> 1).x, y1: pos((i - 1) >> 1).y, x2: pos(i).x, y2: pos(i).y }} className="stroke-line-2" strokeWidth={1.5} />
            ) : null,
          )}
          {s.items.map((v, i) => {
            const p = pos(i);
            return (
              <g key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
                <motion.circle
                  animate={{ cx: p.x, cy: p.y }}
                  r={17}
                  className={cn(hover === i ? "fill-dsa/30 stroke-dsa" : changed(i) ? "fill-accent/25 stroke-accent" : i === 0 ? "fill-success/20 stroke-success" : "fill-code stroke-line-2")}
                  strokeWidth={i === 0 || changed(i) ? 2.2 : 1.5}
                  style={{ transition: "fill .3s, stroke .3s" }}
                />
                <text x={p.x} y={p.y + 4} textAnchor="middle" className="fill-ink font-mono text-[12px]">
                  {v}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="flex flex-wrap gap-1">
        {s.items.map((v, i) => (
          <span
            key={i}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            className={cn(
              "relative flex cursor-default flex-col items-center rounded-md border px-2 py-0.5 font-mono text-[12.5px] transition-colors duration-200",
              hover === i ? "border-dsa bg-dsa/20" : changed(i) ? "border-accent bg-accent/20" : "border-line-2 bg-code",
            )}
          >
            {v}
            <span className="text-[9.5px] text-muted">{i}</span>
          </span>
        ))}
        {n === 0 && <span className="text-xs text-muted">The heap is empty.</span>}
      </div>
      <p className="text-xs text-muted">The smallest item sits at index 0, the root. The children of index i are at 2i + 1 and 2i + 2.</p>
    </div>
  );
}
