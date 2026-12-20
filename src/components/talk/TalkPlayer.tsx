import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { isAsk, type Talk, type TalkAsk } from "@/content/talk";
import { CodeBlock } from "@/components/lesson/CodeBlock";
import { Rich } from "@/components/lesson/RichText";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { MithuArt } from "@/components/visual/Buddies";
import { estimateMs } from "@/lib/speech/speakable";
import { chime, chooseVoice, resetVoiceFailure, useNarrator, useVoices, VOICE_RATES } from "@/lib/speech/speaker";
import { easeOut, shake, spring } from "@/lib/motion";
import { useSettings } from "@/store/settingsStore";
import { cn } from "@/lib/cn";
import { SpokenText } from "./SpokenText";

/**
 * idle     not started: a slim "Listen" bar
 * playing  reading the current part, then moving on by itself
 * paused   stopped halfway; Play carries on from the same sentence
 * waiting  a question is open: the talk holds until it's answered
 * done     finished
 */
type Phase = "idle" | "playing" | "paused" | "waiting" | "done";

/** The audio guide: reads a lesson's talk aloud, lights up each word, and stops to ask questions. */
export function TalkPlayer({
  talk,
  tone = "lesson",
  title = `Listen to this ${tone === "dsa" ? "concept" : "lesson"}`,
  next,
  onWatch,
  watchLabel = "Watch it happen",
}: {
  talk: Talk;
  tone?: "lesson" | "dsa";
  title?: string;
  /** What to do next, shown when the talk is over. */
  next?: string;
  onWatch?: () => void;
  watchLabel?: string;
}) {
  const reduce = !!useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const [at, setAt] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  /** The same answers for code that runs later, between parts. */
  const given = useRef(answers);
  given.current = answers;
  const narrator = useNarrator(() => setPhase((p) => (p === "playing" ? "paused" : p)));
  const { say, stop } = narrator;
  const rate = useSettings((s) => s.voiceRate);
  const breath = useRef<ReturnType<typeof setTimeout>>(undefined);
  const stage = useRef<HTMLDivElement>(null);
  const playButton = useRef<HTMLButtonElement>(null);
  const started = phase !== "idle";

  const parts = useMemo(() => talk.map((p) => (typeof p === "string" ? { say: p } : p)), [talk]);
  const last = parts.length - 1;
  const part = parts[at];
  const chosen = answers[at];
  const minutes = useMemo(() => Math.max(1, Math.round(parts.reduce((ms, p) => ms + estimateMs("ask" in p ? `${p.ask} ${p.right}` : p.say), 0) / 60000)), [parts]);
  const questions = talk.filter(isAsk).length;

  useEffect(() => () => clearTimeout(breath.current), []);

  // The "Play" button is replaced by the player: keep keyboard focus on its controls.
  useEffect(() => {
    if (started) playButton.current?.focus({ preventScroll: true });
  }, [started]);

  // The stage only ever grows while it talks, so the lesson below doesn't jump up and down between parts.
  const finished = phase === "done";
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    el.style.minHeight = "";
    if (finished) return;
    let width = el.offsetWidth;
    const ro = new ResizeObserver(() => {
      if (el.offsetWidth !== width) {
        width = el.offsetWidth;
        el.style.minHeight = "";
      }
      el.style.minHeight = `${el.offsetHeight}px`;
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [started, finished]);

  /** Read part `n` aloud, then go on to the next one or wait for the answer. */
  const read = (n: number, resume = false) => {
    clearTimeout(breath.current);
    const p = parts[n];
    const choice = given.current[n];
    setAt(n);
    setPhase("playing");
    const onward = () => {
      if (n >= last) return setPhase("done");
      breath.current = setTimeout(() => read(n + 1), 500);
    };
    if (!("ask" in p)) say(p.say, onward, { resume });
    else if (choice !== undefined) say(choice === p.answer ? p.right : p.wrong, onward, { resume });
    else say(p.ask, () => setPhase("waiting"), { resume });
  };

  const pause = () => {
    clearTimeout(breath.current);
    stop();
    setPhase("paused");
  };

  const answer = (p: TalkAsk, choice: number) => {
    if (answers[at] !== undefined) return;
    const ok = choice === p.answer;
    const n = at;
    setAnswers((a) => ({ ...a, [n]: choice }));
    clearTimeout(breath.current);
    stop();
    chime(ok);
    setPhase("playing");
    // Let the two notes ring before the voice comes back.
    breath.current = setTimeout(
      () =>
        say(ok ? p.right : p.wrong, () => {
          if (n >= last) setPhase("done");
          else breath.current = setTimeout(() => read(n + 1), 700);
        }),
      380,
    );
  };

  const restart = () => {
    given.current = {};
    setAnswers({});
    read(0);
  };

  const toggle = () => {
    if (phase === "playing") pause();
    else if (phase === "done") restart();
    else read(at, true);
  };

  /** A new speed or voice takes over from the current sentence. */
  const retune = () => {
    if (phase === "playing" && narrator.text) read(at, true);
  };

  const viz = { "--viz": tone === "dsa" ? "var(--dsa)" : "var(--primary-2)" } as CSSProperties;
  const accent = tone === "dsa" ? "text-dsa-2" : "text-primary-2";

  if (phase === "idle") {
    return (
      <div style={viz} className="flex items-center gap-3.5 rounded-2xl border border-[color-mix(in_oklab,var(--viz)_35%,var(--line))] bg-surface p-3.5 sm:p-4">
        <span aria-hidden="true" className="shrink-0">
          <MithuArt size={48} talking={false} beat={-1} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display font-semibold text-ink">{title}</p>
          <p className="text-sm text-muted">
            About {minutes} min{questions > 0 && `, with ${questions} quick questions on the way`}
          </p>
        </div>
        <Button variant={tone === "dsa" ? "dsa" : "primary"} onClick={() => read(0)}>
          <Icon name="play" size={14} /> Play
        </Button>
      </div>
    );
  }

  const isPlaying = phase === "playing";
  const text = "ask" in part ? part.ask : part.say;
  const reading = narrator.text === text;

  return (
    <section
      style={viz}
      aria-label="Audio guide"
      className="overflow-hidden rounded-2xl border border-[color-mix(in_oklab,var(--viz)_35%,var(--line))] bg-surface"
    >
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <span aria-hidden="true" className="-my-1 shrink-0">
          <MithuArt size={40} talking={isPlaying && narrator.text !== null} beat={narrator.token ?? -1} mood={phase === "done" ? "happy" : "calm"} />
        </span>
        <p className="min-w-0 flex-1 truncate text-[13px] font-semibold text-ink">
          {phase === "waiting" ? "Your turn" : phase === "done" ? "That's it!" : phase === "paused" ? "Paused" : "Audio guide"}
        </p>
        <span className="font-mono text-[11px] whitespace-nowrap text-muted tabular-nums">
          <span className={cn("font-semibold", accent)}>{at + 1}</span> / {parts.length}
        </span>
      </div>

      <div ref={stage} className="min-h-44 px-4 py-5 sm:px-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={at}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: easeOut }}
            className="space-y-4"
          >
            <p className="text-[18px] leading-relaxed text-ink sm:text-[19px]">
              <SpokenText text={text} range={reading ? narrator.range : null} token={reading ? narrator.token : null} />
            </p>
            {part.code && <CodeBlock code={part.code} />}
            {"ask" in part && <Choices part={part} chosen={chosen} reduce={reduce} onPick={(c) => answer(part, c)} spoken={narrator} />}
          </motion.div>
        </AnimatePresence>

        {phase === "done" && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: easeOut }}
            className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-4"
          >
            <p className="min-w-40 flex-1 text-sm text-ink-2">{next ?? (onWatch ? "Next, watch it happen step by step, with the voice on." : "Read it once more below, then try it yourself.")}</p>
            {onWatch && (
              <Button variant={tone === "dsa" ? "dsa" : "primary"} onClick={onWatch}>
                <Icon name="eye" size={16} /> {watchLabel}
              </Button>
            )}
          </motion.div>
        )}
      </div>

      {narrator.silent && phase !== "done" && (
        <p role="status" className="border-t border-line px-4 py-2 text-[13px] text-muted">
          No voice is available in this browser, so the words light up without sound.
        </p>
      )}

      <div className="border-t border-line px-3 py-2.5">
        <div className="mb-2.5 flex gap-1" aria-hidden="true">
          {parts.map((p, k) => (
            <span
              key={k}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors duration-300",
                k < at || phase === "done" ? "bg-[color-mix(in_oklab,var(--viz)_65%,transparent)]" : k === at ? "bg-[var(--viz)]" : "ask" in p ? "bg-accent/35" : "bg-line-2",
              )}
            />
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <div className="flex items-center gap-1.5">
            <StepButton label="Previous part" icon="arrowLeft" disabled={at === 0} onClick={() => read(at - 1)} />
            <Button ref={playButton} size="sm" variant="secondary" onClick={toggle} disabled={phase === "waiting"} className="min-w-24">
              <Icon name={isPlaying ? "pause" : phase === "done" ? "reset" : "play"} size={14} /> {isPlaying ? "Pause" : phase === "done" ? "Again" : "Play"}
            </Button>
            <StepButton label="Next part" icon="arrowRight" disabled={at === last} onClick={() => read(at + 1)} />
          </div>
          <VoiceSettings rate={rate} onChange={retune} />
        </div>
      </div>
    </section>
  );
}

