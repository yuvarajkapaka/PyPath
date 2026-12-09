/**
 * Shared look for the step-by-step visuals ("Picture it" scenes, the Visualize player and the DSA
 * structure views): value colours, the highlight ripple, pointer pins and small drawings per kind.
 * Colours come from the `.scene` CSS variables (src/styles/index.css), so wrap users in `.scene`.
 */
import type { CSSProperties, ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Panel, Shown, Tone } from "@/content/visual";

/** A lively spring for things that land (pushes, new cells, pointers). */
export const bouncy = { type: "spring", stiffness: 520, damping: 20 } as const;

/** Ripple colour per tone (none/dim don't ripple). */
export const RING: Record<Tone | "none", string | null> = { hi: "var(--viz)", ok: "var(--success)", bad: "var(--danger)", none: null, dim: null };

export type IlloKind = Panel["kind"];

/** The drawing (and `--k-*` colour) for a data-structure kind from the DSA views. */
export function dsKind(k: string): IlloKind {
  switch (k) {
    case "array":
    case "set":
    case "queue":
      return "row";
    case "map":
      return "table";
    case "linked":
      return "chain";
    case "heap":
    case "trie":
    case "rec":
      return "tree";
    case "stack":
    case "graph":
    case "grid":
      return k;
    default:
      return "boxes";
  }
}

/** A pointer flag: a little triangle and a coloured name, pointing up at what's above it. */
export function Pin({ name, color }: { name: string; color?: string }) {
  const c = color ?? ptrColor(name);
  return (
    <span className="flex flex-col items-center" style={{ color: c }}>
      <svg width="10" height="7" viewBox="0 0 10 7" aria-hidden="true">
        <path d="M5 0 10 7H0Z" fill="currentColor" />
      </svg>
      <span
        className="rounded-full px-1.5 font-mono text-[10.5px] leading-[16px] font-bold whitespace-nowrap"
        style={{ background: `color-mix(in oklab, ${c} 18%, transparent)`, boxShadow: `inset 0 0 0 1px color-mix(in oklab, ${c} 50%, transparent)` }}
      >
        {name}
      </span>
    </span>
  );
}

