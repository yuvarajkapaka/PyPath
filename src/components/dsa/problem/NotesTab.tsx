import { useEffect, useId, useState } from "react";
import { Segmented } from "@/components/ui/Segmented";
import { Icon } from "@/components/ui/Icon";
import { StatusIcon, STATUS_LABEL } from "@/components/dsa/bits";
import { statusOf, useDsa, type DsaStatus } from "@/store/dsaStore";
import { cn } from "@/lib/cn";

const STATUSES: DsaStatus[] = ["not-started", "attempted", "solved", "revisit"];

/** Notes (saved as you type), status, the revision star and the attempt history. */
export function NotesTab({ id }: { id: string }) {
  const p = useDsa((s) => s.items[id]);
  const setStatus = useDsa((s) => s.setStatus);
  const toggleStar = useDsa((s) => s.toggleStar);
  const saveNotes = useDsa((s) => s.saveNotes);
  const [text, setText] = useState(p?.notes ?? "");
  const [saved, setSaved] = useState(true);
  const notesId = useId();

  useEffect(() => {
    if (saved) return;
    const t = setTimeout(() => {
      saveNotes(id, text);
      setSaved(true);
    }, 500);
    return () => clearTimeout(t);
  }, [text, saved, id, saveNotes]);

  const attempts = [...(p?.attempts ?? [])].reverse();
  return (
    <div className="space-y-7">
      <section>
        <h2 className="font-display text-base font-semibold">Status</h2>
        <Segmented
          className="mt-2"
          layoutId={`status-${id}`}
          label="Status"
          value={statusOf(p)}
          onChange={(v) => setStatus(id, v)}
          options={STATUSES.map((s) => ({
            value: s,
            label: (
              <>
                <StatusIcon status={s} size={14} /> {STATUS_LABEL[s]}
              </>
            ),
          }))}
        />
        <label className="mt-3 flex w-fit cursor-pointer items-center gap-2 text-sm text-ink-2">
          <input type="checkbox" checked={!!p?.starred} onChange={() => toggleStar(id)} className="size-4 accent-[var(--dsa)]" />
          <Icon name="star" size={15} className={p?.starred ? "text-accent" : "text-muted"} />
          Add to my revision list
        </label>
      </section>

      <section>
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor={notesId} className="font-display text-base font-semibold">
            My notes
          </label>
          <span className="text-xs text-muted" aria-live="polite">
            {saved ? (text ? "Saved" : "") : "Saving…"}
          </span>
        </div>
        <textarea
          id={notesId}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setSaved(false);
          }}
          onBlur={() => {
            saveNotes(id, text);
            setSaved(true);
          }}
          rows={7}
          placeholder="The trick, the edge case that caught you, what to remember next time…"
          className="mt-2 w-full resize-y rounded-xl border border-line bg-surface px-3.5 py-3 text-[15px] text-ink placeholder:text-muted focus:border-dsa focus:outline-none"
        />
      </section>

      <section>
        <h2 className="font-display text-base font-semibold">Attempts</h2>
        {attempts.length === 0 ? (
          <p className="mt-2 text-sm text-muted">No submissions yet. Press Submit to run every test.</p>
        ) : (
          <ol className="mt-2 divide-y divide-line rounded-xl border border-line bg-surface">
            {attempts.map((a, i) => (
              <li key={a.at + "-" + i} className="flex items-center gap-3 px-3.5 py-2.5 text-sm">
                <span
                  className={cn(
                    "grid size-5 shrink-0 place-items-center rounded-full",
                    a.ok ? "bg-success text-[#08130d]" : a.tle ? "bg-accent text-[#1a1400]" : "bg-danger text-white",
                  )}
                >
                  <Icon name={a.ok ? "check" : a.tle ? "clock" : "x"} size={11} strokeWidth={3} />
                </span>
                <span className="flex-1 text-ink-2">
                  {a.ok ? "Accepted" : a.tle ? "Too slow" : "Not yet"} · {a.passed}/{a.total} tests
                </span>
                <time dateTime={new Date(a.at).toISOString()} className="text-xs text-muted">
                  {timeAgo(a.at)}
                </time>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}

function timeAgo(t: number) {
  const s = Math.round((Date.now() - t) / 1000);
  if (s < 60) return "just now";
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.round(h / 24);
  return d === 1 ? "yesterday" : `${d} days ago`;
}
