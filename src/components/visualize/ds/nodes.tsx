import { motion, useReducedMotion } from "motion/react";
import type { DsStruct } from "@/python/protocol";
import { softSpring } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { ptrTone } from "./views";

type Of<K extends DsStruct["k"]> = Extract<DsStruct, { k: K }>;

const tr = softSpring;

function Arrowhead({ id, cls }: { id: string; cls: string }) {
  return (
    <marker id={id} viewBox="0 0 8 8" refX="7.5" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0,0 L8,4 L0,8 z" className={cls} />
    </marker>
  );
}

/** Pointer labels stacked above a node. */
function Labels({ names, x, y }: { names: string[]; x: number; y: number }) {
  return (
    <>
      {names.map((name, k) => (
        <motion.g key={name} initial={false} animate={{ x, y: y - k * 17 }} transition={tr}>
          <foreignObject x={-34} y={-15} width={68} height={16}>
            <div className="flex justify-center">
              <span className={cn("rounded-full border px-1.5 font-mono text-[10.5px] leading-[14px] font-bold", ptrTone(name))}>{name}</span>
            </div>
          </foreignObject>
        </motion.g>
      ))}
    </>
  );
}

function labelsById(ptr: Record<string, number>) {
  const m = new Map<number, string[]>();
  for (const [name, id] of Object.entries(ptr)) m.set(id, [...(m.get(id) ?? []), name]);
  return m;
}

/**
 * Linked list: nodes keep their place for the whole run (order of first appearance), so when you
 * re-point `next` (say, reversing a list) the arrows visibly flip instead of the nodes jumping around.
 */
