import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type {
  Box,
  BoxesPanel,
  ChainPanel,
  CodePanel,
  FlowPanel,
  GraphPanel,
  GridPanel,
  NotePanel,
  OutputPanel,
  Panel,
  RowPanel,
  SceneVisual as Scene,
  Shown,
  StackPanel,
  TablePanel,
  Tone,
  TreePanel,
  VarsPanel,
} from "@/content/visual";
import { Rich } from "@/components/lesson/RichText";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

const spring = { type: "spring", stiffness: 420, damping: 32 } as const;

/** Cell/box colours for each tone. `--viz` is the accent (blue for lessons, violet for DSA). */
const TONE: Record<Tone | "none", string> = {
  none: "border-line-2 bg-surface text-ink-2",
  hi: "border-[var(--viz)] bg-[color-mix(in_oklab,var(--viz)_20%,transparent)] text-ink shadow-[0_0_0_3px_color-mix(in_oklab,var(--viz)_22%,transparent)]",
  ok: "border-success/70 bg-success/15 text-ink",
  bad: "border-danger/70 bg-danger/15 text-ink",
  dim: "border-line bg-transparent text-muted opacity-45",
};

function toneOf(i: number, p: { hi?: number[]; ok?: number[]; bad?: number[]; dim?: number[] }): Tone | "none" {
  if (p.bad?.includes(i)) return "bad";
  if (p.ok?.includes(i)) return "ok";
  if (p.hi?.includes(i)) return "hi";
  if (p.dim?.includes(i)) return "dim";
  return "none";
}

/** A step-by-step picture made of panels. Play, step with the buttons, or use ←/→ when focused. */
export function SceneVisual({ visual, tone = "lesson" }: { visual: Scene; tone?: "lesson" | "dsa" }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const frames = visual.frames;
  const last = frames.length - 1;
  const f = frames[Math.min(i, last)];
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!playing) return;
    if (i >= last) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setI((n) => n + 1), reduce ? 3400 : 2600);
    return () => clearTimeout(t);
  }, [playing, i, last, reduce]);

  const style = { "--viz": tone === "dsa" ? "var(--dsa)" : "var(--primary-2)" } as CSSProperties;
  const accentText = tone === "dsa" ? "text-dsa-2" : "text-primary-2";

  return (
    <figure
      ref={ref}
      style={style}
      tabIndex={0}
      aria-roledescription="step-by-step picture"
      aria-label={`${visual.title}. Use left and right arrow keys to step.`}
      onKeyDown={(e) => {
        if (e.target !== ref.current) return;
        if (e.key === "ArrowRight") {
          e.preventDefault();
          setPlaying(false);
          setI((n) => Math.min(last, n + 1));
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          setPlaying(false);
          setI((n) => Math.max(0, n - 1));
        }
      }}
      className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-code outline-none focus-visible:ring-2 focus-visible:ring-[var(--viz)]"
    >
      <figcaption className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5 text-xs">
        <span className="font-semibold tracking-wider text-muted uppercase">{visual.title}</span>
        <span className="shrink-0 font-mono whitespace-nowrap text-muted tabular-nums">
          {i + 1} / {frames.length}
        </span>
      </figcaption>

      <div className="flex min-h-44 flex-wrap items-start justify-center gap-3 overflow-x-auto px-3 py-5 sm:px-4">
        {f.panels.map((p) => (
          <PanelCard key={p.id} panel={p} reduce={!!reduce} />
        ))}
      </div>

      <p aria-live="polite" className="min-h-14 border-t border-line px-4 py-3 text-center text-[14.5px] leading-relaxed text-ink">
        <Rich text={f.caption} />
      </p>

      <div className="flex items-center justify-between gap-2 border-t border-line px-3 py-2.5">
        <div className="flex gap-1" aria-hidden="true">
          {frames.map((_, k) => (
            <button
              key={k}
              type="button"
              tabIndex={-1}
              onClick={() => {
                setPlaying(false);
                setI(k);
              }}
              className={cn("h-1.5 rounded-full transition-all", k === i ? "w-5 bg-[var(--viz)]" : "w-1.5 bg-line-2 hover:bg-muted")}
            />
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setI((n) => Math.max(0, n - 1));
            }}
            disabled={i === 0}
            aria-label="Previous step"
            className="grid size-9 place-items-center rounded-lg text-ink-2 hover:bg-surface-2 disabled:opacity-40"
          >
            <Icon name="arrowLeft" size={16} />
          </button>
          <button
            type="button"
            onClick={() => {
              if (i >= last) setI(0);
              setPlaying((p) => !p || i >= last);
            }}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-lg bg-[color-mix(in_oklab,var(--viz)_16%,transparent)] px-3.5 text-sm font-semibold hover:bg-[color-mix(in_oklab,var(--viz)_26%,transparent)]",
              accentText,
            )}
          >
            <Icon name={playing ? "pause" : i >= last ? "reset" : "play"} size={14} /> {playing ? "Pause" : i >= last ? "Replay" : "Play"}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setI((n) => Math.min(last, n + 1));
            }}
            disabled={i === last}
            aria-label="Next step"
            className="grid size-9 place-items-center rounded-lg text-ink-2 hover:bg-surface-2 disabled:opacity-40"
          >
            <Icon name="arrowRight" size={16} />
          </button>
        </div>
      </div>
    </figure>
  );
}

