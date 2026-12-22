import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { LESSONS, levelInfo } from "@/content";
import { CHALLENGES } from "@/content/challenges";
import { DSA_ITEMS, DSA_STEPS } from "@/data/dsa";
import { useProgress } from "@/store/progressStore";
import { useDsa } from "@/store/dsaStore";
import { currentLessonId, isUnlocked } from "@/lib/unlock";
import { dsaGate } from "@/lib/dsaGate";
import { Icon, type IconName } from "@/components/ui/Icon";
import { DifficultyPill } from "@/components/dsa/bits";
import { cn } from "@/lib/cn";
import { usePalette } from "./palette";
import { openShortcuts } from "@/components/help/ShortcutsHost";

type Kind = "page" | "lesson" | "challenge" | "dsa";

interface Entry {
  key: string;
  kind: Kind;
  title: string;
  sub: string;
  to: string;
  icon: IconName;
  /** Lower-cased text the query words are matched against. */
  hay: string;
  /** The lesson or DSA item id, for lock and status checks. */
  ref?: string;
  pill?: ReactNode;
}

const GROUPS: { kind: Kind; label: string; limit: number }[] = [
  { kind: "page", label: "Pages", limit: 4 },
  { kind: "lesson", label: "Python lessons", limit: 6 },
  { kind: "challenge", label: "Practice challenges", limit: 5 },
  { kind: "dsa", label: "DSA problems", limit: 8 },
];

const PAGES: Omit<Entry, "kind" | "hay" | "key">[] = [
  { title: "Python skill map", sub: "Every lesson, level by level", to: "/learn", icon: "map" },
  { title: "DSA roadmap", sub: "20 steps, 400+ problems", to: "/dsa", icon: "route" },
  { title: "Practice arena", sub: "Extra challenges by topic", to: "/practice", icon: "target" },
  { title: "Playground", sub: "Write and run any Python", to: "/playground", icon: "code" },
  { title: "Progress", sub: "XP, streak, badges, backup", to: "/progress", icon: "trophy" },
  { title: "Daily review", sub: "Refresh finished lessons", to: "/review", icon: "reset" },
  { title: "Which technique? drill", sub: "Spot the pattern behind a DSA problem", to: "/dsa/drill", icon: "bulb" },
  { title: "DSA quick test", sub: "Unlock the DSA track early", to: "/dsa/unlock", icon: "sparkles" },
  { title: "About PyPath", sub: "How it works", to: "/about", icon: "info" },
];

let ENTRIES: Entry[] | null = null;

function entries(): Entry[] {
  if (ENTRIES) return ENTRIES;
  const out: Entry[] = PAGES.map((p) => ({ ...p, kind: "page", key: `page:${p.to}`, hay: `${p.title} ${p.sub}`.toLowerCase() }));
  for (const l of LESSONS) {
    const level = levelInfo(l.level);
    const sub = `Level ${l.level} · ${level.name}${l.topic === level.name ? "" : ` · ${l.topic}`}`;
    out.push({ key: `lesson:${l.id}`, kind: "lesson", title: l.title, sub, to: `/lesson/${l.id}`, icon: "book", ref: l.id, hay: `${l.title} ${l.summary} ${sub}`.toLowerCase() });
  }
  for (const c of CHALLENGES) {
    const sub = `Level ${c.level} · ${c.topic} · ${c.difficulty}`;
    out.push({ key: `challenge:${c.id}`, kind: "challenge", title: c.title, sub, to: `/practice/${c.id}`, icon: "target", hay: `${c.title} ${sub}`.toLowerCase() });
  }
  for (const it of DSA_ITEMS) {
    const step = DSA_STEPS[it.step - 1];
    const sub = `Step ${it.step} · ${step.title} · ${it.topic}`;
    out.push({
      key: `dsa:${it.id}`,
      kind: "dsa",
      title: it.title,
      sub,
      to: `/dsa/p/${it.id}`,
      icon: it.kind === "concept" ? "bulb" : "layers",
      ref: it.id,
      hay: `${it.title} ${sub} ${it.difficulty ?? ""}`.toLowerCase(),
      pill:
        it.kind === "concept" ? (
          <span className="rounded-full border border-dsa/40 px-2 py-0.5 text-[11px] font-semibold text-dsa-2">Concept</span>
        ) : (
          <DifficultyPill difficulty={it.difficulty} />
        ),
    });
  }
  ENTRIES = out;
  return out;
}