function StepButton({ label, icon, disabled, onClick }: { label: string; icon: "arrowLeft" | "arrowRight"; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-9 place-items-center rounded-lg text-ink-2 transition hover:bg-surface-2 active:scale-95 disabled:opacity-40"
    >
      <Icon name={icon} size={16} />
    </button>
  );
}

/** A question inside the talk. Answering it plays the explanation. */
function Choices({
  part,
  chosen,
  reduce,
  onPick,
  spoken,
}: {
  part: TalkAsk;
  chosen: number | undefined;
  reduce: boolean;
  onPick: (i: number) => void;
  spoken: ReturnType<typeof useNarrator>;
}) {
  const done = chosen !== undefined;
  const ok = chosen === part.answer;
  const reply = ok ? part.right : part.wrong;
  return (
    <div>
      <div role="group" aria-label="Answers" className="flex flex-wrap gap-2.5">
        {part.options.map((o, i) => {
          const right = done && i === part.answer;
          const miss = done && i === chosen && !ok;
          return (
            <motion.button
              key={o}
              type="button"
              disabled={done}
              onClick={() => onPick(i)}
              whileTap={done ? undefined : { scale: 0.98 }}
              animate={miss && !reduce ? shake : { x: 0 }}
              transition={spring}
              className={cn(
                "inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 py-2 text-left text-[15px] transition-colors",
                right ? "border-success/60 bg-success/10 text-ink" : miss ? "border-danger/60 bg-danger/10 text-ink" : "border-line-2 bg-elev text-ink",
                !done && "hover:border-accent/70",
                done && !right && !miss && "opacity-50",
                part.code && "font-mono text-sm",
              )}
            >
              {right && <Icon name="check" size={15} strokeWidth={3} className="shrink-0 text-success" />}
              {miss && <Icon name="x" size={15} strokeWidth={3} className="shrink-0 text-danger" />}
              <span>
                <Rich text={o} />
              </span>
            </motion.button>
          );
        })}
      </div>
      {done && (
        <motion.p
          // The voice says it; announce it only when there's no voice.
          role={spoken.silent ? "status" : undefined}
          initial={reduce ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: easeOut }}
          className="mt-4 text-[16px] leading-relaxed text-ink-2"
        >
          <SpokenText text={reply} range={spoken.text === reply ? spoken.range : null} token={spoken.text === reply ? spoken.token : null} />
        </motion.p>
      )}
    </div>
  );
}