function PanelCard({ panel, reduce }: { panel: Panel; reduce: boolean }) {
  const body = renderPanel(panel, reduce);
  return (
    <motion.section
      layout={reduce ? false : "position"}
      transition={spring}
      className={cn("max-w-full min-w-0 overflow-x-auto rounded-xl border border-line bg-surface/60 p-2.5 sm:p-3", panel.kind === "note" && "border-dashed")}
    >
      {panel.title && <h4 className="mb-2 font-mono text-[11.5px] font-semibold break-words text-muted">{panel.title}</h4>}
      {body}
    </motion.section>
  );
}

function renderPanel(p: Panel, reduce: boolean): ReactNode {
  switch (p.kind) {
    case "vars":
      return <Vars p={p} reduce={reduce} />;
    case "row":
      return <Row p={p} reduce={reduce} />;
    case "table":
      return <Table p={p} reduce={reduce} />;
    case "stack":
      return <Stack p={p} reduce={reduce} />;
    case "output":
      return <Output p={p} />;
    case "code":
      return <Code p={p} />;
    case "chain":
      return <Chain p={p} reduce={reduce} />;
    case "tree":
      return <Tree p={p} />;
    case "graph":
      return <Graph p={p} />;
    case "grid":
      return <Grid p={p} />;
    case "boxes":
      return <Boxes p={p} />;
    case "flow":
      return <Flow p={p} />;
    case "note":
      return <Note p={p} />;
  }
}

const show = (v: Shown) => String(v);

/** Animated text: a changed value pops in. */
function Val({ v, reduce }: { v: Shown; reduce: boolean }) {
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={show(v)}
        initial={reduce ? false : { opacity: 0, y: -8, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? undefined : { opacity: 0, y: 8 }}
        transition={{ duration: 0.22 }}
        className="inline-block whitespace-pre"
      >
        {show(v)}
      </motion.span>
    </AnimatePresence>
  );
}

const OBJ_COLORS = ["#4f91d0", "#e0a400", "#5ad19a", "#ff7f6e", "#b1a6ff"];

