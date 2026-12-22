import { createContext, Fragment, useContext, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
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
import { tokenLines } from "@/components/editor/StaticCode";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { bouncy, Burst, Illo, Pin, Ping, RING, valClass } from "./fx";
import { aimWords, restAim } from "./aim";
import { BinduArt, MithuArt, MithuOnStage, usePerch, type Mood } from "./Buddies";
import { quizSteps, sceneQuestion, type SceneQuestion } from "./predict";
import { BINDU_PASS, binduCheer, binduRight, binduWrong, MITHU_SKIP, mithuRight, mithuWrong, outro, quizOpen, think } from "./reactions";
import { press, shake } from "@/lib/motion";
import { useNarrator, VOICE_RATES } from "@/lib/speech/speaker";
import { SpokenText } from "@/components/talk/SpokenText";
import { useSettings } from "@/store/settingsStore";
import type { ChatLine } from "@/content/chat";

const spring = { type: "spring", stiffness: 420, damping: 32 } as const;

/** Cell/box colours for each tone. `--viz` is the accent (blue for lessons, violet for DSA). */
const TONE: Record<Tone | "none", string> = {
  none: "border-line-2 bg-elev/70 text-ink-2",
  hi: "border-[var(--viz)] bg-[linear-gradient(160deg,color-mix(in_oklab,var(--viz)_34%,transparent),color-mix(in_oklab,var(--viz)_12%,transparent))] text-ink shadow-[0_0_0_3px_color-mix(in_oklab,var(--viz)_22%,transparent),0_6px_18px_-6px_color-mix(in_oklab,var(--viz)_70%,transparent)]",
  ok: "border-success/80 bg-[linear-gradient(160deg,color-mix(in_oklab,var(--success)_28%,transparent),color-mix(in_oklab,var(--success)_10%,transparent))] text-ink shadow-[0_6px_18px_-8px_color-mix(in_oklab,var(--success)_70%,transparent)]",
  bad: "border-danger/80 bg-[linear-gradient(160deg,color-mix(in_oklab,var(--danger)_28%,transparent),color-mix(in_oklab,var(--danger)_10%,transparent))] text-ink shadow-[0_6px_18px_-8px_color-mix(in_oklab,var(--danger)_70%,transparent)]",
  dim: "border-line bg-transparent text-muted opacity-45",
};

function toneOf(i: number, p: { hi?: number[]; ok?: number[]; bad?: number[]; dim?: number[] }): Tone | "none" {
  if (p.bad?.includes(i)) return "bad";
  if (p.ok?.includes(i)) return "ok";
  if (p.hi?.includes(i)) return "hi";
  if (p.dim?.includes(i)) return "dim";
  return "none";
}

/** Lets a code panel jump to the step where one of its lines runs. */
const SceneCtx = createContext<{ reduce: boolean; jump: (panelId: string, line: number) => number | null }>({ reduce: false, jump: () => null });

/** Set by SceneVisual: go to a step (used by code lines). */
const JumpCtx = createContext<(step: number) => void>(() => {});

/** The pause between two lines, and between two steps. */
const BREATH = 260;
const STEP_GAP = 500;
/** A quiz the learner skipped: it counts neither way. */
const SKIP = "\u0000skip";

type Ask = NonNullable<ChatLine["ask"]>;

/**
 * A step-by-step picture made of panels, explained by two buddies: Mithu talks and points at each thing
 * as he names it, Bindu asks the questions (src/content/chat.ts; without a chat Mithu reads the caption).
 * Play, step with the buttons, swipe, or use ←/→/Space when focused. Playing moves on when they've
 * finished talking. With Sound off they still talk, in words only. Raising `narrate` (the audio guide's
 * "Watch it happen") plays the picture from the start.
 */
export function SceneVisual({ visual, tone = "lesson", narrate = 0 }: { visual: Scene; tone?: "lesson" | "dsa"; narrate?: number }) {
  const reduce = !!useReducedMotion();
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [touched, setTouched] = useState(false);
  const [finished, setFinished] = useState(0);
  /** Predict mode: before each step that changes a value, guess the new value first. */
  const [predict, setPredict] = useState(false);
  const [picked, setPicked] = useState<Record<number, string>>({});
  const [nudge, setNudge] = useState(0);
  /** Bindu's questions to the learner ("B?: " lines): "step:line" → the choice picked, -1 for "Tell me, Mithu". */
  const [said, setSaid] = useState<Record<string, number>>({});
  const saidRef = useRef(said);
  saidRef.current = said;
  /** Bindu's question that waits for the learner, and how the conversation carries on once it's answered. */
  const [waiting, setWaiting] = useState<{ step: number; k: number; ask: Ask } | null>(null);
  const carryOn = useRef<(() => void) | null>(null);
  /** The learner's answer to Bindu: shown while she reacts and Mithu explains. */
  const [reply, setReply] = useState<{ step: number; k: number; line: ChatLine; ask: Ask; picked: number } | null>(null);
  /** Playing stopped on this step for a quiz: once it's answered, it plays on by itself. */
  const [resumeAt, setResumeAt] = useState<number | null>(null);
  /** → was pressed on a quiz step before Mithu asked: show the question now. */
  const [early, setEarly] = useState(-1);
  const outroSaid = useRef(false);
  const frames = visual.frames;
  const last = frames.length - 1;
  const f = frames[Math.min(i, last)];
  const ref = useRef<HTMLElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const voice = useSettings((s) => s.buddyVoice);
  const setVoice = useSettings((s) => s.setBuddyVoice);
  const voiceRate = useSettings((s) => s.voiceRate);
  const setVoiceRate = useSettings((s) => s.setVoiceRate);
  /** What's in the speech bubble, or null: then it shows the step's caption, as a summary. */
  const [line, setLine] = useState<ChatLine | null>(null);
  const narrator = useNarrator(() => {
    setPlaying(false);
    setLine(null);
  });
  const { say, stop: hush } = narrator;
  /** They talk only once the learner has pressed Play, never on page load. */
  const [started, setStarted] = useState(false);
  const talking = started && (voice || playing);
  /** The step that has been explained to the end, and a counter that asks for it to be explained again. */
  const [heard, setHeard] = useState(-1);
  const [again, setAgain] = useState(0);
  const isPlaying = useRef(playing);
  isPlaying.current = playing;
  /** Goes up whenever a conversation is replaced, so an old one can't carry on. */
  const talk = useRef(0);
  const follow = useRef(true);
  const allQuestions = useMemo(() => frames.map((_, k) => sceneQuestion(frames, k)), [frames]);
  /** Without Predict, playing still stops for a quiz at a few steps. */
  const quiz = useMemo(() => [...quizSteps(frames, allQuestions)].sort((a, b) => a - b), [frames, allQuestions]);
  const questions = useMemo(() => (predict ? allQuestions : allQuestions.map((q, k) => (quiz.includes(k) ? q : null))), [predict, allQuestions, quiz]);
  const question = questions[i] ?? null;
  const isQuiz = !predict && !!question;
  const pending = !!question && picked[i] === undefined;
  const asking = waiting?.step === i;
  // The score: quiz answers (not skipped) and Bindu's questions (not passed to Mithu).
  const quizDone = Object.entries(picked).filter(([k, v]) => v !== SKIP && questions[Number(k)]);
  const binduDone = Object.entries(said).filter(([, n]) => n >= 0);
  const askOf = (key: string) => {
    const [s, k] = key.split(":").map(Number);
    return frames[s]?.chat?.[k]?.ask;
  };
  const score = {
    right: quizDone.filter(([k, v]) => questions[Number(k)]?.answer === v).length + binduDone.filter(([key, n]) => askOf(key)?.answer === n).length,
    total: quizDone.length + binduDone.length,
  };
  const scoreRef = useRef(score);
  scoreRef.current = score;

  const go = (n: number, stop = true) => {
    const next = Math.max(0, Math.min(last, n));
    // A question holds the picture until it's answered (or skipped).
    if (next > i && pending) {
      setPlaying(false);
      setEarly(i);
      setNudge((k) => k + 1);
      return;
    }
    if (next > i && asking) {
      setNudge((k) => k + 1);
      return;
    }
    setTouched(true);
    if (stop) setPlaying(false);
    setDir(next >= i ? 1 : -1);
    setI(next);
  };

  useEffect(() => {
    if (i === last && last > 0) setFinished((n) => n + 1);
  }, [i, last]);

  useEffect(() => {
    // A step lasts as long as its conversation, plus a breath.
    if (!playing || heard !== i) return;
    if (i >= last || pending) {
      if (pending && i < last) setResumeAt(i);
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => {
      setDir(1);
      setI((n) => n + 1);
    }, STEP_GAP);
    return () => clearTimeout(t);
  }, [playing, i, last, pending, heard]);

  const ask = question ? (isQuiz ? `${quizOpen(i)} ${question.prompt}` : question.prompt) : undefined;
  const lines = useMemo<ChatLine[]>(() => {
    const chat = f.chat ?? [{ by: "mithu", text: f.caption }];
    return ask ? [...chat, { by: "mithu", text: ask }] : chat;
  }, [f, ask]);
  /** Which of `lines` is being said (reactions keep the number of the line they answer). */
  const [lineK, setLineK] = useState(-1);

  // The conversation: one line after the other. A "B?: " line waits for the learner's answer.
  useEffect(() => {
    if (!talking) return;
    const mine = ++talk.current;
    let t: ReturnType<typeof setTimeout>;
    const next = (k: number) => {
      if (talk.current !== mine) return;
      if (k >= lines.length) {
        // The end of the scene: if the learner answered anything, Mithu gives the score, once a run.
        if (i === last && scoreRef.current.total > 0 && !outroSaid.current) {
          outroSaid.current = true;
          const o: ChatLine = { by: "mithu", text: outro(scoreRef.current.right, scoreRef.current.total) };
          setLine(o);
          say(o.text, () => (t = setTimeout(() => next(k), BREATH)), { mute: !voice });
          return;
        }
        setHeard(i);
        if (!isPlaying.current || i === last) setLine(null);
        return;
      }
      const base = lines[k];
      const asks = !!base.ask && saidRef.current[`${i}:${k}`] === undefined;
      // Bindu turns to the learner: "…? What do you think?"
      const ln = asks ? { ...base, text: `${base.text} ${think(i + k)}` } : base;
      setLine(ln);
      setLineK(k);
      say(
        ln.text,
        () => {
          if (talk.current !== mine) return;
          if (asks && base.ask) {
            carryOn.current = () => {
              if (talk.current === mine) t = setTimeout(() => next(k + 1), BREATH);
            };
            setWaiting({ step: i, k, ask: base.ask });
          } else t = setTimeout(() => next(k + 1), BREATH);
        },
        { mute: !voice, second: ln.by === "bindu" },
      );
    };
    setHeard(-1);
    next(0);
    return () => {
      talk.current++;
      clearTimeout(t);
      hush();
      setLine(null);
      setWaiting(null);
      carryOn.current = null;
    };
  }, [talking, voice, i, last, again, lines, say, hush]);

  /** Says a few lines one after the other, then calls `done`. A newer conversation cuts it off. */
  const sayAll = (said: ChatLine[], done: () => void) => {
    const mine = ++talk.current;
    const step = (k: number) => {
      if (talk.current !== mine) return;
      if (k >= said.length) return done();
      setLine(said[k]);
      say(said[k].text, () => setTimeout(() => step(k + 1), k < said.length - 1 ? BREATH : 0), { mute: !voice, second: said[k].by === "bindu" });
    };
    step(0);
  };

  /** A quiz (or Predict) answer: Mithu says whether it was right, and if playing stopped for it, it plays on. */
  const pick = (o: string) => {
    if (!question || picked[i] !== undefined) return;
    setPicked((p) => ({ ...p, [i]: o }));
    const playOn = resumeAt === i;
    if (!talking) return setResumeAt(null);
    const ok = o === question.answer;
    const said: ChatLine[] =
      o === SKIP
        ? [{ by: "mithu", text: MITHU_SKIP }]
        : ok
          ? [{ by: "mithu", text: mithuRight(i) }, { by: "bindu", text: binduCheer(i) }]
          : [{ by: "mithu", text: mithuWrong(question.answer) }];
    sayAll(said, () => {
      setLine(null);
      setHeard(i);
      setResumeAt(null);
      if (playOn) setPlaying(true);
    });
  };

  /** An answer to Bindu's question (-1: "Tell me, Mithu"). She reacts, then Mithu's next line explains. */
  const answerBindu = (n: number) => {
    const w = waiting;
    if (!w || w.step !== i) return;
    const carry = carryOn.current;
    carryOn.current = null;
    setWaiting(null);
    setSaid((s) => ({ ...s, [`${w.step}:${w.k}`]: n }));
    const r: ChatLine = { by: "bindu", text: n < 0 ? BINDU_PASS : n === w.ask.answer ? binduRight(i + w.k) : binduWrong(i + w.k) };
    setReply({ step: i, k: w.k, line: r, ask: w.ask, picked: n });
    setLine(r);
    say(r.text, () => carry?.(), { mute: !voice, second: true });
  };

  const toggleVoice = () => {
    setTouched(true);
    setPlaying(false);
    if (!voice) setStarted(true);
    setVoice(!voice);
  };

  useEffect(() => {
    if (!narrate) return;
    setVoice(true);
    setTouched(true);
    setStarted(true);
    follow.current = true;
    setDir(1);
    setI(0);
    setHeard(-1);
    setAgain((n) => n + 1);
    setPlaying(true);
    ref.current?.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
    ref.current?.focus({ preventScroll: true });
  }, [narrate, reduce, setVoice]);

  // ── Where Mithu points: at the word being said, else at what this step is about.
  const speaking = line !== null && narrator.text === line.text;
  const words = useMemo(() => (line ? aimWords(line.text, f.panels, line.pins) : []), [line, f]);
  const rest = useMemo(() => restAim(f.panels), [f]);
  const [aim, setAim] = useState<{ step: number; at: string | null }>({ step: 0, at: null });
  const at = aim.step === i && aim.at && line ? aim.at : rest;
  useEffect(() => {
    if (!speaking || narrator.token === null) return;
    // One word ahead, so he's there when it's said.
    const hit = words.slice(0, narrator.token + 2).filter(Boolean).at(-1);
    if (hit) setAim((a) => (a.step === i && a.at === hit ? a : { step: i, at: hit }));
  }, [speaking, narrator.token, words, i]);
  const perch = usePerch(stage, at, touched, i);

  // While it plays, the page follows Mithu if he leaves the screen, until the learner scrolls themselves.
  useEffect(() => {
    if (!playing) return;
    const mine = () => (follow.current = false);
    window.addEventListener("wheel", mine, { passive: true });
    window.addEventListener("touchmove", mine, { passive: true });
    return () => {
      window.removeEventListener("wheel", mine);
      window.removeEventListener("touchmove", mine);
    };
  }, [playing]);
  useEffect(() => {
    const el = stage.current;
    if (!playing || !perch?.box || !el || !follow.current) return;
    const { top } = el.getBoundingClientRect();
    const head = top + perch.y - 76;
    const foot = top + perch.box.y + perch.box.h + 16 - (innerWidth < 640 ? innerHeight - 92 - (bubble.current?.offsetHeight ?? 0) - 36 : innerHeight);
    // His head matters most: never push it under the top bar to show what's below.
    const by = head < 0 ? head : foot > 0 ? Math.min(foot, head) : 0;
    if (Math.abs(by) > 4) window.scrollBy({ top: by, behavior: reduce ? "auto" : "smooth" });
  }, [playing, perch, reduce]);

  /** The learner's answer to Bindu stays on show while she reacts and Mithu explains it. */
  const replied = reply && reply.step === i && line !== null && (line === reply.line || (lineK === reply.k + 1 && line.by === "mithu")) ? reply : null;
  const answeredMood: Mood | null = replied && replied.picked >= 0 ? (replied.picked === replied.ask.answer ? "happy" : "oops") : null;
  const quizMood: Mood | null = picked[i] !== undefined && picked[i] !== SKIP ? (picked[i] === question?.answer ? "happy" : "oops") : null;
  const mood: Mood = answeredMood ?? quizMood ?? (i === last && heard === last && !line ? "happy" : "calm");

  /** The quiz box shows once Mithu asks (or straight away without the buddies, or when → is pressed early). */
  /** Mithu is saying the quiz question. */
  const mithuAsks = !!ask && line?.text === ask;
  const quizShown = !!question && (!talking || heard === i || mithuAsks || picked[i] !== undefined || early === i);

  // A question waits for the learner: make sure they can see it (and its choices) on screen.
  const quizBox = useRef<HTMLDivElement>(null);
  const quizOpenNow = !!question && quizShown && picked[i] === undefined && talking;
  useEffect(() => {
    const el = asking ? bubble.current : quizOpenNow ? quizBox.current : null;
    if (!el) return;
    const t = setTimeout(() => {
      const r = el.getBoundingClientRect();
      // On a phone the bubble sits just above the bottom bar.
      const floor = innerHeight - (innerWidth < 640 ? 92 : 16);
      if (r.bottom > floor) window.scrollBy({ top: Math.min(r.bottom - floor, r.top - 80), behavior: reduce ? "auto" : "smooth" });
      else if (r.top < 70) window.scrollBy({ top: r.top - 80, behavior: reduce ? "auto" : "smooth" });
    }, 260);
    return () => clearTimeout(t);
  }, [asking, quizOpenNow, reduce]);
  const bindu = line?.by === "bindu";
  const beat = narrator.token ?? -1;
  /** Keeps the bubble as tall as the longest thing said in this scene, so nothing below it jumps. */
  const longest = useMemo(() => frames.flatMap((fr) => [fr.caption, ...(fr.chat ?? []).map((c) => c.text)]).reduce((a, b) => (b.length > a.length ? b : a), ""), [frames]);
  const shown = line?.text ?? f.caption;
  /** How much of this step's conversation has been said. */
  const progress = line && lineK >= 0 ? Math.min(1, (lineK + (speaking && lines[lineK] === line ? (beat + 1) / Math.max(1, words.length) : 1)) / lines.length) : 1;
  const [tail, setTail] = useState(40);
  useEffect(() => {
    const el = bubble.current;
    if (el && perch) setTail(Math.min(el.offsetWidth - 28, Math.max(20, perch.x + 33 - el.offsetLeft)));
  }, [perch]);

  /** "panelId:line" → the first step where that code line is running. */
  const lineSteps = useMemo(() => {
    const m = new Map<string, number>();
    frames.forEach((fr, k) =>
      fr.panels.forEach((p) => {
        if (p.kind === "code" && p.line && !m.has(`${p.id}:${p.line}`)) m.set(`${p.id}:${p.line}`, k);
      }),
    );
    return m;
  }, [frames]);
  const ctx = useMemo(() => ({ reduce, jump: (id: string, line: number) => lineSteps.get(`${id}:${line}`) ?? null }), [reduce, lineSteps]);

  const style = { "--viz": tone === "dsa" ? "var(--dsa)" : "var(--primary-2)" } as CSSProperties;
  const accentText = tone === "dsa" ? "text-dsa-2" : "text-primary-2";
  const togglePlay = () => {
    setTouched(true);
    follow.current = true;
    if (playing) {
      talk.current++;
      hush();
      setLine(null);
      setWaiting(null);
      carryOn.current = null;
      setHeard(-1);
      setPlaying(false);
      return;
    }
    // Predict mode: the question has been asked, so now it's the learner's turn.
    if (pending && i < last && heard === i) {
      setNudge((k) => k + 1);
      return;
    }
    setStarted(true);
    if (i >= last && heard === last) {
      setDir(-1);
      setI(0);
      // A fresh run: the questions can be tried again.
      setPicked({});
      setSaid({});
      setReply(null);
      outroSaid.current = false;
    }
    // Paused halfway (or not started yet): explain this step from its start.
    if (line === null && (heard !== i || i >= last)) {
      setHeard(-1);
      setAgain((n) => n + 1);
    }
    setPlaying(true);
  };

  return (
    <SceneCtx.Provider value={ctx}>
      <JumpCtx.Provider value={go}>
      <figure
        ref={ref}
        style={style}
        tabIndex={0}
        aria-roledescription="step-by-step picture"
        aria-label={`${visual.title}. Use left and right arrow keys to step, space to play.`}
        onKeyDown={(e) => {
          if (e.target !== ref.current) return;
          if (e.key === "ArrowRight") {
            e.preventDefault();
            go(i + 1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            go(i - 1);
          } else if (e.key === "Home") {
            e.preventDefault();
            go(0);
          } else if (e.key === "End") {
            e.preventDefault();
            go(last);
          } else if (e.key === " ") {
            e.preventDefault();
            togglePlay();
          } else if (asking && waiting && /^[1-4]$/.test(e.key) && waiting.ask.options[Number(e.key) - 1] !== undefined) {
            e.preventDefault();
            answerBindu(Number(e.key) - 1);
          } else if (pending && quizShown && question && /^[1-4]$/.test(e.key) && question.options[Number(e.key) - 1] !== undefined) {
            e.preventDefault();
            pick(question.options[Number(e.key) - 1]);
          }
        }}
        className="scene relative overflow-clip rounded-[var(--radius-card)] border border-[color-mix(in_oklab,var(--viz)_28%,var(--line))] bg-code shadow-[0_18px_50px_-28px_color-mix(in_oklab,var(--viz)_60%,transparent)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--viz)]"
      >
        <figcaption className="flex items-center justify-between gap-3 border-b border-line bg-[linear-gradient(90deg,color-mix(in_oklab,var(--viz)_12%,transparent),transparent_60%)] px-3 py-2.5 sm:px-4">
          <span className="flex min-w-0 items-center gap-2.5">
            <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[linear-gradient(135deg,var(--viz),color-mix(in_oklab,var(--viz)_55%,var(--k-vars)))] text-white shadow-[0_4px_12px_-4px_var(--viz)]">
              <Icon name="sparkles" size={15} />
            </span>
            <span className="truncate text-[13px] font-semibold text-ink">{visual.title}</span>
          </span>
          <span className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              aria-pressed={voice}
              aria-label="Sound"
              onClick={toggleVoice}
              title={voice ? "Mithu and Bindu talk aloud. Click for words only." : "Words only. Click to hear Mithu and Bindu."}
              className={cn(
                "inline-flex h-7 items-center gap-1 rounded-full border px-2 text-[11.5px] font-semibold transition-colors sm:px-2.5",
                voice ? "border-[color-mix(in_oklab,var(--viz)_60%,transparent)] bg-[color-mix(in_oklab,var(--viz)_16%,transparent)] text-ink" : "border-line bg-surface text-muted hover:text-ink",
              )}
            >
              <Icon name={voice ? "volume" : "mute"} size={14} /> <span className="hidden sm:inline">Sound</span>
            </button>
            <button
              type="button"
              aria-pressed={predict}
              onClick={() => {
                setPredict((v) => !v);
                setPlaying(false);
                setTouched(true);
              }}
              title="Guess each new value before the step shows it"
              className={cn(
                "inline-flex h-7 items-center gap-1 rounded-full border px-2.5 text-[11.5px] font-semibold transition-colors",
                predict ? "border-accent/60 bg-accent/15 text-accent-ink" : "border-line bg-surface text-muted hover:text-ink",
              )}
            >
              <Icon name="bulb" size={13} /> <span className={cn(score.total > 0 && "max-sm:sr-only")}>Predict</span>
            </button>
            <AnimatePresence initial={false}>
              {score.total > 0 && (
                <motion.span
                  key={`${score.right}/${score.total}`}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={bouncy}
                  title={`You got ${score.right} of ${score.total} questions right`}
                  aria-label={`Score: ${score.right} of ${score.total}`}
                  className="inline-flex h-7 items-center gap-1 rounded-full border border-accent/50 bg-accent/15 px-2.5 font-mono text-[11.5px] font-semibold text-accent-ink tabular-nums"
                >
                  <Icon name="star" size={12} strokeWidth={2.4} /> {score.right}/{score.total}
                </motion.span>
              )}
            </AnimatePresence>
            <span className="rounded-full bg-surface-2 px-2.5 py-1 font-mono text-[11px] whitespace-nowrap text-muted tabular-nums">
              <span className="hidden sm:inline">step </span>
              <span className={cn("font-semibold", accentText)}>{i + 1}</span> / {frames.length}
            </span>
          </span>
        </figcaption>

        <div
          ref={stage}
          // Headroom above every panel: Mithu lands there.
          className="scene-stage relative flex min-h-48 touch-pan-y flex-wrap items-start justify-center gap-x-3 gap-y-17 overflow-x-auto px-3 pt-19 pb-5 sm:gap-x-4 sm:px-5 sm:pb-6"
          onPointerDown={(e) => {
            if (e.pointerType === "mouse" || scrollsSideways(e.target as HTMLElement, e.currentTarget)) return;
            swipe.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerUp={(e) => {
            const s = swipe.current;
            swipe.current = null;
            if (!s) return;
            const dx = e.clientX - s.x;
            const dy = e.clientY - s.y;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(i + (dx < 0 ? 1 : -1));
          }}
          onPointerCancel={() => (swipe.current = null)}
        >
          <AnimatePresence initial={false}>
            {f.panels.map((p) => (
              <PanelCard key={p.id} panel={p} />
            ))}
          </AnimatePresence>
          <MithuOnStage perch={perch} at={at} step={i} talking={speaking && !bindu} beat={beat} mood={mood} />
        </div>

        <AnimatePresence initial={false}>
          {question && quizShown && (
            <PredictBox
              key={i}
              q={question}
              picked={picked[i]}
              nudge={nudge}
              onPick={pick}
              quiz={isQuiz ? { n: quiz.indexOf(i) + 1, of: quiz.length } : null}
              playsOn={resumeAt === i || (picked[i] !== undefined && playing)}
              box={quizBox}
            />
          )}
        </AnimatePresence>

        {/* relative to the figure, like the stage above: the bubble's tail lines up with Mithu */}
        <div
          className={cn(
            "flex items-end gap-2.5 border-t border-line px-3 pt-4 pb-3 sm:px-4",
            // Tall pictures on a phone: the words stay in view, just above the bottom bar.
            // Not while a quiz is open, or it would cover the quiz's choices.
            line && !(question && quizShown) && "max-sm:sticky max-sm:bottom-[calc(4.6rem+env(safe-area-inset-bottom))] max-sm:z-20 max-sm:bg-code",
          )}
        >
          <div className="relative shrink-0" aria-hidden="true">
            {/* While she waits for the learner, a question mark pops up over her head (once). */}
            <AnimatePresence>
              {asking && (
                <motion.span
                  initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4, y: 8, rotate: -20 }}
                  animate={{ opacity: 1, scale: 1, y: 0, rotate: 8 }}
                  exit={{ opacity: 0, scale: 0.6, transition: { duration: 0.12 } }}
                  transition={bouncy}
                  className="absolute -top-4 right-0 z-10 grid size-6 place-items-center rounded-full border-2 border-code bg-accent font-display text-[14px] font-extrabold text-[#2a2420]"
                >
                  ?
                </motion.span>
              )}
            </AnimatePresence>
            <BinduArt size={58} talking={speaking && bindu} beat={beat} mood={mood} lean={asking && !speaking} />
          </div>
          <div
            ref={bubble}
            className={cn(
              "relative mb-1 grid min-w-0 flex-1 rounded-2xl border bg-elev px-3.5 py-2.5 transition-colors duration-200",
              line?.ask || mithuAsks ? "border-accent shadow-[0_0_0_3px_color-mix(in_oklab,var(--accent)_18%,transparent)]" : bindu ? "border-accent/70" : line ? "border-[color-mix(in_oklab,var(--viz)_65%,transparent)]" : "border-line-2",
            )}
          >
            <span
              key={bindu ? "bindu" : "mithu"}
              aria-hidden="true"
              className="absolute size-3 rotate-45 border-t border-l border-inherit bg-elev transition-[left] duration-300"
              style={bindu ? { left: -6.5, bottom: 18, transform: "rotate(-45deg)", rotate: "none" } : { left: tail, top: -6.5 }}
            />
            <div className="col-start-1 row-start-1 min-w-0">
              <p className={cn("flex items-center gap-1.5 text-[11.5px] font-bold", bindu || mithuAsks ? "text-accent-ink" : line ? accentText : "text-muted")}>
                {line?.ask ? (
                  <>
                    Bindu asks you
                    <span className="rounded-full bg-accent/20 px-1.5 py-px text-[10px] tracking-wider uppercase">your turn</span>
                  </>
                ) : bindu ? (
                  /\?\s*$/.test(line.text) ? "Bindu asks" : "Bindu"
                ) : line ? (
                  mithuAsks ? "Mithu asks you" : "Mithu"
                ) : (
                  `Step ${i + 1}, in short`
                )}
              </p>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={`${i}|${shown}`}
                  // The voice is already reading it: a screen reader shouldn't read it over the top.
                  aria-live={talking && voice ? "off" : "polite"}
                  initial={reduce || line ? { opacity: 0 } : { opacity: 0, x: 14 * dir }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.06 } }}
                  transition={{ duration: 0.16 }}
                  className="text-[15px] leading-relaxed text-ink"
                >
                  <SpokenText text={shown} range={speaking ? narrator.range : null} token={speaking ? narrator.token : null} />
                </motion.p>
              </AnimatePresence>
              <AnimatePresence initial={false}>
                {(asking && waiting) || replied ? (
                  <motion.div
                    key={`${i}|${(waiting ?? replied)!.k}`}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0, transition: { duration: 0.16 } }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <AskChoices ask={(asking && waiting ? waiting : replied!).ask} picked={asking ? undefined : replied?.picked} nudge={nudge} onPick={answerBindu} />
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
            <div aria-hidden="true" className="invisible col-start-1 row-start-1 min-w-0">
              <p className="text-[11.5px]">&nbsp;</p>
              <p className="text-[15px] leading-relaxed">
                <SpokenText text={longest} range={null} token={null} />
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-line px-3 py-2.5">
          <div className="mb-2.5 flex gap-1" aria-hidden="true">
            {frames.map((_, k) => (
              <button
                key={k}
                type="button"
                tabIndex={-1}
                title={`Step ${k + 1}`}
                onClick={() => go(k)}
                className="group relative h-2 flex-1 cursor-pointer overflow-hidden rounded-full bg-line-2 py-0 transition-[height] hover:h-2.5"
              >
                {k < i && <span className="absolute inset-0 rounded-full bg-[color-mix(in_oklab,var(--viz)_65%,transparent)]" />}
                {k === i && (
                  <span
                    key={i}
                    className="absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,var(--viz),color-mix(in_oklab,var(--viz)_55%,var(--k-vars)))] transition-[width] duration-300"
                    style={{ width: `${progress * 100}%` }}
                  />
                )}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 rounded-lg bg-surface-2 p-0.5" role="group" aria-label="Talking speed">
              {VOICE_RATES.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={voiceRate === s}
                  onClick={() => {
                    setVoiceRate(s);
                    if (narrator.text !== null) setAgain((n) => n + 1);
                  }}
                  className={cn(
                    "h-7 rounded-md px-2 font-mono text-[11px] font-semibold transition-colors",
                    voiceRate === s ? "bg-[var(--viz)] text-white shadow-sm" : "text-muted hover:text-ink",
                  )}
                >
                  {s}×
                </button>
              ))}
            </div>
            <AnimatePresence>
              {finished > 0 && i === last && !line && (
                <motion.span
                  key={finished}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={bouncy}
                  className="relative hidden items-center gap-1 rounded-full bg-success/15 px-2.5 py-1 text-[11.5px] font-semibold text-success sm:inline-flex"
                >
                  {!reduce && <Burst />}
                  <Icon name="check" size={12} strokeWidth={3} /> All steps seen
                  {score.total > 0 && (
                    <span className="ml-1 inline-flex items-center gap-px text-accent-ink" aria-label={`${score.right} of ${score.total} right`}>
                      {score.total <= 6
                        ? Array.from({ length: score.total }, (_, k) => <Icon key={k} name="star" size={11} strokeWidth={2.4} className={k < score.right ? "fill-current" : "opacity-40"} />)
                        : `${score.right}/${score.total}`}
                    </span>
                  )}
                </motion.span>
              )}
            </AnimatePresence>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => go(i - 1)}
                disabled={i === 0}
                aria-label="Previous step"
                className="grid size-9 place-items-center rounded-lg text-ink-2 transition hover:bg-surface-2 active:scale-90 disabled:opacity-40"
              >
                <Icon name="arrowLeft" size={16} />
              </button>
              <button
                type="button"
                onClick={togglePlay}
                className={cn(
                  "inline-flex h-9 items-center gap-1.5 rounded-lg bg-[color-mix(in_oklab,var(--viz)_18%,transparent)] px-3.5 text-sm font-semibold transition hover:bg-[color-mix(in_oklab,var(--viz)_28%,transparent)] active:scale-95",
                  accentText,
                  !touched && !reduce && "scene-pulse",
                )}
              >
                <Icon name={playing ? "pause" : i >= last && heard === last ? "reset" : "play"} size={14} /> {playing ? "Pause" : i >= last && heard === last ? "Replay" : started ? "Play" : "Explain it"}
              </button>
              <button
                type="button"
                onClick={() => go(i + 1)}
                disabled={i === last}
                aria-label="Next step"
                className="grid size-9 place-items-center rounded-lg text-ink-2 transition hover:bg-surface-2 active:scale-90 disabled:opacity-40"
              >
                <Icon name="arrowRight" size={16} />
              </button>
            </div>
          </div>
        </div>
      </figure>
      </JumpCtx.Provider>
    </SceneCtx.Provider>
  );
}

/** Bindu's question to the learner: her choices, then (answered) which was right. -1 is "Tell me, Mithu". */
function AskChoices({ ask, picked, nudge, onPick }: { ask: Ask; picked?: number; nudge: number; onPick: (n: number) => void }) {
  const { reduce } = useContext(SceneCtx);
  const done = picked !== undefined;
  const first = useRef(nudge);
  return (
    <motion.div
      key={nudge}
      animate={nudge !== first.current && !done && !reduce ? shake : undefined}
      className="flex flex-wrap items-center gap-2 pt-2.5 pb-0.5"
      role="group"
      aria-label="Your answer to Bindu"
    >
      {ask.options.map((o, n) => {
        const right = n === ask.answer;
        const mine = n === picked;
        return (
          <motion.button
            key={o}
            type="button"
            disabled={done}
            onClick={() => onPick(n)}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={done && right && picked >= 0 && !reduce ? { opacity: 1, y: 0, scale: [1, 1.1, 1] } : { opacity: 1, y: 0, scale: 1 }}
            transition={done ? bouncy : { ...bouncy, delay: reduce ? 0 : 0.06 * n }}
            whileTap={done || reduce ? undefined : press}
            className={cn(
              "relative inline-flex min-h-10 items-center gap-2 rounded-xl border-2 px-3.5 py-1.5 text-left text-[14px] font-semibold transition-colors",
              !done && "border-accent/55 bg-accent/10 text-ink shadow-[0_2px_0_0_color-mix(in_oklab,var(--accent)_45%,transparent)] hover:border-accent hover:bg-accent/20 active:shadow-none",
              done && right && "border-success/70 bg-success/15 text-ink",
              done && !right && mine && "border-danger/70 bg-danger/12 text-ink-2 line-through",
              done && !right && !mine && "border-line bg-transparent text-muted opacity-55",
            )}
          >
            {!done && <kbd className="grid size-5 place-items-center rounded-md bg-accent/20 font-mono text-[10.5px] text-accent-ink">{n + 1}</kbd>}
            {done && right && <Icon name="check" size={15} strokeWidth={3} className="text-success" />}
            {done && mine && !right && <Icon name="x" size={15} strokeWidth={3} className="text-danger" />}
            {o}
            {done && right && mine && !reduce && <Burst />}
          </motion.button>
        );
      })}
      {!done && (
        <button type="button" onClick={() => onPick(-1)} className="px-1.5 text-[12.5px] font-semibold text-muted underline-offset-4 transition-colors hover:text-ink hover:underline">
          Tell me, Mithu
        </button>
      )}
    </motion.div>
  );
}

/**
 * A question before a step plays: "What will `total` be?" with up to four choices. With Predict on it
 * comes at every step that changes something; without, as a quiz stop (`quiz`: number n of `of`).
 */
function PredictBox({ q, picked, nudge, onPick, quiz, playsOn, box }: { q: SceneQuestion; picked?: string; nudge: number; onPick: (o: string) => void; quiz: { n: number; of: number } | null; playsOn: boolean; box?: RefObject<HTMLDivElement | null> }) {
  const { reduce } = useContext(SceneCtx);
  const done = picked !== undefined;
  const ok = picked === q.answer;
  const skipped = picked === SKIP;
  const first = useRef(nudge);
  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
      transition={{ duration: 0.22 }}
      ref={box}
      className="overflow-hidden border-t border-accent/30 bg-[linear-gradient(120deg,color-mix(in_oklab,var(--accent)_10%,transparent),transparent_70%)]"
      role="group"
      aria-label="Predict the next step"
    >
      <motion.div key={nudge} animate={nudge !== first.current && !done && !reduce ? shake : undefined} className="flex gap-3 px-4 py-3">
        {/* Mithu asks the quiz: he's here, looking at you, and cheers (or tilts his head) at the answer. */}
        <div aria-hidden="true" className={cn("mt-0.5 shrink-0 max-sm:hidden", done && ok && !reduce && "buddy-cheer")}>
          <MithuArt size={44} talking={false} beat={0} mood={done && !skipped ? (ok ? "happy" : "oops") : "calm"} />
        </div>
        <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink">
          <span className="inline-flex items-center gap-1 rounded-full bg-accent/20 px-2 py-0.5 text-[10.5px] font-bold tracking-wider text-accent-ink uppercase">
            {quiz ? (
              <>
                <Icon name="star" size={11} strokeWidth={2.4} /> Quiz time{quiz.of > 1 && <span className="font-mono tracking-normal opacity-75">{quiz.n}/{quiz.of}</span>}
              </>
            ) : (
              <>
                <Icon name="bulb" size={11} /> Guess first
              </>
            )}
          </span>
          {q.line && (
            <span className="text-[12.5px] text-muted">
              Line {q.line.n} runs next{q.line.text ? ":" : "."} {q.line.text && <code className="inline-code">{q.line.text}</code>}
            </span>
          )}
        </p>
        <p className="mt-1.5 font-medium text-ink">
          <Rich text={q.prompt} />
          {q.before !== null && <span className="ml-1.5 text-sm font-normal text-muted">(now {q.before})</span>}
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {q.options.map((o, k) => {
            const isAnswer = o === q.answer;
            return (
              <motion.button
                key={o}
                type="button"
                disabled={done}
                onClick={() => onPick(o)}
                whileTap={done || reduce ? undefined : press}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={done && isAnswer && !reduce ? { opacity: 1, y: 0, scale: [1, 1.1, 1] } : { opacity: 1, y: 0, scale: 1 }}
                transition={done ? bouncy : { ...bouncy, delay: reduce ? 0 : 0.05 * k }}
                className={cn(
                  "relative inline-flex min-h-10 items-center gap-2 rounded-xl border-2 px-3 py-1.5 font-mono text-[13.5px] font-semibold whitespace-pre transition-colors",
                  !done && "border-accent/55 bg-accent/10 text-ink shadow-[0_2px_0_0_color-mix(in_oklab,var(--accent)_45%,transparent)] hover:border-accent hover:bg-accent/20 active:shadow-none",
                  done && isAnswer && "border-success/70 bg-success/15 text-ink",
                  done && !isAnswer && o === picked && "border-danger/70 bg-danger/12 text-ink-2 line-through",
                  done && !isAnswer && o !== picked && "border-line bg-transparent text-muted opacity-55",
                )}
              >
                {!done && <kbd className="grid size-5 place-items-center rounded-md bg-accent/20 font-sans text-[10.5px] text-accent-ink">{k + 1}</kbd>}
                {done && isAnswer && <Icon name="check" size={14} strokeWidth={3} className="text-success" />}
                {done && !isAnswer && o === picked && <Icon name="x" size={14} strokeWidth={3} className="text-danger" />}
                <span className={valClass(o)}>{o}</span>
                {done && isAnswer && ok && !reduce && <Burst />}
              </motion.button>
            );
          })}
          {quiz && !done && (
            <button type="button" onClick={() => onPick(SKIP)} className="inline-flex min-h-9 items-center gap-1 px-1.5 text-[12.5px] font-semibold text-muted underline-offset-4 transition-colors hover:text-ink hover:underline">
              Skip <Icon name="skip" size={12} />
            </button>
          )}
        </div>
        {done && (
          <motion.p
            role="status"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn("mt-2 text-sm font-semibold", ok ? "text-success" : "text-ink-2")}
          >
            {ok ? "Right! " : skipped ? `It's ${q.answer}. ` : `Not quite: it's ${q.answer}. `}
            <span className="font-normal text-muted">{playsOn ? "Watch it happen…" : "Press → to see it happen."}</span>
          </motion.p>
        )}
        </div>
      </motion.div>
    </motion.div>
  );
}