/** Every query word must appear; titles that start with or contain the query rank first. */
function search(query: string): { kind: Kind; label: string; items: Entry[] }[] {
  const q = query.trim().toLowerCase();
  const words = q.split(/\s+/).filter(Boolean);
  const byKind = new Map<Kind, { e: Entry; score: number; i: number }[]>();
  entries().forEach((e, i) => {
    if (!words.every((w) => e.hay.includes(w))) return;
    const title = e.title.toLowerCase();
    const score = title === q ? 0 : title.startsWith(q) ? 1 : title.includes(q) ? 2 : words.every((w) => title.includes(w)) ? 3 : 4;
    const list = byKind.get(e.kind) ?? [];
    list.push({ e, score, i });
    byKind.set(e.kind, list);
  });
  const groups = GROUPS.flatMap((g) => {
    const list = byKind.get(g.kind);
    if (!list) return [];
    list.sort((a, b) => a.score - b.score || a.i - b.i);
    return [{ ...g, best: list[0].score, items: list.slice(0, g.limit).map((x) => x.e) }];
  });
  // Groups keep their usual order, except that a group with a much better match moves up.
  return groups.sort((a, b) => a.best - b.best || GROUPS.findIndex((g) => g.kind === a.kind) - GROUPS.findIndex((g) => g.kind === b.kind));
}

