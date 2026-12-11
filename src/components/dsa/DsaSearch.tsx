import { useId, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { searchItems } from "@/lib/dsa";
import { DSA_ITEMS, DSA_STEPS } from "@/data/dsa";
import { Icon } from "@/components/ui/Icon";
import { DifficultyPill } from "./bits";
import { cn } from "@/lib/cn";

/** Search every step of the roadmap by title, topic or step name. ↑/↓ to move, Enter to open, Esc to close. */
export function DsaSearch({ className, autoFocus }: { className?: string; autoFocus?: boolean }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const results = useMemo(() => searchItems(q, 8), [q]);
  const show = open && q.trim().length > 0;

  function go(i: number) {
    const it = results[i];
    if (!it) return;
    setOpen(false);
    setQ("");
    navigate(`/dsa/p/${it.id}`);
  }

  return (
    <div className={cn("relative", className)}>
      <label className="relative block">
        <span className="sr-only">Search all DSA problems</span>
        <Icon name="search" size={17} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted" />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={show}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={show && results[active] ? `${listId}-${active}` : undefined}
          autoFocus={autoFocus}
          value={q}
          placeholder={`Search ${DSA_ITEMS.length} problems and concepts…`}
          onChange={(e) => {
            setQ(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((a) => Math.min(a + 1, results.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => Math.max(a - 1, 0));
            } else if (e.key === "Enter") {
              e.preventDefault();
              go(active);
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
          className="h-11 w-full rounded-xl border border-line bg-surface pr-3 pl-10 text-sm text-ink placeholder:text-muted focus:border-dsa/60 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
      </label>

      <AnimatePresence>
        {show && (
          <motion.ul
            id={listId}
            role="listbox"
            aria-label="Search results"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="glass-strong absolute inset-x-0 top-full z-30 mt-2 max-h-[min(26rem,60vh)] overflow-y-auto rounded-2xl p-1.5 shadow-2xl"
          >
            {results.length === 0 && <li className="px-3 py-3 text-sm text-muted">No matches for "{q.trim()}".</li>}
            {results.map((it, i) => (
              <li
                key={it.id}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                onMouseDown={(e) => {
                  e.preventDefault();
                  go(i);
                }}
                onMouseEnter={() => setActive(i)}
                className={cn("flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5", i === active && "bg-surface-2")}
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-ink">{it.title}</span>
                  <span className="block truncate text-xs text-muted">
                    Step {it.step} · {DSA_STEPS[it.step - 1].title} · {it.topic}
                  </span>
                </span>
                {it.kind === "concept" ? (
                  <span className="rounded-full border border-dsa/40 px-2 py-0.5 text-[11px] font-semibold text-dsa-2">Concept</span>
                ) : (
                  <DifficultyPill difficulty={it.difficulty} />
                )}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
