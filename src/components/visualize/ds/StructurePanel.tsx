import { useId, useMemo, useState } from "react";
import { motion } from "motion/react";
import { Icon } from "@/components/ui/Icon";
import type { DsStruct, TraceData, TraceValue } from "@/python/protocol";
import { Segmented } from "@/components/ui/Segmented";
import { cn } from "@/lib/cn";
import { dsKind, Illo } from "@/components/visual/fx";
import type { CSSProperties } from "react";
import { ArrayView, GridView, HeapView, ItemsView, MapView } from "./views";
import { GraphView, LinkedView, RecursionView, TrieView, TreeView, type CallNode } from "./nodes";

const KIND_LABEL: Record<string, string> = {
  array: "array",
  grid: "grid",
  map: "hash map",
  set: "set",
  stack: "stack",
  queue: "queue",
  heap: "heap",
  linked: "linked list",
  tree: "tree",
  trie: "trie",
  graph: "graph",
  rec: "recursion tree",
};

/** Higher wins when picking a view automatically. */
function score(s: DsStruct): number {
  switch (s.k) {
    case "tree":
    case "linked":
    case "trie":
      return 100;
    case "graph":
      return 95;
    case "heap":
      return 80;
    case "grid":
      return s.dp ? 75 : 70;
    case "array":
      return Object.keys(s.ptr).length ? 65 : 30;
    case "stack":
    case "queue":
      return 50;
    case "map":
      return 40;
    case "set":
      return 25;
    default:
      return 0;
  }
}

const keyOf = (s: DsStruct) => ("name" in s ? `${s.k}:${s.name}` : s.k);

function short(v: TraceValue | undefined): string {
  if (!v) return "?";
  if (v.r !== undefined) return v.r.length > 10 ? `${v.r.slice(0, 9)}…` : v.r;
  if (v.items) return `[${v.items.slice(0, 3).map(short).join(", ")}${v.items.length > 3 || v.more ? ", …" : ""}]`;
  if (v.pairs) return "{…}";
  return v.t;
}

/** Rebuilds the call tree from the trace's call/return events. Only returned when some function calls itself. */
function buildCalls(trace: TraceData): CallNode[] | null {
  const calls: CallNode[] = [];
  const open: number[] = [];
  const seen = new Map<string, number>();
  let recursive = false;
  trace.steps.forEach((step, i) => {
    const top = step.stack[step.stack.length - 1];
    if (!top || top.name === "<module>") return;
    if (step.event === "call" && calls.length < 200) {
      const args = Object.entries(top.vars)
        .filter(([k, v]) => k !== "self" && v.t !== "function")
        .map(([, v]) => short(v));
      const parent = open.length ? open[open.length - 1] : 0;
      if (parent && calls[parent - 1].fn === top.name) recursive = true;
      calls.push({ id: calls.length + 1, parent, fn: top.name, label: `${top.name}(${args.join(", ")})`, start: i, end: null, ret: null, memo: false });
      open.push(calls.length);
    } else if (step.event === "return" && open.length) {
      const id = open.pop()!;
      const c = calls[id - 1];
      c.end = i;
      c.ret = short(step.ret);
      const hasKids = calls.some((x) => x.parent === id);
      if (!hasKids && seen.has(c.label)) c.memo = true;
      if (!seen.has(c.label)) seen.set(c.label, id);
    }
  });
  return recursive ? calls : null;
}

/**
 * The data-structure view above the variables: it picks the most telling structure in the current
 * frame automatically (a tree over an array, an array with pointers over a plain one), and lets the
 * learner switch to any other one, including the recursion tree when a function calls itself.
 */