/** "Microsoft Heera - English (India)" → "Heera (en-IN)". */
function voiceLabel(v: SpeechSynthesisVoice) {
  const name = v.name
    .replace(/^(Microsoft|Google|Apple)\s+/i, "")
    .replace(/\s+-\s+English.*$/i, "")
    .replace(/\s*\((Natural|Enhanced|Premium)\)/i, "")
    .trim();
  return /english/i.test(name) ? name : `${name} (${v.lang.replace("_", "-")})`;
}

function VoiceSettings({ rate, onChange }: { rate: number; onChange: () => void }) {
  const voices = useVoices();
  const saved = useSettings((s) => s.voiceURI);
  const setVoice = useSettings((s) => s.setVoice);
  const setRate = useSettings((s) => s.setVoiceRate);
  const current = chooseVoice(saved);
  const select = "h-8 rounded-lg border border-line bg-surface-2 px-2 text-[13px] text-ink-2 hover:border-line-2 focus-visible:outline-2 focus-visible:outline-accent";
  return (
    <div className="flex min-w-0 items-center gap-1.5">
      <select
        aria-label="Speaking speed"
        value={rate}
        onChange={(e) => {
          setRate(Number(e.target.value));
          onChange();
        }}
        className={select}
      >
        {VOICE_RATES.map((r) => (
          <option key={r} value={r}>
            {r}×
          </option>
        ))}
      </select>
      {voices.length > 1 && (
        <select
          aria-label="Voice"
          value={current?.voiceURI ?? ""}
          onChange={(e) => {
            resetVoiceFailure();
            setVoice(e.target.value);
            onChange();
          }}
          className={cn(select, "max-w-36 min-w-0 truncate sm:max-w-44")}
        >
          {voices.map((v) => (
            <option key={v.voiceURI} value={v.voiceURI}>
              {voiceLabel(v)}
            </option>
          ))}
        </select>
      )}
    </div>
  );
}