export function LinkedView({ s, order, uid }: { s: Of<"linked">; order: number[]; uid: string }) {
  const NW = 46;
  const GAP = 34;
  const present = new Set(s.nodes.map((n) => n.id));
  const ids = order.filter((id) => present.has(id));
  const xOf = new Map(ids.map((id, i) => [id, 12 + i * (NW + GAP)]));
  const labels = labelsById(s.ptr);
  const maxLabels = Math.max(0, ...[...labels.values()].map((l) => l.length));
  const top = 10 + maxLabels * 17;
  const H = 34;
  const width = ids.length * (NW + GAP) + 24;
  const height = top + H + 46;
  const outgoing = new Set(s.edges.map(([a]) => a));
  const val = new Map(s.nodes.map((n) => [n.id, n.v]));
  const reduce = useReducedMotion();
  return (
    <div className="overflow-x-auto pb-1">
      <svg width={width} height={height} className="block" role="img" aria-label={`Linked list: ${s.nodes.map((n) => n.v).join(" → ")}`}>
        <defs>
          <Arrowhead id={`${uid}-ah`} cls="fill-[var(--k-chain)]" />
          <Arrowhead id={`${uid}-ahp`} cls="fill-dsa" />
        </defs>
        {s.edges.map(([a, b]) => {
          const x1 = xOf.get(a);
          const x2 = xOf.get(b);
          if (x1 === undefined || x2 === undefined) return null;
          const y = top + H / 2;
          let d: string;
          if (x2 > x1) d = `M${x1 + NW},${y} L${x2 - 2},${y}`;
          else {
            const bend = top + H + 22 + Math.min(14, Math.abs(x1 - x2) / 30);
            d = x1 === x2 ? `M${x1 + NW / 2 + 8},${top + H} C${x1 + NW + 20},${bend + 10} ${x1 - 20},${bend + 10} ${x1 + NW / 2 - 8},${top + H}` : `M${x1 + NW / 2},${top + H} C${x1 + NW / 2},${bend} ${x2 + NW / 2},${bend} ${x2 + NW / 2},${top + H + 2}`;
          }
          return <motion.path key={`${a}-${b}`} initial={{ pathLength: 0, opacity: 0 }} animate={{ d, pathLength: 1, opacity: 1 }} transition={tr} className="fill-none stroke-[var(--k-chain)]" strokeWidth={2} strokeLinecap="round" markerEnd={`url(#${uid}-ah)`} />;
        })}
        {s.prev.map(([a, b]) => {
          const x1 = xOf.get(a);
          const x2 = xOf.get(b);
          if (x1 === undefined || x2 === undefined) return null;
          const d = `M${x1 + NW / 2},${top} C${x1 + NW / 2},${top - 18} ${x2 + NW / 2},${top - 18} ${x2 + NW / 2},${top - 2}`;
          return <motion.path key={`p${a}-${b}`} animate={{ d }} transition={tr} className="fill-none stroke-dsa" strokeDasharray="4 3" strokeWidth={1.3} markerEnd={`url(#${uid}-ahp)`} />;
        })}
        {ids.map((id) => {
          const x = xOf.get(id)!;
          return (
            <motion.g key={id} initial={false} animate={{ x, y: top }} transition={tr}>
              {labels.has(id) && !reduce && (
                <motion.rect
                  x={-3}
                  y={-3}
                  width={NW + 6}
                  height={H + 6}
                  rx={11}
                  className="fill-none stroke-dsa"
                  strokeWidth={2}
                  initial={{ opacity: 0.7 }}
                  animate={{ opacity: [0.7, 0, 0.7] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
              <rect width={NW} height={H} rx={8} className={cn(labels.has(id) ? "fill-dsa/20 stroke-dsa" : "fill-code stroke-line-2")} strokeWidth={labels.has(id) ? 2 : 1.5} style={{ transition: "fill .3s, stroke .3s" }} />
              <line x1={NW - 11} y1={5} x2={NW - 11} y2={H - 5} className="stroke-line-2" strokeWidth={1} />
              <circle cx={NW - 5.5} cy={H / 2} r={2.2} className="fill-[var(--k-chain)]" />
              <text x={(NW - 11) / 2} y={H / 2 + 4.5} textAnchor="middle" className="fill-ink font-mono text-[13px] font-semibold">
                {val.get(id)}
              </text>
              {!outgoing.has(id) && (
                <text x={NW + 4} y={H / 2 + 4} className="fill-muted font-mono text-[10px]">
                  ∅
                </text>
              )}
            </motion.g>
          );
        })}
        {ids.map((id) => (labels.has(id) ? <Labels key={`l${id}`} names={labels.get(id)!} x={xOf.get(id)! + NW / 2} y={top - 6} /> : null))}
      </svg>
      <p className="text-xs text-muted">
        Arrows are <span className="font-mono">next</span> links{s.prev.length > 0 && <> (dashed: <span className="font-mono">prev</span>)</>}. ∅ marks a node whose next is None. Labels show which variables point at which node.
      </p>
    </div>
  );
}

type TNode = { id: number; v: string; kids: number[]; label?: string; tone?: "end" | "memo" | "active" | "done" };

/** Lays out a forest: leaves get consecutive slots, parents sit over their children. */
function layoutForest(nodes: Map<number, TNode>, roots: number[], binary?: Map<number, [number, number]>) {
  const pos = new Map<number, { x: number; depth: number }>();
  let slot = 0;
  let maxDepth = 0;
  const seen = new Set<number>();
  const visit = (id: number, depth: number): number => {
    if (seen.has(id) || !nodes.has(id)) return slot;
    seen.add(id);
    maxDepth = Math.max(maxDepth, depth);
    if (binary) {
      // binary tree: in-order slots keep left children left and right children right
      const [l, r] = binary.get(id) ?? [0, 0];
      if (l && nodes.has(l)) visit(l, depth + 1);
      const x = slot++;
      if (r && nodes.has(r)) visit(r, depth + 1);
      pos.set(id, { x, depth });
      return x;
    }
    const kids = nodes.get(id)!.kids.filter((k) => nodes.has(k));
    if (kids.length === 0) {
      pos.set(id, { x: slot++, depth });
      return pos.get(id)!.x;
    }
    const xs = kids.map((k) => visit(k, depth + 1));
    const x = (Math.min(...xs) + Math.max(...xs)) / 2;
    pos.set(id, { x, depth });
    return x;
  };
  for (const r of roots) {
    visit(r, 0);
    slot += 0.6;
  }
  return { pos, slots: slot, maxDepth };
}

function ForestSvg({
  nodes,
  roots,
  binary,
  ptr,
  edgeLabel,
  label,
  dx = 46,
  dy = 58,
  r = 17,
  wide = false,
}: {
  nodes: Map<number, TNode>;
  roots: number[];
  binary?: Map<number, [number, number]>;
  ptr?: Record<string, number>;
  edgeLabel?: (child: TNode) => string;
  label: string;
  dx?: number;
  dy?: number;
  r?: number;
  wide?: boolean;
}) {
  const { pos, slots, maxDepth } = layoutForest(nodes, roots, binary);
  const labels = labelsById(ptr ?? {});
  const top = 14 + Math.max(0, ...[...labels.values()].map((l) => l.length)) * 17;
  const P = (id: number) => {
    const p = pos.get(id)!;
    return { x: 24 + p.x * dx + (wide ? 40 : 0), y: top + r + p.depth * dy };
  };
  const width = Math.max(slots * dx + 48 + (wide ? 80 : 0), 160);
  const height = top + (maxDepth + 1) * dy + 8;
  const reduce = useReducedMotion();
  const edges: [number, number][] = [];
  for (const n of nodes.values()) for (const k of n.kids) if (pos.has(n.id) && pos.has(k)) edges.push([n.id, k]);
  return (
    <svg width={width} height={height} className="block" role="img" aria-label={label}>
      {edges.map(([a, b]) => {
        const p = P(a);
        const q = P(b);
        const child = nodes.get(b)!;
        return (
          <g key={`${a}-${b}`}>
            <motion.line
              initial={reduce ? false : { x1: p.x, y1: p.y + r, x2: p.x, y2: p.y + r }}
              animate={{ x1: p.x, y1: p.y + r, x2: q.x, y2: q.y - r }}
              transition={tr}
              className={cn(child.tone === "memo" ? "stroke-line" : child.tone === "active" ? "stroke-dsa" : child.tone === "done" ? "stroke-success/60" : "stroke-[color-mix(in_oklab,var(--k-tree)_45%,var(--line-2))]")}
              strokeWidth={child.tone === "active" ? 2.2 : 1.6}
              strokeLinecap="round"
            />
            {edgeLabel && (
              <motion.text initial={false} animate={{ x: (p.x + q.x) / 2 - 7, y: (p.y + q.y) / 2 + 2 }} transition={tr} className="fill-dsa font-mono text-[12px] font-semibold">
                {edgeLabel(child)}
              </motion.text>
            )}
          </g>
        );
      })}
      {[...pos.keys()].map((id) => {
        const n = nodes.get(id)!;
        const p = P(id);
        const ring =
          n.tone === "active"
            ? "fill-dsa/20 stroke-dsa"
            : n.tone === "memo"
              ? "fill-surface stroke-line opacity-55"
              : n.tone === "done"
                ? "fill-success/12 stroke-success/70"
                : labels.has(id)
                  ? "fill-dsa/15 stroke-dsa"
                  : "fill-code stroke-line-2";
        return (
          <motion.g key={id} initial={reduce ? false : { opacity: 0, x: p.x, y: p.y, scale: 0.3 }} animate={{ opacity: 1, x: p.x, y: p.y, scale: 1 }} transition={tr}>
            {(n.tone === "active" || (labels.has(id) && !n.tone)) && !reduce && !wide && (
              <motion.circle
                className="fill-none stroke-dsa"
                strokeWidth={2}
                initial={{ r, opacity: 0.6 }}
                animate={{ r: r + 9, opacity: 0 }}
                transition={{ duration: 1.3, repeat: Infinity, ease: "easeOut" }}
              />
            )}
            {wide ? (
              <rect x={-dx / 2 - 18} y={-r} width={dx + 36} height={r * 2} rx={9} className={ring} strokeWidth={n.tone === "active" ? 2 : 1.4} style={{ transition: "fill .3s, stroke .3s" }} />
            ) : (
              <circle r={r} className={ring} strokeWidth={n.tone === "active" || labels.has(id) ? 2 : 1.5} style={{ transition: "fill .3s, stroke .3s" }} />
            )}
            {n.tone === "end" && <circle r={r - 4} className="fill-none stroke-success" strokeWidth={1.5} />}
            <text y={wide ? -1 : 4.5} textAnchor="middle" className={cn("font-mono", wide ? "text-[11px]" : "text-[12.5px]", n.tone === "memo" ? "fill-muted" : "fill-ink")}>
              {n.v}
            </text>
            {n.label && (
              <text y={wide ? 11 : r + 12} textAnchor="middle" className="fill-success font-mono text-[10px]">
                {n.label}
              </text>
            )}
          </motion.g>
        );
      })}
      {[...pos.keys()].map((id) => (labels.has(id) ? <Labels key={`l${id}`} names={labels.get(id)!} x={P(id).x} y={P(id).y - r - 3} /> : null))}
    </svg>
  );
}

export function TreeView({ s }: { s: Of<"tree"> }) {
  const nodes = new Map<number, TNode>(s.nodes.map((n) => [n.id, { id: n.id, v: n.v, kids: [n.l, n.r].filter(Boolean) }]));
  const binary = new Map<number, [number, number]>(s.nodes.map((n) => [n.id, [n.l, n.r]]));
  return (
    <div className="overflow-x-auto pb-1">
      <ForestSvg nodes={nodes} roots={s.roots} binary={binary} ptr={s.ptr} label={`Binary tree with ${s.nodes.length} nodes`} dx={40} />
      {s.nodes.length >= 63 && <p className="text-xs text-muted">Showing the first 63 nodes.</p>}
    </div>
  );
}

export function TrieView({ s }: { s: Of<"trie"> }) {
  const nodes = new Map<number, TNode>(s.nodes.map((n) => [n.id, { id: n.id, v: n.ch || "·", kids: n.kids, tone: n.end ? "end" : undefined }]));
  return (
    <div className="overflow-x-auto pb-1">
      <ForestSvg nodes={nodes} roots={[s.root]} label={`Trie ${s.name}`} dx={38} dy={50} r={14} />
      <p className="text-xs text-muted">Each edge adds one letter. A double ring marks the end of a stored word.</p>
    </div>
  );
}

/** Graph on a circle: the current node is violet, the queue/stack (frontier) amber, visited nodes green. */
export function GraphView({ s, uid }: { s: Of<"graph">; uid: string }) {
  const n = s.nodes.length;
  const R = Math.max(70, Math.min(150, n * 15));
  const C = R + 30;
  const at = new Map(s.nodes.map((v, i) => [v, { x: C + R * Math.cos((2 * Math.PI * i) / n - Math.PI / 2), y: C + R * Math.sin((2 * Math.PI * i) / n - Math.PI / 2) }]));
  const visited = new Set(s.visited);
  const frontier = new Set(s.frontier);
  const drawn = new Set<string>();
  const reduce = useReducedMotion();
  return (
    <div className="overflow-x-auto pb-1">
      <svg width={C * 2} height={C * 2} className="block" role="img" aria-label={`Graph ${s.name} with ${n} nodes`}>
        <defs>
          <Arrowhead id={`${uid}-g`} cls="fill-ink-2" />
        </defs>
        {s.edges.map(([a, b, w]) => {
          const key = s.directed ? `${a}>${b}` : [a, b].sort().join("~");
          if (drawn.has(key)) return null;
          drawn.add(key);
          const p = at.get(a);
          const q = at.get(b);
          if (!p || !q) return null;
          const len = Math.hypot(q.x - p.x, q.y - p.y) || 1;
          const ux = (q.x - p.x) / len;
          const uy = (q.y - p.y) / len;
          const hot = s.current === a && frontier.has(b);
          return (
            <g key={key}>
              <line
                x1={p.x + ux * 17}
                y1={p.y + uy * 17}
                x2={q.x - ux * 19}
                y2={q.y - uy * 19}
                className={cn(hot ? "stroke-dsa" : visited.has(a) && visited.has(b) ? "stroke-success/50" : "stroke-line-2", hot && !reduce && "scene-dash")}
                strokeWidth={hot ? 2.6 : 1.5}
                strokeLinecap="round"
                style={{ transition: "stroke .3s" }}
                markerEnd={s.directed ? `url(#${uid}-g)` : undefined}
              />
              {w !== null && (
                <text
                  x={(p.x + q.x) / 2 + uy * 9}
                  y={(p.y + q.y) / 2 - ux * 9 + 4}
                  textAnchor="middle"
                  className="fill-accent-ink font-mono text-[10.5px] font-bold"
                  paintOrder="stroke"
                  stroke="var(--code-bg)"
                  strokeWidth={3}
                >
                  {w}
                </text>
              )}
            </g>
          );
        })}
        {s.nodes.map((v) => {
          const p = at.get(v)!;
          const tone = s.current === v ? "fill-dsa/30 stroke-dsa" : frontier.has(v) ? "fill-accent/25 stroke-accent" : visited.has(v) ? "fill-success/20 stroke-success" : "fill-code stroke-line-2";
          return (
            <g key={v} transform={`translate(${p.x},${p.y})`}>
              {s.current === v && !reduce && (
                <motion.circle
                  className="fill-none stroke-dsa"
                  strokeWidth={2}
                  initial={{ r: 16, opacity: 0.6 }}
                  animate={{ r: 27, opacity: 0 }}
                  transition={{ duration: 1.3, repeat: Infinity, ease: "easeOut" }}
                />
              )}
              <motion.circle
                r={16}
                className={tone}
                strokeWidth={s.current === v ? 2.4 : 1.6}
                animate={{ scale: s.current === v ? 1.15 : 1 }}
                transition={tr}
                style={{ transition: "fill .3s, stroke .3s" }}
              />
              <text y={4.5} textAnchor="middle" className="fill-ink font-mono text-[12px]">
                {v}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="flex flex-wrap gap-3 text-xs text-muted">
        <span className="flex items-center gap-1"><i className="size-2.5 rounded-full bg-dsa" /> current</span>
        <span className="flex items-center gap-1"><i className="size-2.5 rounded-full bg-accent" /> waiting (queue / stack)</span>
        <span className="flex items-center gap-1"><i className="size-2.5 rounded-full bg-success" /> visited</span>
      </div>
    </div>
  );
}

export interface CallNode {
  id: number;
  parent: number;
  fn: string;
  label: string;
  start: number;
  end: number | null;
  ret: string | null;
  memo: boolean;
}

/** The recursion tree up to the current step: open calls are violet, finished ones show their return value, repeats served from a memo are greyed. */
export function RecursionView({ calls, index }: { calls: CallNode[]; index: number }) {
  const shown = calls.filter((c) => c.start <= index);
  const nodes = new Map<number, TNode>();
  for (const c of shown) {
    const finished = c.end !== null && c.end <= index;
    nodes.set(c.id, {
      id: c.id,
      v: c.label,
      kids: [],
      label: finished && c.ret !== null ? `→ ${c.ret}` : undefined,
      tone: c.memo && finished ? "memo" : finished ? "done" : "active",
    });
  }
  const roots: number[] = [];
  for (const c of shown) {
    if (c.parent && nodes.has(c.parent)) nodes.get(c.parent)!.kids.push(c.id);
    else roots.push(c.id);
  }
  const longest = Math.max(4, ...shown.map((c) => c.label.length));
  return (
    <div className="overflow-x-auto pb-1">
      <ForestSvg nodes={nodes} roots={roots} label={`Recursion tree with ${shown.length} calls`} dx={Math.min(130, longest * 6.6 + 10)} dy={56} r={15} wide />
      <div className="flex flex-wrap gap-3 text-xs text-muted">
        <span className="flex items-center gap-1"><i className="size-2.5 rounded-full bg-dsa" /> still running</span>
        <span className="flex items-center gap-1"><i className="size-2.5 rounded-full bg-success" /> returned</span>
        <span className="flex items-center gap-1"><i className="size-2.5 rounded-full bg-line" /> answered straight away (seen before, so a memo had it)</span>
      </div>
    </div>
  );
}