/** Ctrl+K search over pages, lessons, practice challenges and the DSA roadmap. */
export default function CommandPalette() {
  const setOpen = usePalette((s) => s.setOpen);
  const navigate = useNavigate();
  const completed = useProgress((s) => s.completed);
  const dsa = useDsa((s) => s.items);
  const lastItem = useDsa((s) => s.lastItem);
  const quickTest = useDsa((s) => !!s.quickTest?.passed);
  const dsaOpen = dsaGate(completed, quickTest).unlocked;
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const groups = useMemo(() => {
    if (q.trim()) return search(q);
    // Empty query: where you left off, then the main pages.
    const all = entries();
    const lesson = all.find((e) => e.key === `lesson:${currentLessonId(completed)}`);
    const problem = lastItem ? all.find((e) => e.key === `dsa:${lastItem}`) : undefined;
    const resume = [lesson, problem].filter((e): e is Entry => !!e);
    return [
      ...(resume.length ? [{ kind: "lesson" as Kind, label: "Continue", items: resume }] : []),
      { kind: "page" as Kind, label: "Go to", items: all.filter((e) => e.kind === "page") },
    ];
  }, [q, completed, lastItem]);
  const flat = groups.flatMap((g) => g.items);

  // Restore focus to whatever had it before the palette opened.
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    inputRef.current?.focus();
    return () => before?.focus?.({ preventScroll: true });
  }, []);

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  function go(i: number) {
    const e = flat[i];
    if (!e) return;
    setOpen(false);
    navigate(e.to);
  }

  function locked(e: Entry) {
    if (e.kind === "lesson") return !isUnlocked(e.ref!, completed);
    if (e.kind === "dsa") return !dsaOpen;
    return false;
  }

  function done(e: Entry) {
    if (e.kind === "lesson") return !!completed[e.ref!];
    if (e.kind === "dsa") return dsa[e.ref!]?.status === "solved";
    return false;
  }

  let index = -1;
  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-start justify-center px-3 pt-[8vh] sm:pt-[12vh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      <div className="absolute inset-0 bg-black/55 backdrop-blur-sm" onClick={() => setOpen(false)} aria-hidden="true" />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Search PyPath"
        initial={{ opacity: 0, y: -12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
        className="glass-strong relative flex max-h-[min(36rem,80vh)] w-full max-w-xl flex-col overflow-hidden rounded-2xl shadow-2xl"
      >
        <label className="relative flex shrink-0 items-center border-b border-line">
          <span className="sr-only">Search lessons, challenges, DSA problems and pages</span>
          <Icon name="search" size={18} className="pointer-events-none absolute left-4 text-muted" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={flat[active] ? `${listId}-${active}` : undefined}
            autoComplete="off"
            spellCheck={false}
            value={q}
            placeholder="Search lessons, problems, pages…"
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => (flat.length ? (a + 1) % flat.length : 0));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => (flat.length ? (a - 1 + flat.length) % flat.length : 0));
              } else if (e.key === "Enter") {
                e.preventDefault();
                go(active);
              } else if (e.key === "Escape") {
                e.preventDefault();
                setOpen(false);
              } else if (e.key === "Tab") {
                // Focus stays in the dialog: the input is its only stop.
                e.preventDefault();
              }
            }}
            className="h-14 w-full bg-transparent pr-16 pl-12 text-[15px] text-ink placeholder:text-muted focus:outline-none"
          />
          <kbd className="absolute right-4 rounded-md border border-line px-1.5 py-0.5 font-mono text-[11px] text-muted">Esc</kbd>
        </label>

        <div ref={listRef} id={listId} role="listbox" aria-label="Results" className="min-h-0 flex-1 overflow-y-auto p-1.5">
          {flat.length === 0 && (
            <p className="px-3 py-6 text-center text-sm text-muted">
              No matches for "{q.trim()}". Try a topic like <span className="text-ink-2">loops</span> or <span className="text-ink-2">binary search</span>.
            </p>
          )}
          {groups.map((g) => (
            <div key={g.label} role="group" aria-label={g.label} className="mb-1">
              <div className="px-3 pt-2 pb-1 text-[11px] font-semibold tracking-wider text-muted uppercase">{g.label}</div>
              {g.items.map((e) => {
                index += 1;
                const i = index;
                const isLocked = locked(e);
                const isDone = done(e);
                return (
                  <div
                    key={e.key}
                    id={`${listId}-${i}`}
                    data-index={i}
                    role="option"
                    aria-selected={i === active}
                    onMouseDown={(ev) => {
                      ev.preventDefault();
                      go(i);
                    }}
                    onMouseMove={() => i !== active && setActive(i)}
                    className={cn("flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5", i === active && "bg-surface-2")}
                  >
                    <span
                      className={cn(
                        "grid size-8 shrink-0 place-items-center rounded-lg border border-line",
                        e.kind === "dsa" ? "text-dsa-2" : e.kind === "challenge" ? "text-accent-ink" : "text-primary",
                      )}
                    >
                      <Icon name={e.icon} size={16} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-ink">{e.title}</span>
                      <span className="block truncate text-xs text-muted">{e.sub}</span>
                    </span>
                    {isDone && (
                      <span className="text-success" title="Done">
                        <Icon name="check" size={16} aria-label="Done" />
                      </span>
                    )}
                    {isLocked && (
                      <span className="text-muted" title="Locked">
                        <Icon name="lock" size={15} aria-label="Locked" />
                      </span>
                    )}
                    {e.pill}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <div className="hidden shrink-0 items-center gap-4 border-t border-line px-4 py-2 text-[11.5px] text-muted sm:flex">
          <span>
            <kbd className="font-mono">↑</kbd> <kbd className="font-mono">↓</kbd> move
          </span>
          <span>
            <kbd className="font-mono">Enter</kbd> open
          </span>
          <span>
            <kbd className="font-mono">Esc</kbd> close
          </span>
          <button
            type="button"
            onMouseDown={(ev) => ev.preventDefault()}
            onClick={() => {
              setOpen(false);
              openShortcuts();
            }}
            className="rounded transition-colors hover:text-ink"
          >
            <kbd className="font-mono">?</kbd> all shortcuts
          </button>
          <span className="ml-auto">
            {LESSONS.length} lessons · {CHALLENGES.length} challenges · {DSA_ITEMS.length} DSA items
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