/** True if a swipe started inside something that scrolls sideways (a wide row): let it scroll instead. */
function scrollsSideways(el: HTMLElement | null, stop: HTMLElement) {
  for (let n = el; n && n !== stop; n = n.parentElement) if (n.scrollWidth > n.clientWidth + 2) return true;
  return false;
}

/* ───────────── Panel frame: colour + little picture per kind ───────────── */

const KIND_LABEL: Record<Panel["kind"], string> = {
  vars: "names",
  row: "row",
  table: "table",
  stack: "stack",
  output: "output",
  code: "code",
  chain: "linked list",
  tree: "tree",
  graph: "graph",
  grid: "grid",
  boxes: "boxes",
  flow: "flow",
  note: "note",
};

function PanelCard({ panel }: { panel: Panel }) {
  const { reduce } = useContext(SceneCtx);
  const kc = `var(--k-${panel.kind})`;
  const note = panel.kind === "note";
  return (
    <motion.section
      data-panel={panel.id}
      layout={reduce ? false : "position"}
      initial={reduce ? false : { opacity: 0, scale: 0.92, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92, transition: { duration: 0.15 } }}
      transition={spring}
      style={{ "--kc": kc } as CSSProperties}
      className={cn(
        "relative max-w-full min-w-0 overflow-x-auto rounded-xl border bg-[color-mix(in_oklab,var(--elev)_82%,transparent)] p-2.5 shadow-[0_10px_30px_-18px_color-mix(in_oklab,var(--kc)_80%,transparent)] backdrop-blur-[2px] sm:p-3",
        "border-[color-mix(in_oklab,var(--kc)_32%,var(--line))]",
        note && "border-l-4 border-l-[var(--kc)] bg-[color-mix(in_oklab,var(--kc)_8%,var(--elev))]",
      )}
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-[linear-gradient(90deg,transparent,var(--kc),transparent)] opacity-70" />
      <h4 className="mb-2 flex items-center gap-1.5 font-mono text-[11.5px] font-semibold break-words text-muted">
        <span className="grid size-5 shrink-0 place-items-center rounded-md bg-[color-mix(in_oklab,var(--kc)_16%,transparent)] text-[var(--kc)]">
          <Illo kind={panel.kind} />
        </span>
        {panel.title ? <span data-at={panel.id}>{panel.title}</span> : <span className="opacity-70">{KIND_LABEL[panel.kind]}</span>}
      </h4>
      {renderPanel(panel)}
    </motion.section>
  );
}