/** Colour a value the way the code editor colours it: strings green, numbers orange, True/False/None like keywords. */
export function valClass(v: Shown): string {
  if (typeof v === "number") return "tok-number";
  const s = v.trim();
  if (/^[rbfRBF]{0,2}(["']).*\1$/s.test(s)) return "tok-string";
  if (/^-?\d[\d_]*(\.\d+)?(e-?\d+)?$/.test(s)) return "tok-number";
  if (s === "True" || s === "False" || s === "None") return "tok-keyword";
  return "";
}


/** A ring that ripples out once when a highlighted cell lights up or changes. */
export function Ping({ sig, tone = "hi", color: c }: { sig: string; tone?: Tone | "none"; color?: string }) {
  const reduce = useReducedMotion();
  const color = c ?? RING[tone];
  if (reduce || !color) return null;
  return (
    <span
      key={sig}
      aria-hidden="true"
      // A spreading shadow (CSS), not a scale: transforms would make the panel scroll sideways.
      className="scene-ping pointer-events-none absolute inset-0 rounded-[inherit]"
      style={{ "--ping": color } as CSSProperties}
    />
  );
}


/** A stable colour per pointer name, so `i` keeps its colour from step to step. */
export function ptrColor(name: string) {
  let h = 7;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % 997;
  return `var(--p${h % 6})`;
}


/** Little dots flying out of the "All steps seen" badge. */
export function Burst() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0">
      {Array.from({ length: 10 }, (_, k) => {
        const a = (k / 10) * Math.PI * 2;
        return (
          <motion.span
            key={k}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: Math.cos(a) * 46, y: Math.sin(a) * 22, opacity: 0, scale: 0.4 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="absolute top-1/2 left-1/2 size-1.5 rounded-full"
            style={{ background: `var(--p${k % 6})` }}
          />
        );
      })}
    </span>
  );
}


/** Small two-tone drawings, one per panel kind. */
export function Illo({ kind, size = 15 }: { kind: IlloKind; size?: number }) {
  const soft = { fill: "currentColor", fillOpacity: 0.28 };
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  let body: ReactNode;
  switch (kind) {
    case "vars":
      body = (
        <>
          <path d="M3.5 4.5h7.2l9 9-6.3 6.3-9-9.1V4.5Z" {...common} {...soft} />
          <circle cx="7.6" cy="8.5" r="1.4" {...common} />
        </>
      );
      break;
    case "row":
      body = (
        <>
          <rect x="2" y="8" width="6" height="8" rx="1.5" {...common} {...soft} />
          <rect x="9" y="8" width="6" height="8" rx="1.5" {...common} />
          <rect x="16" y="8" width="6" height="8" rx="1.5" {...common} />
        </>
      );
      break;
    case "table":
      body = (
        <>
          <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" {...common} />
          <path d="M3.5 9h17" {...common} />
          <path d="M10 9v11.5" {...common} />
          <rect x="4.5" y="4.5" width="15" height="3.5" rx="1" fill="currentColor" fillOpacity={0.28} />
        </>
      );
      break;
    case "stack":
      body = (
        <>
          <rect x="4" y="15.5" width="16" height="4.5" rx="1.5" {...common} />
          <rect x="5" y="10" width="14" height="4.5" rx="1.5" {...common} />
          <rect x="6" y="4.5" width="12" height="4.5" rx="1.5" {...common} {...soft} />
        </>
      );
      break;
    case "output":
      body = (
        <>
          <rect x="2.5" y="4" width="19" height="16" rx="2.5" {...common} {...soft} />
          <path d="m6.5 9.5 3 2.5-3 2.5M12 15h5" {...common} />
        </>
      );
      break;
    case "code":
      body = <path d="M9 4.5c-2 0-2.8 1-2.8 2.8v2.4L4.2 12l2 2.3v2.4c0 1.8.8 2.8 2.8 2.8m6-15c2 0 2.8 1 2.8 2.8v2.4l2 2.3-2 2.3v2.4c0 1.8-.8 2.8-2.8 2.8" {...common} />;
      break;
    case "chain":
      body = (
        <>
          <rect x="1.8" y="8.5" width="8" height="7" rx="3.5" {...common} {...soft} />
          <rect x="14.2" y="8.5" width="8" height="7" rx="3.5" {...common} />
          <path d="M9.8 12h4.4" {...common} />
        </>
      );
      break;
    case "tree":
      body = (
        <>
          <path d="M12 7.5 6.5 16M12 7.5l5.5 8.5" {...common} />
          <circle cx="12" cy="5.5" r="2.6" {...common} {...soft} />
          <circle cx="6" cy="18" r="2.6" {...common} />
          <circle cx="18" cy="18" r="2.6" {...common} />
        </>
      );
      break;
    case "graph":
      body = (
        <>
          <path d="M6.5 7.5 17 5.5M6 9l5 8.5M17.5 7.5l1 7M13.5 19l4-2.5" {...common} />
          <circle cx="5" cy="7.5" r="2.3" {...common} {...soft} />
          <circle cx="18.5" cy="5.3" r="2.3" {...common} />
          <circle cx="12" cy="19" r="2.3" {...common} />
          <circle cx="19" cy="16" r="2.3" {...common} />
        </>
      );
      break;
    case "grid":
      body = (
        <>
          <rect x="3.5" y="3.5" width="17" height="17" rx="2" {...common} />
          <path d="M9.2 3.5v17M14.8 3.5v17M3.5 9.2h17M3.5 14.8h17" {...common} strokeWidth={1.2} />
          <rect x="9.2" y="9.2" width="5.6" height="5.6" fill="currentColor" fillOpacity={0.35} />
        </>
      );
      break;
    case "boxes":
      body = (
        <>
          <rect x="3" y="3" width="18" height="18" rx="3" {...common} />
          <rect x="7" y="9" width="10" height="8.5" rx="2" {...common} {...soft} strokeDasharray="2.5 2" />
        </>
      );
      break;
    case "flow":
      body = (
        <>
          <circle cx="4.5" cy="12" r="2.4" {...common} {...soft} />
          <rect x="9.5" y="9" width="5" height="6" rx="1.3" {...common} />
          <circle cx="19.5" cy="12" r="2.4" {...common} />
          <path d="M7 12h2.3M14.7 12h2.3" {...common} />
        </>
      );
      break;
    case "note":
      body = <path d="M9 18h6m-5 3h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z" {...common} {...soft} />;
      break;
  }
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      {body}
    </svg>
  );
}

