import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

interface Session {
  start: number;
  minutes: 30 | 45;
  solvedAt?: number;
}

const key = (id: string) => `pypath-interview-${id}`;

/** Interview mode for one problem: a 30/45-minute timer with hints and solutions hidden. Survives a reload (sessionStorage). */
export function useInterview(id: string) {
  const [session, setSession] = useState<Session | null>(() => {
    try {
      const raw = sessionStorage.getItem(key(id));
      return raw ? (JSON.parse(raw) as Session) : null;
    } catch {
      return null;
    }
  });
  const save = useCallback(
    (s: Session | null) => {
      setSession(s);
      try {
        if (s) sessionStorage.setItem(key(id), JSON.stringify(s));
        else sessionStorage.removeItem(key(id));
      } catch {
        /* private mode: keep it in memory */
      }
    },
    [id],
  );
  return {
    session,
    active: !!session,
    start: (minutes: 30 | 45) => save({ start: Date.now(), minutes }),
    end: () => save(null),
    markSolved: () => {
      if (session && !session.solvedAt) save({ ...session, solvedAt: Date.now() });
    },
  };
}

export type InterviewApi = ReturnType<typeof useInterview>;

export function InterviewButton({ api, onOpen }: { api: InterviewApi; onOpen: () => void }) {
  if (api.active) return null;
  return (
    <Button variant="secondary" size="sm" onClick={onOpen}>
      <Icon name="clock" size={15} /> Interview mode
    </Button>
  );
}

/** The chooser (when opening) and the live timer bar (when running). */
export function InterviewPanel({ api, choosing, onClose }: { api: InterviewApi; choosing: boolean; onClose: () => void }) {
  const reduce = useReducedMotion();
  const [now, setNow] = useState(() => Date.now());
  const s = api.session;
  useEffect(() => {
    if (!s || s.solvedAt) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [s]);

  return (
    <AnimatePresence initial={false}>
      {s ? (
        <TimerBar key="bar" session={s} now={s.solvedAt ?? now} onEnd={api.end} reduce={!!reduce} />
      ) : choosing ? (
        <motion.div
          key="choose"
          initial={reduce ? false : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-dsa/30 bg-dsa/8 px-4 py-3"
        >
          <Icon name="clock" size={18} className="text-dsa-2" />
          <p className="min-w-0 flex-1 text-sm text-ink-2">
            Practise like a real interview: a timer runs, and hints and solutions are hidden until you end it.
          </p>
          <div className="flex gap-2">
            <Button size="sm" variant="dsa" onClick={() => (api.start(30), onClose())}>
              Start 30 min
            </Button>
            <Button size="sm" variant="secondary" onClick={() => (api.start(45), onClose())}>
              45 min
            </Button>
            <Button size="sm" variant="ghost" onClick={onClose} aria-label="Cancel">
              <Icon name="x" size={15} />
            </Button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function TimerBar({ session, now, onEnd, reduce }: { session: Session; now: number; onEnd: () => void; reduce: boolean }) {
  const total = session.minutes * 60_000;
  const used = Math.max(0, now - session.start);
  const left = Math.max(0, total - used);
  const over = left === 0 && !session.solvedAt;
  const fmt = (ms: number) => {
    const sec = Math.round(ms / 1000);
    return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
  };
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      className={cn(
        "mt-4 overflow-hidden rounded-xl border px-4 py-3",
        session.solvedAt ? "border-success/40 bg-success/8" : over ? "border-danger/40 bg-danger/8" : "border-dsa/30 bg-dsa/8",
      )}
      role="timer"
      aria-label="Interview timer"
    >
      <div className="flex flex-wrap items-center gap-3">
        <Icon name="clock" size={18} className={session.solvedAt ? "text-success" : over ? "text-danger" : "text-dsa-2"} />
        <p className="min-w-0 flex-1 text-sm">
          <span className="font-semibold text-ink">Interview mode</span>
          <span className="text-ink-2">
            {session.solvedAt
              ? ` · solved in ${fmt(session.solvedAt - session.start)}. Nice work!`
              : over
                ? " · time's up. Finish your thought and submit."
                : " · hints and solutions are hidden."}
          </span>
        </p>
        {!session.solvedAt && <span className={cn("font-mono text-lg font-semibold tabular-nums", over ? "text-danger" : "text-ink")}>{fmt(left)}</span>}
        <Button size="sm" variant="secondary" onClick={onEnd}>
          End
        </Button>
      </div>
      {!session.solvedAt && (
        <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-surface-2">
          <div className={cn("h-full origin-left rounded-full", over ? "bg-danger" : "bg-dsa")} style={{ transform: `scaleX(${left / total})` }} />
        </div>
      )}
    </motion.div>
  );
}