export function StructurePanel({ trace, index }: { trace: TraceData; index: number }) {
  const uid = useId().replace(/:/g, "");
  const [picked, setPicked] = useState<string | null>(null);
  const [bars, setBars] = useState(false);
  const step = trace.steps[Math.min(index, trace.steps.length - 1)];
  const list = useMemo(() => (step.ds ?? []).filter((s) => s.k !== "note"), [step]);
  const note = step.ds?.find((s) => s.k === "note");
  const calls = useMemo(() => buildCalls(trace), [trace]);
  const hasAny = trace.steps.some((s) => s.ds && s.ds.length > 0) || calls;
  // Stable left-to-right order for linked-list nodes: first appearance in the run.
  const order = useMemo(() => {
    const ids: number[] = [];
    const seen = new Set<number>();
    for (const st of trace.steps)
      for (const s of st.ds ?? [])
        if (s.k === "linked")
          for (const n of s.nodes)
            if (!seen.has(n.id)) {
              seen.add(n.id);
              ids.push(n.id);
            }
    return ids;
  }, [trace]);

  if (!hasAny) return null;

  const options = list.map((s) => ({ key: keyOf(s), s }));
  const recActive = calls && calls.some((c) => c.start <= index);
  const auto = [...options].sort((a, b) => score(b.s) - score(a.s))[0];
  const autoKey = recActive && (!auto || score(auto.s) < 60) ? "rec" : auto?.key ?? (recActive ? "rec" : null);
  const current = picked && (options.some((o) => o.key === picked) || (picked === "rec" && recActive)) ? picked : autoKey;
  const chosen = options.find((o) => o.key === current)?.s;
  const prevStep = index > 0 ? trace.steps[index - 1] : undefined;
  const prev = chosen ? prevStep?.ds?.find((s) => keyOf(s) === keyOf(chosen)) : undefined;

  const chips = [...options.map((o) => ({ key: o.key, label: "name" in o.s ? o.s.name : KIND_LABEL[o.s.k], kind: KIND_LABEL[o.s.k], k: o.s.k as string }))];
  if (recActive) chips.push({ key: "rec", label: "calls", kind: KIND_LABEL.rec, k: "rec" });

  return (
    <section className="scene-stage rounded-xl border border-dsa/30 p-3 shadow-[0_10px_30px_-20px_var(--dsa)]" aria-label="Data structures">
      <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
        <span className="mr-1 flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-dsa-2 uppercase">
          <Icon name="sparkles" size={13} /> Picture
        </span>
        {chips.map((c) => (
          <button
            key={c.key}
            type="button"
            aria-pressed={c.key === current}
            onClick={() => setPicked(c.key === autoKey ? null : c.key)}
            style={{ "--kc": `var(--k-${dsKind(c.k)})` } as CSSProperties}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border py-0.5 pr-2.5 pl-1 text-xs transition-all active:scale-95",
              c.key === current
                ? "border-[var(--kc)] bg-[color-mix(in_oklab,var(--kc)_16%,transparent)] text-ink shadow-[0_4px_14px_-8px_var(--kc)]"
                : "border-line bg-surface text-ink-2 hover:border-[color-mix(in_oklab,var(--kc)_55%,transparent)]",
            )}
          >
            <span className="grid size-5 place-items-center rounded-full bg-[color-mix(in_oklab,var(--kc)_18%,transparent)] text-[var(--kc)]">
              <Illo kind={dsKind(c.k)} size={13} />
            </span>
            <span className="font-mono">{c.label}</span>
            <span className="text-muted"> · {c.kind}</span>
            {c.key === autoKey && <span className="ml-1 text-[10px] text-dsa">auto</span>}
          </button>
        ))}
        {chosen?.k === "array" && chosen.nums && (
          <div className="ml-auto">
            <Segmented
              label="Array style"
              layoutId={`${uid}-arrstyle`}
              value={bars ? "bars" : "boxes"}
              onChange={(v) => setBars(v === "bars")}
              options={[
                { value: "boxes", label: "Boxes" },
                { value: "bars", label: "Bars" },
              ]}
            />
          </div>
        )}
      </div>
      {note && note.k === "note" && <p className="text-sm text-muted">{note.text}</p>}
      {!current && !note && <p className="text-sm text-muted">No data structures in this frame yet. Step on to see them appear.</p>}
      {current === "rec" && calls && <RecursionView calls={calls} index={index} />}
      {chosen && (
        <motion.div key={current} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
          <Picture s={chosen} prev={prev} bars={bars} uid={uid} order={order} />
        </motion.div>
      )}
    </section>
  );
}

function Picture({ s, prev, bars, uid, order }: { s: DsStruct; prev?: DsStruct; bars: boolean; uid: string; order: number[] }) {
  switch (s.k) {
    case "array":
      return <ArrayView s={s} prev={prev?.k === "array" ? prev : undefined} bars={bars} uid={uid} />;
    case "grid":
      return <GridView s={s} prev={prev?.k === "grid" ? prev : undefined} />;
    case "map":
      return <MapView s={s} prev={prev?.k === "map" ? prev : undefined} />;
    case "set":
    case "stack":
    case "queue":
      return <ItemsView s={s} prev={prev && prev.k === s.k ? (prev as typeof s) : undefined} />;
    case "heap":
      return <HeapView s={s} prev={prev?.k === "heap" ? prev : undefined} />;
    case "linked":
      return <LinkedView s={s} order={order} uid={uid} />;
    case "tree":
      return <TreeView s={s} />;
    case "trie":
      return <TrieView s={s} />;
    case "graph":
      return <GraphView s={s} uid={uid} />;
    default:
      return null;
  }
}