function renderPanel(p: Panel): ReactNode {
  switch (p.kind) {
    case "vars":
      return <Vars p={p} />;
    case "row":
      return <Row p={p} />;
    case "table":
      return <Table p={p} />;
    case "stack":
      return <Stack p={p} />;
    case "output":
      return <Output p={p} />;
    case "code":
      return <Code p={p} />;
    case "chain":
      return <Chain p={p} />;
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

/* ───────────── Shared bits ───────────── */

const show = (v: Shown) => String(v);

/** Animated text: a changed value drops in and the old one falls away. */
function Val({ v, plain }: { v: Shown; plain?: boolean }) {
  const { reduce } = useContext(SceneCtx);
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={show(v)}
        initial={reduce ? false : { opacity: 0, y: -10, scale: 1.35 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? undefined : { opacity: 0, y: 10, scale: 0.8 }}
        transition={{ type: "spring", stiffness: 500, damping: 26 }}
        className={cn("inline-block whitespace-pre", !plain && valClass(v))}
      >
        {show(v)}
      </motion.span>
    </AnimatePresence>
  );
}

const OBJ_COLORS = ["var(--p2)", "var(--p0)", "var(--p3)", "var(--p1)", "var(--p4)"];

/* ───────────── Panels ───────────── */

function Vars({ p }: { p: VarsPanel }) {
  const { reduce } = useContext(SceneCtx);
  const objIndex = (id: string) => (p.objects ?? []).findIndex((o) => o.id === id);
  return (
    <div className="flex flex-wrap items-start gap-4">
      <ul className="flex flex-col gap-2">
        <AnimatePresence initial={false}>
          {p.items.map((it) => {
            const oi = it.to ? objIndex(it.to) : -1;
            const oc = OBJ_COLORS[Math.max(0, oi) % OBJ_COLORS.length];
            const t = it.tone ?? "none";
            return (
              <motion.li
                key={it.name}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, x: -16, rotate: -4 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={bouncy}
                className="flex items-center gap-1.5"
                title={it.type ? `${it.name} is a ${it.type}` : undefined}
              >
                <span data-at={`${p.id}/n:${it.name}`} className="relative inline-flex items-center gap-1.5 rounded-md rounded-l-[12px] bg-[color-mix(in_oklab,var(--k-vars)_18%,var(--elev))] py-1 pr-2.5 pl-2 font-mono text-[13px] font-semibold text-ink ring-1 ring-[color-mix(in_oklab,var(--k-vars)_45%,transparent)]">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-[var(--k-vars)]" />
                  {it.name}
                </span>
                <Arrow color={it.to ? oc : t === "none" ? "var(--muted)" : RING[t] ?? "var(--muted)"} sig={`${it.to ?? show(it.value ?? "")}`} />
                {it.to ? (
                  <span data-at={`${p.id}/v:${it.name}`} className="rounded-md border-2 px-2 py-1 font-mono text-[12px] font-semibold" style={{ borderColor: oc, color: oc }}>
                    object {String.fromCharCode(65 + oi)}
                  </span>
                ) : (
                  <span data-at={`${p.id}/v:${it.name}`} className={cn("relative rounded-lg border px-2.5 py-1 font-mono text-[14px] transition-colors duration-300", TONE[t])}>
                    <Val v={it.value ?? ""} />
                    <Ping sig={`${t}|${show(it.value ?? "")}`} tone={t} />
                  </span>
                )}
                {it.type && <span className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[10.5px] text-muted">{it.type}</span>}
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
      {p.objects && p.objects.length > 0 && (
        <ul className="flex flex-col gap-2 border-l border-dashed border-line-2 pl-4">
          {p.objects.map((o, k) => {
            const oc = OBJ_COLORS[k % OBJ_COLORS.length];
            return (
              <motion.li
                key={o.id}
                initial={reduce ? false : { opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={bouncy}
                className="flex items-center gap-2"
              >
                <span className="grid size-5 place-items-center rounded-full font-mono text-[10.5px] font-bold text-white" style={{ background: oc }}>
                  {String.fromCharCode(65 + k)}
                </span>
                <span
                  data-at={`${p.id}/o:${o.id}`}
                  className={cn("relative rounded-lg border-2 px-2.5 py-1 font-mono text-[14px]", o.tone ? TONE[o.tone] : "bg-elev text-ink")}
                  style={o.tone ? undefined : { borderColor: oc, boxShadow: `0 6px 16px -10px ${oc}` }}
                >
                  <Val v={o.value} />
                  <Ping sig={`${o.tone}|${show(o.value)}`} tone={o.tone ?? "none"} />
                </span>
                {o.type && <span className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[10.5px] text-muted">{o.type}</span>}
              </motion.li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/** A short arrow that redraws itself when what it points at changes. */
function Arrow({ color, sig, vertical }: { color: string; sig: string; vertical?: boolean }) {
  const { reduce } = useContext(SceneCtx);
  return (
    <svg width={vertical ? 12 : 22} height={vertical ? 18 : 12} viewBox={vertical ? "0 0 12 18" : "0 0 22 12"} aria-hidden="true" className="shrink-0 overflow-visible">
      <motion.path
        key={sig}
        d={vertical ? "M6 1v14M2 11l4 4 4-4" : "M1 6h18M15 2l4 4-4 4"}
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      />
    </svg>
  );
}

function Pointers({ names, layoutKey, reserve = true }: { names: string[]; layoutKey: string; reserve?: boolean }) {
  const { reduce } = useContext(SceneCtx);
  if (!reserve) return null;
  return (
    <div className="flex min-h-8 flex-col items-center gap-0.5">
      {names.map((name) => (
        <motion.span key={name} layoutId={reduce ? undefined : `${layoutKey}-${name}`} transition={bouncy}>
          <Pin name={name} />
        </motion.span>
      ))}
    </div>
  );
}

function Row({ p }: { p: RowPanel }) {
  const { reduce } = useContext(SceneCtx);
  const idx = p.indexes ?? true;
  const ptrAt = (k: number) =>
    Object.entries(p.pointers ?? {})
      .filter(([, at]) => at === k)
      .map(([n]) => n);
  // A pointer past the end (e.g. "len" or an exclusive end) gets its own slot.
  const extra = Object.values(p.pointers ?? {}).some((at) => at >= p.cells.length);
  // 8+ slots don't fit a phone at full size, so long rows use smaller cells there.
  const dense = p.cells.length + (extra ? 1 : 0) >= 8;
  return (
    <div className={cn("flex w-max sm:gap-1.5", dense ? "gap-0.5" : "gap-1")}>
      <AnimatePresence initial={false}>
        {p.cells.map((c, k) => {
          const t = toneOf(k, p);
          return (
            <motion.div
              key={p.keys ? p.keys[k] : k}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: -18, scale: 0.6 }}
              animate={{ opacity: 1, y: t === "hi" && !reduce ? -3 : 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.6 }}
              transition={bouncy}
              className="flex flex-col items-center gap-1"
            >
              <div
                data-at={`${p.id}/c:${k}`}
                title={`index ${k}: ${show(c)}`}
                className={cn(
                  "relative grid place-items-center rounded-lg border font-mono font-semibold transition-[background,border-color,box-shadow,opacity] duration-300 sm:h-11 sm:min-w-11 sm:px-1.5 sm:text-[15px]",
                  dense ? "h-8 min-w-[1.875rem] px-0.5 text-[12px]" : "h-9 min-w-9 px-1 text-[13px]",
                  TONE[t],
                )}
              >
                <Val v={c} />
                <Ping sig={`${t}|${show(c)}`} tone={t} />
              </div>
              {idx && (
                <span className={cn("font-mono text-[10px] leading-none", t === "hi" ? "font-bold text-[var(--viz)]" : "text-muted")}>
                  {k}
                  {idx === "both" && <span className="block pt-0.5 opacity-70">{k - p.cells.length}</span>}
                </span>
              )}
              <Pointers names={ptrAt(k)} layoutKey={`${p.id}-ptr`} reserve={!!p.pointers} />
            </motion.div>
          );
        })}
      </AnimatePresence>
      {extra && (
        <div className="flex flex-col items-center gap-1">
          <div className="grid h-9 min-w-8 place-items-center rounded-lg border border-dashed border-line px-1 font-mono text-[11px] text-muted sm:h-11">end</div>
          {idx && <span className="font-mono text-[10px] leading-none text-muted">{p.cells.length}</span>}
          <Pointers names={Object.entries(p.pointers ?? {}).filter(([, at]) => at >= p.cells.length).map(([n]) => n)} layoutKey={`${p.id}-ptr`} />
        </div>
      )}
    </div>
  );
}

function Table({ p }: { p: TablePanel }) {
  const { reduce } = useContext(SceneCtx);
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
          {p.rows.map((r, k) => {
            const t = r.tone ?? "none";
            return (
              <motion.tr
                key={show(r.k)}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 14 }}
                transition={bouncy}
              >
                <td className="py-0.5 pr-1.5">
                  <span
                    data-at={`${p.id}/k:${k}`}
                    className={cn(
                      "relative inline-block rounded-md border px-2 py-0.5 font-semibold whitespace-nowrap transition-colors duration-300",
                      t === "none" ? "border-[color-mix(in_oklab,var(--k-table)_40%,transparent)] bg-[color-mix(in_oklab,var(--k-table)_12%,transparent)]" : TONE[t],
                    )}
                  >
                    <span className={valClass(r.k)}>{show(r.k)}</span>
                    <Ping sig={`${t}|${show(r.v)}`} tone={t} />
                  </span>
                </td>
                <td className="px-0.5 py-0.5">
                  <Arrow color="var(--k-table)" sig={show(r.v)} />
                </td>
                <td className="py-0.5 pl-1">
                  <span data-at={`${p.id}/v:${k}`} className="inline-block">
                    <Val v={r.v} />
                  </span>
                </td>
              </motion.tr>
            );
          })}
        </AnimatePresence>
      </tbody>
    </table>
  );
}

function Stack({ p }: { p: StackPanel }) {
  const { reduce } = useContext(SceneCtx);
  return (
    <div className="flex min-w-36 flex-col gap-1.5">
      <span className="text-center font-mono text-[10px] font-semibold tracking-wider text-[var(--k-stack)] uppercase">top ↓</span>
      <AnimatePresence initial={false}>
        {p.items.length === 0 && (
          <motion.span key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-lg border border-dashed border-line px-3 py-2 text-center text-xs text-muted">
            empty
          </motion.span>
        )}
        {p.items.map((it, k) => {
          const t = it.tone ?? (k === 0 ? "hi" : "none");
          return (
            <motion.div
              key={`${p.items.length - k}-${it.label}`}
              data-at={`${p.id}/i:${k}`}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: -34, rotate: -3 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -30, x: 24, rotate: 8, scale: 0.9 }}
              transition={bouncy}
              className={cn("relative rounded-lg border border-b-[3px] px-3 py-1.5 font-mono text-[13px] transition-colors duration-300", TONE[t])}
            >
              <div className="font-semibold">{it.label}</div>
              {it.detail && <div className="text-[11.5px] text-muted">{it.detail}</div>}
              <Ping sig={`${t}|${it.label}|${it.detail ?? ""}`} tone={t} />
            </motion.div>
          );
        })}
      </AnimatePresence>
      <div className="h-1.5 rounded-full bg-[linear-gradient(90deg,transparent,var(--k-stack),transparent)] opacity-60" />
    </div>
  );
}

/** Prints a new line one character at a time. */
function TypeLine({ text }: { text: string }) {
  const { reduce } = useContext(SceneCtx);
  const [n, setN] = useState(reduce ? text.length : 0);
  useEffect(() => {
    if (reduce) return setN(text.length);
    setN(0);
    const step = Math.max(1, Math.ceil(text.length / 30));
    const t = setInterval(() => setN((k) => (k >= text.length ? (clearInterval(t), k) : k + step)), 22);
    return () => clearInterval(t);
  }, [text, reduce]);
  return <>{text.slice(0, n) || " "}</>;
}

function Output({ p }: { p: OutputPanel }) {
  const seen = useRef(p.lines.length);
  const prev = seen.current;
  useEffect(() => {
    seen.current = p.lines.length;
  }, [p.lines.length]);
  return (
    <div className="min-w-44 overflow-hidden rounded-lg border border-[color-mix(in_oklab,var(--k-output)_30%,var(--line))] bg-[#0f0e0d] text-[#ece5d8]">
      <div className="flex items-center gap-1 border-b border-white/10 px-2 py-1.5" aria-hidden="true">
        <span className="size-2 rounded-full bg-[#ff6b5f]" />
        <span className="size-2 rounded-full bg-[#febc2e]" />
        <span className="size-2 rounded-full bg-[#28c840]" />
      </div>
      <pre className="min-h-10 px-3 py-2 font-mono text-[13px] leading-relaxed">
        {p.lines.length === 0 ? (
          <span className="text-white/40">(nothing yet)</span>
        ) : (
          p.lines.map((l, k) => (
            <div key={k} className="flex">
              <span aria-hidden="true" className="mr-2 text-[#a5cc8c] select-none">›</span>
              <span data-at={`${p.id}/l:${k}`}>{k >= prev ? <TypeLine text={l} /> : l || " "}</span>
            </div>
          ))
        )}
        <span aria-hidden="true" className="ml-4 inline-block h-3.5 w-1.5 translate-y-0.5 bg-[#a5cc8c] [animation:pp-blink_1s_steps(1)_infinite]" />
      </pre>
    </div>
  );
}

const CODE_LH = 22;

function Code({ p }: { p: CodePanel }) {
  const { reduce, jump } = useContext(SceneCtx);
  const lines = useMemo(() => tokenLines(p.code.replace(/\n$/, "")), [p.code]);
  const goTo = useContext(JumpCtx);
  return (
    <pre className="relative font-mono text-[13px]" style={{ lineHeight: `${CODE_LH}px` }}>
      {p.line && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 rounded-md bg-[color-mix(in_oklab,var(--viz)_22%,transparent)] shadow-[inset_3px_0_0_var(--viz)]"
          style={{ height: CODE_LH }}
          initial={false}
          animate={{ y: (p.line - 1) * CODE_LH }}
          transition={reduce ? { duration: 0 } : bouncy}
        />
      )}
      {lines.map((toks, k) => {
        const n = k + 1;
        const now = p.line === n;
        const target = now ? null : jump(p.id, n);
        return (
          <div
            key={k}
            onClick={target !== null ? () => goTo(target) : undefined}
            title={target !== null ? `Jump to step ${target + 1}` : undefined}
            className={cn(
              "relative flex rounded-md pr-3 transition-colors duration-200",
              !now && p.marks?.includes(n) && "bg-surface-2",
              target !== null && "cursor-pointer hover:bg-surface-2",
            )}
          >
            <span className={cn("w-7 shrink-0 pr-2 text-right select-none", now ? "font-bold text-[var(--viz)]" : "text-muted/60")}>{now ? "▶" : n}</span>
            <span data-at={`${p.id}/l:${n}`} className={cn("whitespace-pre", now ? "text-ink" : "text-ink-2")}>
              {toks.length === 0
                ? " "
                : toks.map((t, j) => (
                    <span key={j} className={t.cls}>
                      {t.text}
                    </span>
                  ))}
            </span>
          </div>
        );
      })}
    </pre>
  );
}

function Chain({ p }: { p: ChainPanel }) {
  const { reduce } = useContext(SceneCtx);
  const ptrAt = (k: number) =>
    Object.entries(p.pointers ?? {})
      .filter(([, at]) => at === k)
      .map(([n]) => n);
  const noneAt = p.nodes.length;
  return (
    <div className="relative">
      <div className="flex items-start">
        <AnimatePresence initial={false}>
          {p.nodes.map((n, k) => {
            const t = n.tone ?? "none";
            return (
              <motion.div
                key={n.key ?? k}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.5, y: -12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.5, y: 12 }}
                transition={bouncy}
                className="flex items-start"
              >
                <div className="flex flex-col items-center gap-1">
                  <div data-at={`${p.id}/c:${k}`} className={cn("relative flex h-11 items-stretch rounded-lg border font-mono transition-colors duration-300", TONE[t])}>
                    {p.doubly && <span className="grid w-3 place-items-center border-r border-current/20 text-[9px] opacity-50">·</span>}
                    <span className="grid min-w-9 place-items-center px-2 text-[15px] font-semibold">
                      <Val v={n.v} />
                    </span>
                    <span className="grid w-3.5 place-items-center border-l border-current/20">
                      <span className="size-1.5 rounded-full bg-[var(--k-chain)]" />
                    </span>
                    <Ping sig={`${t}|${show(n.v)}`} tone={t} />
                  </div>
                  <Pointers names={ptrAt(k)} layoutKey={`${p.id}-ptr`} reserve={!!p.pointers} />
                </div>
                {(k < p.nodes.length - 1 || p.none !== false) && (
                  <span className="flex h-11 w-7 items-center justify-center">
                    {p.doubly ? (
                      <span className="text-[var(--k-chain)]">⇄</span>
                    ) : (
                      <Arrow color="var(--k-chain)" sig={`${n.key ?? k}->${show(p.nodes[k + 1]?.v ?? "None")}`} />
                    )}
                  </span>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
        {p.none !== false && p.cycleTo === undefined && (
          <div className="flex flex-col items-center gap-1">
            <span className="grid h-11 place-items-center font-mono text-[12px] text-muted">
              <span data-at={`${p.id}/none`} className="rounded-md border border-dashed border-line-2 px-1.5 py-0.5">
                None
              </span>
            </span>
            <Pointers names={ptrAt(noneAt)} layoutKey={`${p.id}-ptr`} reserve={!!p.pointers} />
          </div>
        )}
        {p.cycleTo !== undefined && (
          <span className="grid h-11 place-items-center font-mono text-[12px] font-semibold text-[var(--k-chain)]">↩ back to {show(p.nodes[p.cycleTo]?.v ?? "?")}</span>
        )}
      </div>
    </div>
  );
}

const SVG_FILL: Record<string, string> = {
  none: "var(--elev)",
  hi: "color-mix(in oklab, var(--viz) 38%, var(--elev))",
  ok: "color-mix(in oklab, var(--success) 32%, var(--elev))",
  bad: "color-mix(in oklab, var(--danger) 32%, var(--elev))",
  dim: "var(--elev)",
};
const SVG_STROKE: Record<string, string> = { none: "var(--line-2)", hi: "var(--viz)", ok: "var(--success)", bad: "var(--danger)", dim: "var(--line)" };

/** One round node for trees and graphs: pops in, changes colour smoothly, and pulses while highlighted. */
function SvgNode({ at, x, y, r, tone, children }: { at: string; x: number; y: number; r: number; tone: Tone | "none"; children: ReactNode }) {
  const { reduce } = useContext(SceneCtx);
  return (
    <motion.g
      initial={reduce ? false : { opacity: 0, scale: 0.3 }}
      animate={{ opacity: tone === "dim" ? 0.4 : 1, scale: 1 }}
      transition={bouncy}
      style={{ originX: `${x}px`, originY: `${y}px`, transformBox: "view-box" }}
    >
      {tone === "hi" && !reduce && (
        <motion.circle
          cx={x}
          cy={y}
          fill="none"
          stroke="var(--viz)"
          strokeWidth={2}
          initial={{ r, opacity: 0.6 }}
          animate={{ r: r + 9, opacity: 0 }}
          transition={{ duration: 1.3, repeat: Infinity, ease: "easeOut" }}
        />
      )}
      <motion.circle
        data-at={at}
        cx={x}
        cy={y}
        r={r}
        initial={false}
        animate={{ fill: SVG_FILL[tone], stroke: SVG_STROKE[tone] }}
        transition={{ duration: 0.3 }}
        strokeWidth={tone === "none" || tone === "dim" ? 2 : 2.5}
      />
      {children}
    </motion.g>
  );
}

/** Heap-order tree drawn in SVG. */
function Tree({ p }: { p: TreePanel }) {
  const { reduce } = useContext(SceneCtx);
  const depth = Math.max(1, Math.floor(Math.log2(p.nodes.length)) + 1);
  const W = Math.max(220, 2 ** (depth - 1) * 52);
  const H = depth * 62 + 10;
  const pos = (i: number) => {
    const d = Math.floor(Math.log2(i + 1));
    const k = i + 1 - 2 ** d;
    return { x: ((k + 0.5) / 2 ** d) * W, y: 26 + d * 62 };
  };
  const live = (i: number) => i < p.nodes.length && p.nodes[i] !== null && p.nodes[i] !== undefined;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="max-w-full overflow-visible" role="img" aria-label="Tree diagram">
      {p.nodes.map((_, i) => {
        if (!live(i) || i === 0) return null;
        const parent = Math.floor((i - 1) / 2);
        if (!live(parent)) return null;
        const a = pos(parent);
        const b = pos(i);
        const t = toneOf(i, p);
        const lit = t === "hi" || t === "ok";
        return (
          <motion.line
            key={`e${i}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1, stroke: lit ? SVG_STROKE[t] : "var(--line-2)" }}
            transition={{ duration: 0.4 }}
            strokeWidth={lit ? 3 : 2}
            strokeLinecap="round"
          />
        );
      })}
      {p.nodes.map((v, i) => {
        if (!live(i)) return null;
        const { x, y } = pos(i);
        const t = toneOf(i, p);
        return (
          <SvgNode key={`n${i}`} at={`${p.id}/c:${i}`} x={x} y={y} r={18} tone={t}>
            <text x={x} y={y + 5} textAnchor="middle" fontFamily="JetBrains Mono Variable, monospace" fontSize={String(v).length > 3 ? 11 : 14} fontWeight={600} fill="var(--ink)">
              {String(v)}
            </text>
            {p.labels?.[i] && (
              <text
                x={x}
                y={y + 33}
                textAnchor="middle"
                fontFamily="JetBrains Mono Variable, monospace"
                fontSize={10.5}
                fill="var(--viz)"
                fontWeight={700}
                paintOrder="stroke"
                stroke="var(--code-bg)"
                strokeWidth={3}
              >
                {p.labels[i]}
              </text>
            )}
          </SvgNode>
        );
      })}
    </svg>
  );
}

function Graph({ p }: { p: GraphPanel }) {
  const { reduce } = useContext(SceneCtx);
  const W = 300;
  const H = 200;
  const at = (id: string) => {
    const n = p.nodes.find((x) => x.id === id)!;
    return { x: 22 + (n.x / 100) * (W - 44), y: 22 + (n.y / 100) * (H - 44) };
  };
  const mk = `arrow-${p.id}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="max-w-full overflow-visible" role="img" aria-label="Graph diagram">
      <defs>
        {(["none", "hi", "ok", "bad", "dim"] as const).map((t) => (
          <marker key={t} id={`${mk}-${t}`} viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
            <path d="M0 0 10 5 0 10z" fill={SVG_STROKE[t]} />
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
        const lit = t === "hi" || t === "ok";
        return (
          <g key={k} opacity={t === "dim" ? 0.35 : 1} style={{ transition: "opacity .3s" }}>
            {lit && <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={SVG_STROKE[t]} strokeOpacity={0.25} strokeWidth={8} strokeLinecap="round" />}
            <motion.line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, delay: reduce ? 0 : k * 0.03 }}
              stroke={SVG_STROKE[t]}
              strokeWidth={lit ? 3.5 : 2}
              strokeLinecap="round"
              className={t === "hi" && !reduce ? "scene-dash" : undefined}
              markerEnd={p.directed ? `url(#${mk}-${t})` : undefined}
              style={{ transition: "stroke .3s" }}
            />
            {e.w !== undefined && (
              <g>
                <rect
                  x={(a.x + b.x) / 2 + (dy / len) * 10 - 9}
                  y={(a.y + b.y) / 2 - (dx / len) * 10 - 7}
                  width={18}
                  height={14}
                  rx={4}
                  fill="var(--code-bg)"
                  stroke={t === "none" ? "var(--line)" : SVG_STROKE[t]}
                />
                <text
                  x={(a.x + b.x) / 2 + (dy / len) * 10}
                  y={(a.y + b.y) / 2 - (dx / len) * 10 + 4}
                  textAnchor="middle"
                  fontSize={10.5}
                  fontWeight={700}
                  fontFamily="JetBrains Mono Variable, monospace"
                  fill={t === "none" ? "var(--muted)" : SVG_STROKE[t]}
                >
                  {String(e.w)}
                </text>
              </g>
            )}
          </g>
        );
      })}
      {p.nodes.map((n) => {
        const { x, y } = at(n.id);
        const t = n.tone ?? "none";
        return (
          <SvgNode key={n.id} at={`${p.id}/c:${n.id}`} x={x} y={y} r={16} tone={t}>
            <text x={x} y={y + 4.5} textAnchor="middle" fontSize={13} fontWeight={600} fontFamily="JetBrains Mono Variable, monospace" fill="var(--ink)">
              {n.id}
            </text>
            {n.label && (
              <text
                x={n.side === "left" ? x - 21 : n.side === "right" ? x + 21 : x}
                y={n.side === "above" ? y - 23 : n.side === "left" || n.side === "right" ? y + 4 : y + 30}
                textAnchor={n.side === "left" ? "end" : n.side === "right" ? "start" : "middle"}
                fontSize={10.5}
                fontWeight={700}
                fontFamily="JetBrains Mono Variable, monospace"
                fill="var(--viz)"
                paintOrder="stroke"
                stroke="var(--code-bg)"
                strokeWidth={3}
              >
                {n.label}
              </text>
            )}
          </SvgNode>
        );
      })}
    </svg>
  );
}

function Grid({ p }: { p: GridPanel }) {
  const { reduce } = useContext(SceneCtx);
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
              <th key={k} className="px-1 text-[10.5px] font-semibold text-[var(--k-grid)]">
                <span data-at={`${p.id}/h:${k}`}>{show(c)}</span>
              </th>
            ))}
          </tr>
        </thead>
      )}
      <tbody>
        {p.cells.map((row, r) => (
          <tr key={r}>
            {p.rowLabels && <th className="pr-1 text-right text-[10.5px] font-semibold text-[var(--k-grid)]"><span data-at={`${p.id}/r:${r}`}>{show(p.rowLabels[r])}</span></th>}
            {row.map((v, c) => {
              const t = tone(r, c);
              return (
                <td key={c} data-at={`${p.id}/c:${r},${c}`} className={cn("relative h-9 min-w-9 rounded-md border px-1.5 text-center font-semibold transition-[background,border-color,box-shadow,opacity] duration-300", TONE[t])}>
                  <motion.span
                    key={`${t}|${show(v)}`}
                    initial={reduce || t === "none" ? false : { scale: 1.35 }}
                    animate={{ scale: 1 }}
                    transition={bouncy}
                    className={cn("inline-block", valClass(v))}
                  >
                    {show(v)}
                  </motion.span>
                  <Ping sig={`${t}|${show(v)}`} tone={t} />
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const BOX_TONE: Record<Tone | "none", string> = {
  none: "border-[color-mix(in_oklab,var(--k-boxes)_40%,var(--line-2))] bg-[color-mix(in_oklab,var(--k-boxes)_6%,transparent)]",
  hi: "border-[var(--viz)] bg-[color-mix(in_oklab,var(--viz)_14%,transparent)] shadow-[0_8px_24px_-14px_var(--viz)]",
  ok: "border-success/70 bg-success/10",
  bad: "border-danger/70 bg-danger/10",
  dim: "border-line opacity-45",
};

function BoxView({ b, depth, at }: { b: Box; depth: number; at: string }) {
  const { reduce } = useContext(SceneCtx);
  return (
    <motion.div
      layout={reduce ? false : "position"}
      initial={reduce ? false : { opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={bouncy}
      className={cn("min-w-0 rounded-xl border-2 p-2.5 transition-colors duration-300", BOX_TONE[b.tone ?? "none"], depth > 0 && "border-dashed")}
    >
      <div className={cn("mb-1.5 font-mono text-[11.5px] font-semibold", b.tone === "hi" ? "text-[var(--viz)]" : "text-[var(--k-boxes)]")}>
        <span data-at={at}>{b.label}</span>
      </div>
      {b.items && b.items.length > 0 && (
        <ul className="mb-1 space-y-0.5 font-mono text-[13px] text-ink">
          {b.items.map((t, k) => (
            <li key={k} className="whitespace-pre">
              <span data-at={`${at}#${k}`}>{t}</span>
            </li>
          ))}
        </ul>
      )}
      {b.children && b.children.length > 0 && (
        <div className="mt-1.5 flex flex-wrap gap-2">
          {b.children.map((c, k) => (
            <BoxView key={k} b={c} depth={depth + 1} at={`${at}.${k}`} />
          ))}
        </div>
      )}
    </motion.div>
  );
}

function Boxes({ p }: { p: BoxesPanel }) {
  return (
    <div className="flex flex-wrap items-start gap-2.5">
      {p.boxes.map((b, k) => (
        <BoxView key={k} b={b} depth={0} at={`${p.id}/b:${k}`} />
      ))}
    </div>
  );
}

/** The link between two flow steps; a dot runs along it when the next step is the live one. */
function FlowLink({ live, col }: { live: boolean; col: boolean }) {
  const { reduce } = useContext(SceneCtx);
  return (
    <span className={cn("relative flex shrink-0 items-center", col ? "h-6 w-3 flex-col" : "h-3 w-7")} aria-hidden="true">
      <span className={cn("absolute rounded-full", col ? "inset-y-0 left-1/2 w-0.5 -translate-x-1/2" : "inset-x-0 top-1/2 h-0.5 -translate-y-1/2", live ? "bg-[var(--viz)]" : "bg-[var(--k-flow)] opacity-60")} />
      <span
        className={cn("absolute size-0 border-transparent", col ? "-bottom-0.5 left-1/2 -translate-x-1/2 border-x-4 border-t-[6px]" : "top-1/2 -right-0.5 -translate-y-1/2 border-y-4 border-l-[6px]")}
        style={col ? { borderTopColor: live ? "var(--viz)" : "var(--k-flow)" } : { borderLeftColor: live ? "var(--viz)" : "var(--k-flow)" }}
      />
      {live && !reduce && (
        <motion.span
          className="absolute size-2 rounded-full bg-[var(--viz)] shadow-[0_0_8px_var(--viz)]"
          style={col ? { left: "50%", marginLeft: -4 } : { top: "50%", marginTop: -4 }}
          initial={col ? { top: "-10%" } : { left: "-10%" }}
          animate={col ? { top: "80%" } : { left: "80%" }}
          transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
    </span>
  );
}

function Flow({ p }: { p: FlowPanel }) {
  const { reduce } = useContext(SceneCtx);
  const col = p.dir === "col";
  return (
    <div className={cn("flex items-center gap-1.5", col ? "flex-col" : "flex-wrap justify-center")}>
      {p.steps.map((s, k) => {
        const t = s.tone ?? "none";
        return (
          <Fragment key={k}>
            {k > 0 && <FlowLink live={t === "hi"} col={col} />}
            <motion.div
              data-at={`${p.id}/s:${k}`}
              initial={reduce ? false : { opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: t === "hi" && !reduce ? 1.05 : 1 }}
              transition={{ ...bouncy, delay: reduce ? 0 : k * 0.05 }}
              className={cn("relative rounded-lg border px-3 py-1.5 text-center transition-colors duration-300", TONE[t])}
            >
              <div className="font-mono text-[13px] font-semibold whitespace-pre">{s.label}</div>
              {s.sub && <div className="text-[11.5px] text-muted">{s.sub}</div>}
              <Ping sig={`${t}|${s.label}`} tone={t} />
            </motion.div>
          </Fragment>
        );
      })}
    </div>
  );
}

function Note({ p }: { p: NotePanel }) {
  return (
    <p data-at={`${p.id}/t`} className={cn("max-w-72 text-[13.5px] leading-relaxed", p.tone === "bad" ? "text-danger" : p.tone === "ok" ? "text-success" : "text-ink-2")}>
      <Rich text={p.text} />
    </p>
  );
}