function Vars({ p, reduce }: { p: VarsPanel; reduce: boolean }) {
  const objIndex = (id: string) => (p.objects ?? []).findIndex((o) => o.id === id);
  return (
    <div className="flex flex-wrap items-start gap-4">
      <ul className="flex flex-col gap-2">
        <AnimatePresence initial={false}>
          {p.items.map((it) => {
            const oi = it.to ? objIndex(it.to) : -1;
            return (
              <motion.li
                key={it.name}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={spring}
                className="flex items-center gap-2"
              >
                <span className="rounded-md bg-surface-2 px-2 py-1 font-mono text-[13px] font-semibold text-ink">{it.name}</span>
                <span className="text-muted">→</span>
                {it.to ? (
                  <span
                    className="rounded-md border px-2 py-1 font-mono text-[12px] font-semibold"
                    style={{ borderColor: OBJ_COLORS[oi % OBJ_COLORS.length], color: OBJ_COLORS[oi % OBJ_COLORS.length] }}
                  >
                    object {String.fromCharCode(65 + oi)}
                  </span>
                ) : (
                  <span className={cn("rounded-lg border px-2.5 py-1 font-mono text-[14px] transition-colors", TONE[it.tone ?? "none"])}>
                    <Val v={it.value ?? ""} reduce={reduce} />
                  </span>
                )}
                {it.type && <span className="font-mono text-[11px] text-muted">{it.type}</span>}
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
      {p.objects && p.objects.length > 0 && (
        <ul className="flex flex-col gap-2 border-l border-dashed border-line-2 pl-4">
          {p.objects.map((o, k) => (
            <li key={o.id} className="flex items-center gap-2">
              <span className="font-mono text-[11px] font-semibold" style={{ color: OBJ_COLORS[k % OBJ_COLORS.length] }}>
                {String.fromCharCode(65 + k)}
              </span>
              <span
                className={cn("rounded-lg border-2 px-2.5 py-1 font-mono text-[14px]", o.tone ? TONE[o.tone] : "bg-surface text-ink")}
                style={o.tone ? undefined : { borderColor: OBJ_COLORS[k % OBJ_COLORS.length] }}
              >
                <Val v={o.value} reduce={reduce} />
              </span>
              {o.type && <span className="font-mono text-[11px] text-muted">{o.type}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Pointers({ names, layoutKey, reduce, reserve = true }: { names: string[]; layoutKey: string; reduce: boolean; reserve?: boolean }) {
  if (!reserve) return null;
  return (
    <div className="flex min-h-8 flex-col items-center">
      {names.map((name) => (
        <motion.span
          key={name}
          layoutId={reduce ? undefined : `${layoutKey}-${name}`}
          transition={spring}
          className="flex flex-col items-center text-[var(--viz)]"
        >
          <Icon name="arrowRight" size={12} className="-rotate-90" />
          <span className="font-mono text-[11px] font-semibold whitespace-nowrap">{name}</span>
        </motion.span>
      ))}
    </div>
  );
}

function Row({ p, reduce }: { p: RowPanel; reduce: boolean }) {
  const idx = p.indexes ?? true;
  const ptrAt = (k: number) =>
    Object.entries(p.pointers ?? {})
      .filter(([, at]) => at === k)
      .map(([n]) => n);
  // A pointer past the end (e.g. "len" or an exclusive end) gets its own slot.
  const extra = Object.values(p.pointers ?? {}).some((at) => at >= p.cells.length);
  return (
    <div className="flex w-max gap-1 sm:gap-1.5">
      <AnimatePresence initial={false}>
        {p.cells.map((c, k) => (
          <motion.div
            key={p.keys ? p.keys[k] : k}
            layout={!reduce}
            initial={reduce ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={spring}
            className="flex flex-col items-center gap-1"
          >
            <div
              className={cn(
                "grid h-9 min-w-9 place-items-center rounded-lg border px-1 font-mono text-[13px] font-semibold transition-colors duration-200 sm:h-11 sm:min-w-11 sm:px-1.5 sm:text-[15px]",
                TONE[toneOf(k, p)],
              )}
            >
              <Val v={c} reduce={reduce} />
            </div>
            {idx && (
              <span className="font-mono text-[10px] leading-none text-muted">
                {k}
                {idx === "both" && <span className="block pt-0.5 opacity-70">{k - p.cells.length}</span>}
              </span>
            )}
            <Pointers names={ptrAt(k)} layoutKey={`${p.id}-ptr`} reduce={reduce} reserve={!!p.pointers} />
          </motion.div>
        ))}
      </AnimatePresence>
      {extra && (
        <div className="flex flex-col items-center gap-1">
          <div className="grid h-9 min-w-8 place-items-center rounded-lg border border-dashed border-line px-1 font-mono text-[11px] text-muted sm:h-11">end</div>
          {idx && <span className="font-mono text-[10px] leading-none text-muted">{p.cells.length}</span>}
          <Pointers names={Object.entries(p.pointers ?? {}).filter(([, at]) => at >= p.cells.length).map(([n]) => n)} layoutKey={`${p.id}-ptr`} reduce={reduce} />
        </div>
      )}
    </div>
  );
}

function Table({ p, reduce }: { p: TablePanel; reduce: boolean }) {
  return (
    <table className="font-mono text-[13.5px]">
      {p.head && (
        <thead>
          <tr className="text-left text-[11px] text-muted">
            <th className="pr-3 pb-1.5 font-semibold">{p.head[0]}</th>
            <th />
            <th className="pb-1.5 font-semibold">{p.head[1]}</th>
          </tr>
        </thead>
      )}
      <tbody>
        <AnimatePresence initial={false}>
          {p.rows.map((r) => (
            <motion.tr
              key={show(r.k)}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={spring}
            >
              <td className="py-0.5 pr-1.5">
                <span className={cn("inline-block rounded-md border px-2 py-0.5 font-semibold whitespace-nowrap transition-colors", TONE[r.tone ?? "none"])}>
                  {show(r.k)}
                </span>
              </td>
              <td className="py-0.5 pr-1.5 text-muted">→</td>
              <td className="py-0.5">
                <span className="text-ink">
                  <Val v={r.v} reduce={reduce} />
                </span>
              </td>
            </motion.tr>
          ))}
        </AnimatePresence>
      </tbody>
    </table>
  );
}

function Stack({ p, reduce }: { p: StackPanel; reduce: boolean }) {
  return (
    <div className="flex min-w-36 flex-col gap-1.5">
      <span className="text-center font-mono text-[10px] text-muted">top</span>
      <AnimatePresence initial={false}>
        {p.items.length === 0 && <span className="rounded-lg border border-dashed border-line px-3 py-2 text-center text-xs text-muted">empty</span>}
        {p.items.map((it, k) => (
          <motion.div
            key={`${p.items.length - k}-${it.label}`}
            layout={!reduce}
            initial={reduce ? false : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16, scale: 0.95 }}
            transition={spring}
            className={cn("rounded-lg border px-3 py-1.5 font-mono text-[13px] transition-colors", TONE[it.tone ?? (k === 0 ? "hi" : "none")])}
          >
            <div className="font-semibold">{it.label}</div>
            {it.detail && <div className="text-[11.5px] text-muted">{it.detail}</div>}
          </motion.div>
        ))}
      </AnimatePresence>
      <div className="h-1 rounded-full bg-line-2" />
    </div>
  );
}

function Output({ p }: { p: OutputPanel }) {
  return (
    <pre className="min-h-10 min-w-40 rounded-lg bg-[color-mix(in_oklab,var(--ink)_7%,transparent)] px-3 py-2 font-mono text-[13px] leading-relaxed text-ink">
      {p.lines.length === 0 ? <span className="text-muted">(nothing yet)</span> : p.lines.map((l, k) => (
        <motion.div key={k} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
          {l || " "}
        </motion.div>
      ))}
    </pre>
  );
}

function Code({ p }: { p: CodePanel }) {
  const lines = p.code.replace(/\n$/, "").split("\n");
  return (
    <pre className="font-mono text-[13px] leading-[1.65]">
      {lines.map((l, k) => {
        const n = k + 1;
        const now = p.line === n;
        return (
          <div
            key={k}
            className={cn(
              "relative flex rounded-md pr-3 transition-colors duration-200",
              now ? "bg-[color-mix(in_oklab,var(--viz)_20%,transparent)] text-ink" : p.marks?.includes(n) ? "bg-surface-2 text-ink-2" : "text-ink-2",
            )}
          >
            <span className={cn("w-7 shrink-0 pr-2 text-right select-none", now ? "text-[var(--viz)]" : "text-muted/60")}>{now ? "▶" : n}</span>
            <span className="whitespace-pre">{l || " "}</span>
          </div>
        );
      })}
    </pre>
  );
}

function Chain({ p, reduce }: { p: ChainPanel; reduce: boolean }) {
  const ptrAt = (k: number) =>
    Object.entries(p.pointers ?? {})
      .filter(([, at]) => at === k)
      .map(([n]) => n);
  const noneAt = p.nodes.length;
  return (
    <div className="relative">
      <div className="flex items-start">
        <AnimatePresence initial={false}>
          {p.nodes.map((n, k) => (
            <motion.div
              key={n.key ?? k}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={spring}
              className="flex items-start"
            >
              <div className="flex flex-col items-center gap-1">
                <div className={cn("flex h-11 items-stretch overflow-hidden rounded-lg border font-mono transition-colors", TONE[n.tone ?? "none"])}>
                  {p.doubly && <span className="grid w-3 place-items-center border-r border-current/20 text-[9px] opacity-50">·</span>}
                  <span className="grid min-w-9 place-items-center px-2 text-[15px] font-semibold">
                    <Val v={n.v} reduce={reduce} />
                  </span>
                  <span className="grid w-3 place-items-center border-l border-current/20 text-[9px] opacity-50">·</span>
                </div>
                <Pointers names={ptrAt(k)} layoutKey={`${p.id}-ptr`} reduce={reduce} reserve={!!p.pointers} />
              </div>
              {(k < p.nodes.length - 1 || p.none !== false) && (
                <span className="flex h-11 w-7 items-center justify-center text-[var(--viz)]">{p.doubly ? "⇄" : "→"}</span>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        {p.none !== false && p.cycleTo === undefined && (
          <div className="flex flex-col items-center gap-1">
            <span className="grid h-11 place-items-center font-mono text-[12px] text-muted">None</span>
            <Pointers names={ptrAt(noneAt)} layoutKey={`${p.id}-ptr`} reduce={reduce} reserve={!!p.pointers} />
          </div>
        )}
        {p.cycleTo !== undefined && (
          <span className="grid h-11 place-items-center font-mono text-[12px] text-[var(--viz)]">↩ back to {show(p.nodes[p.cycleTo]?.v ?? "?")}</span>
        )}
      </div>
    </div>
  );
}

/** Heap-order tree drawn in SVG. */
function Tree({ p }: { p: TreePanel }) {
  const depth = Math.max(1, Math.floor(Math.log2(p.nodes.length)) + 1);
  const W = Math.max(220, 2 ** (depth - 1) * 52);
  const H = depth * 62 + 10;
  const pos = (i: number) => {
    const d = Math.floor(Math.log2(i + 1));
    const k = i + 1 - 2 ** d;
    return { x: ((k + 0.5) / 2 ** d) * W, y: 26 + d * 62 };
  };
  const live = (i: number) => i < p.nodes.length && p.nodes[i] !== null && p.nodes[i] !== undefined;
  const fill: Record<string, string> = {
    none: "var(--elev)",
    hi: "color-mix(in oklab, var(--viz) 30%, var(--elev))",
    ok: "color-mix(in oklab, var(--success) 28%, var(--elev))",
    bad: "color-mix(in oklab, var(--danger) 28%, var(--elev))",
    dim: "transparent",
  };
  const stroke: Record<string, string> = { none: "var(--line-2)", hi: "var(--viz)", ok: "var(--success)", bad: "var(--danger)", dim: "var(--line)" };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="max-w-full" role="img" aria-label="Tree diagram">
      {p.nodes.map((_, i) => {
        if (!live(i) || i === 0) return null;
        const parent = Math.floor((i - 1) / 2);
        if (!live(parent)) return null;
        const a = pos(parent);
        const b = pos(i);
        return <line key={`e${i}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--line-2)" strokeWidth={2} />;
      })}
      {p.nodes.map((v, i) => {
        if (!live(i)) return null;
        const { x, y } = pos(i);
        const t = toneOf(i, p);
        return (
          <g key={`n${i}`} opacity={t === "dim" ? 0.4 : 1} style={{ transition: "opacity .25s" }}>
            <circle cx={x} cy={y} r={18} fill={fill[t]} stroke={stroke[t]} strokeWidth={2} style={{ transition: "fill .25s, stroke .25s" }} />
            <text x={x} y={y + 5} textAnchor="middle" fontFamily="JetBrains Mono Variable, monospace" fontSize={String(v).length > 3 ? 11 : 14} fontWeight={600} fill="var(--ink)">
              {String(v)}
            </text>
            {p.labels?.[i] && (
              <text x={x} y={y + 33} textAnchor="middle" fontFamily="JetBrains Mono Variable, monospace" fontSize={10.5} fill="var(--viz)" fontWeight={600}>
                {p.labels[i]}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function Graph({ p }: { p: GraphPanel }) {
  const W = 300;
  const H = 200;
  const at = (id: string) => {
    const n = p.nodes.find((x) => x.id === id)!;
    return { x: 22 + (n.x / 100) * (W - 44), y: 22 + (n.y / 100) * (H - 44) };
  };
  const col: Record<string, string> = { none: "var(--line-2)", hi: "var(--viz)", ok: "var(--success)", bad: "var(--danger)", dim: "var(--line)" };
  const fill: Record<string, string> = {
    none: "var(--elev)",
    hi: "color-mix(in oklab, var(--viz) 30%, var(--elev))",
    ok: "color-mix(in oklab, var(--success) 28%, var(--elev))",
    bad: "color-mix(in oklab, var(--danger) 28%, var(--elev))",
    dim: "var(--elev)",
  };
  const mk = `arrow-${p.id}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="max-w-full" role="img" aria-label="Graph diagram">
      <defs>
        {(["none", "hi", "ok", "bad", "dim"] as const).map((t) => (
          <marker
            key={t}
            id={`${mk}-${t}`}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerUnits="userSpaceOnUse"
            markerWidth="9"
            markerHeight="9"
            orient="auto-start-reverse"
          >
            <path d="M0 0 10 5 0 10z" fill={col[t]} />
          </marker>
        ))}
      </defs>
      {p.edges.map((e, k) => {
        const a = at(e.a);
        const b = at(e.b);
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const r = 17;
        const x1 = a.x + (dx / len) * r;
        const y1 = a.y + (dy / len) * r;
        const x2 = b.x - (dx / len) * (r + (p.directed ? 2 : 0));
        const y2 = b.y - (dy / len) * (r + (p.directed ? 2 : 0));
        const t = e.tone ?? "none";
        return (
          <g key={k} opacity={t === "dim" ? 0.35 : 1}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={col[t]}
              strokeWidth={t === "hi" || t === "ok" ? 3.5 : 2}
              markerEnd={p.directed ? `url(#${mk}-${t})` : undefined}
              style={{ transition: "stroke .25s" }}
            />
            {e.w !== undefined && (
              <text
                x={(a.x + b.x) / 2 + (dy / len) * 10}
                y={(a.y + b.y) / 2 - (dx / len) * 10 + 4}
                textAnchor="middle"
                fontSize={11}
                fontWeight={700}
                fontFamily="JetBrains Mono Variable, monospace"
                fill={t === "none" ? "var(--muted)" : col[t]}
              >
                {String(e.w)}
              </text>
            )}
          </g>
        );
      })}
      {p.nodes.map((n) => {
        const { x, y } = at(n.id);
        const t = n.tone ?? "none";
        return (
          <g key={n.id} opacity={t === "dim" ? 0.4 : 1}>
            <circle cx={x} cy={y} r={16} fill={fill[t]} stroke={col[t]} strokeWidth={2} style={{ transition: "fill .25s, stroke .25s" }} />
            <text x={x} y={y + 4.5} textAnchor="middle" fontSize={13} fontWeight={600} fontFamily="JetBrains Mono Variable, monospace" fill="var(--ink)">
              {n.id}
            </text>
            {n.label && (
              <text
                x={n.side === "left" ? x - 21 : n.side === "right" ? x + 21 : x}
                y={n.side === "above" ? y - 23 : n.side === "left" || n.side === "right" ? y + 4 : y + 30}
                textAnchor={n.side === "left" ? "end" : n.side === "right" ? "start" : "middle"}
                fontSize={10.5}
                fontWeight={600}
                fontFamily="JetBrains Mono Variable, monospace"
                fill="var(--viz)"
                paintOrder="stroke"
                stroke="var(--code-bg)"
                strokeWidth={3}
              >
                {n.label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function Grid({ p }: { p: GridPanel }) {
  const has = (list: [number, number][] | undefined, r: number, c: number) => !!list?.some(([a, b]) => a === r && b === c);
  const tone = (r: number, c: number): Tone | "none" =>
    has(p.bad, r, c) ? "bad" : has(p.ok, r, c) ? "ok" : has(p.hi, r, c) ? "hi" : has(p.dim, r, c) ? "dim" : "none";
  return (
    <table className="border-separate border-spacing-1 font-mono text-[13px]">
      {p.colLabels && (
        <thead>
          <tr>
            {p.rowLabels && <th />}
            {p.colLabels.map((c, k) => (
              <th key={k} className="px-1 text-[10.5px] font-semibold text-muted">
                {show(c)}
              </th>
            ))}
          </tr>
        </thead>
      )}
      <tbody>
        {p.cells.map((row, r) => (
          <tr key={r}>
            {p.rowLabels && <th className="pr-1 text-right text-[10.5px] font-semibold text-muted">{show(p.rowLabels[r])}</th>}
            {row.map((v, c) => (
              <td key={c} className={cn("h-9 min-w-9 rounded-md border px-1.5 text-center font-semibold transition-colors duration-200", TONE[tone(r, c)])}>
                {show(v)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const BOX_TONE: Record<Tone | "none", string> = {
  none: "border-line-2",
  hi: "border-[var(--viz)] bg-[color-mix(in_oklab,var(--viz)_10%,transparent)]",
  ok: "border-success/70 bg-success/10",
  bad: "border-danger/70 bg-danger/10",
  dim: "border-line opacity-45",
};

function BoxView({ b, depth }: { b: Box; depth: number }) {
  return (
    <div className={cn("min-w-0 rounded-xl border-2 p-2.5 transition-colors duration-200", BOX_TONE[b.tone ?? "none"], depth > 0 && "border-dashed")}>
      <div className={cn("mb-1.5 font-mono text-[11.5px] font-semibold", b.tone === "hi" ? "text-[var(--viz)]" : "text-muted")}>{b.label}</div>
      {b.items && b.items.length > 0 && (
        <ul className="mb-1 space-y-0.5 font-mono text-[13px] text-ink">
          {b.items.map((t, k) => (
            <li key={k} className="whitespace-pre">
              {t}
            </li>
          ))}
        </ul>
      )}
      {b.children && b.children.length > 0 && (
        <div className="mt-1.5 flex flex-wrap gap-2">
          {b.children.map((c, k) => (
            <BoxView key={k} b={c} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

function Boxes({ p }: { p: BoxesPanel }) {
  return (
    <div className="flex flex-wrap items-start gap-2.5">
      {p.boxes.map((b, k) => (
        <BoxView key={k} b={b} depth={0} />
      ))}
    </div>
  );
}

function Flow({ p }: { p: FlowPanel }) {
  const col = p.dir === "col";
  return (
    <div className={cn("flex items-center gap-1.5", col ? "flex-col" : "flex-wrap justify-center")}>
      {p.steps.map((s, k) => (
        <Fragment key={k}>
          {k > 0 && <span className={cn("text-[var(--viz)]", col && "rotate-90")}>→</span>}
          <div className={cn("rounded-lg border px-3 py-1.5 text-center transition-colors duration-200", TONE[s.tone ?? "none"])}>
            <div className="font-mono text-[13px] font-semibold whitespace-pre">{s.label}</div>
            {s.sub && <div className="text-[11.5px] text-muted">{s.sub}</div>}
          </div>
        </Fragment>
      ))}
    </div>
  );
}

function Note({ p }: { p: NotePanel }) {
  return (
    <p className={cn("max-w-72 text-[13.5px] leading-relaxed", p.tone === "bad" ? "text-danger" : p.tone === "ok" ? "text-success" : "text-ink-2")}>
      <Rich text={p.text} />
    </p>
  );
}
