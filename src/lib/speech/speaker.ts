/**
 * Reads text aloud with the browser's own voices (Web Speech API): free, nothing to download, and
 * local voices work offline. One thing speaks at a time, app-wide.
 *
 * The quirks this hides:
 *  - Chrome cuts long texts off after ~15 s with online voices → one utterance per sentence.
 *  - Android can't really pause → pausing stops, and playing again restarts the sentence.
 *  - Some voices never send word events (Chrome's Google ones) → words are timed from the pace that
 *    voice kept in its last sentences, starting fresh at every sentence so it can't drift far.
 *  - Some devices have no voice at all, or one that never starts → the words are highlighted at
 *    reading speed instead, so the player keeps working without sound.
 */
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useSettings } from "@/store/settingsStore";
import { toSentences, type Sentence } from "./speakable";

const synth = typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window ? window.speechSynthesis : null;

// ---------- voices ----------

let voices: SpeechSynthesisVoice[] = [];
const voiceListeners = new Set<() => void>();
function refreshVoices() {
  voices = synth ? synth.getVoices().filter((v) => /^en\b/i.test(v.lang.replace("_", "-"))) : [];
  voiceListeners.forEach((l) => l());
}
if (synth) {
  refreshVoices();
  synth.addEventListener?.("voiceschanged", refreshVoices);
}

/** English voices on this device (they can arrive a moment after the page loads). */
export function useVoices(): SpeechSynthesisVoice[] {
  return useSyncExternalStore(
    (l) => {
      voiceListeners.add(l);
      return () => voiceListeners.delete(l);
    },
    () => voices,
  );
}

const NOVELTY = /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|eloquence|espeak/i;

function score(v: SpeechSynthesisVoice) {
  let s = 0;
  if (/natural|neural|premium|enhanced|siri/i.test(v.name)) s += 40;
  if (/google/i.test(v.name)) s += 20;
  if (v.lang.replace("_", "-").toLowerCase() === navigator.language.toLowerCase()) s += 15;
  if (v.default) s += 4;
  if (NOVELTY.test(v.name)) s -= 60;
  if (!v.localService && !navigator.onLine) s -= 500;
  return s;
}

/** The voice the learner picked, else the most natural-sounding English one. */
export function chooseVoice(saved: string | null, localOnly = false): SpeechSynthesisVoice | null {
  const pool = localOnly ? voices.filter((v) => v.localService) : voices;
  const mine = pool.find((v) => v.voiceURI === saved);
  if (mine && (mine.localService || navigator.onLine)) return mine;
  return [...pool].sort((a, b) => score(b) - score(a))[0] ?? null;
}

/** A voice that's clearly someone else than `main`, for the second buddy. Null if the device has only one good voice. */
function otherVoice(main: SpeechSynthesisVoice | null, localOnly: boolean): SpeechSynthesisVoice | null {
  const pool = voices.filter((v) => v.voiceURI !== main?.voiceURI && v.name !== main?.name && (!localOnly || v.localService) && score(v) >= 0);
  return pool.sort((a, b) => score(b) - score(a))[0] ?? null;
}

// ---------- speaking ----------

/** Speeds offered wherever something is read aloud. */
export const VOICE_RATES = [0.8, 1, 1.3] as const;

interface Job {
  owner: object;
  stop: () => void;
  /** Something else started speaking. */
  interrupted: () => void;
}
let job: Job | null = null;

export interface SayOptions {
  /** Carry on from the sentence a stop() interrupted, if the text is the same. */
  resume?: boolean;
  /** No sound: the words light up at reading speed. */
  mute?: boolean;
  /** Use a second, higher voice (Bindu's). */
  second?: boolean;
}

interface Events {
  sentence: (index: number, s: Sentence) => void;
  token: (i: number | null) => void;
  done: () => void;
  interrupted: () => void;
  /** Called when there's no sound and the silent fallback takes over. */
  silent: () => void;
}

/** True once a voice has failed to start: go straight to the silent fallback until the voice changes. */
let broken = false;
export function resetVoiceFailure() {
  broken = false;
}

/** Milliseconds per character at speed 1, learned per voice from the sentences it has spoken. */
const pace = new Map<string, number>();
const MS_PER_CHAR = 66;

function start(owner: object, text: string, from: number, on: Events, opts: SayOptions = {}): () => void {
  // Chrome can drop an utterance queued right after cancel(), so leave a short gap.
  let cancelled = !!job;
  if (job && job.owner !== owner) job.interrupted();
  job?.stop();

  const sentences = toSentences(text);
  let live = true;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let ticker: ReturnType<typeof setTimeout> | undefined;
  let triedLocal = false;

  const me: Job = {
    owner,
    interrupted: on.interrupted,
    stop() {
      if (!live) return;
      live = false;
      clearTimeout(timer);
      clearTimeout(ticker);
      if (job === me) job = null;
      synth?.cancel();
    },
  };
  job = me;

  const next = (k: number) => {
    if (!live) return;
    clearTimeout(timer);
    if (k >= sentences.length) {
      live = false;
      if (job === me) job = null;
      on.token(null);
      on.done();
      return;
    }
    on.sentence(k, sentences[k]);
    on.token(null);
    if (!synth || broken || opts.mute) silent(k);
    else aloud(k);
  };

  /** Light up a sentence word by word on a timer. */
  const tick = (s: Sentence, msPerChar: number, after?: () => void) => {
    const step = (m: number) => {
      if (!live) return;
      if (m >= s.marks.length) return after?.();
      on.token(s.marks[m].token);
      const until = s.marks[m + 1]?.at ?? s.spoken.length;
      ticker = setTimeout(() => step(m + 1), Math.max(2, until - s.marks[m].at) * msPerChar);
    };
    step(0);
  };

  const silent = (k: number) => {
    if (!opts.mute) on.silent();
    tick(sentences[k], MS_PER_CHAR / useSettings.getState().voiceRate, () => next(k + 1));
  };

  const aloud = (k: number) => {
    const s = sentences[k];
    const { voiceRate, voiceURI } = useSettings.getState();
    const u = new SpeechSynthesisUtterance(s.spoken);
    const main = chooseVoice(voiceURI, triedLocal);
    const other = opts.second ? otherVoice(main, triedLocal) : null;
    const voice = other ?? main;
    if (voice) u.voice = voice;
    // With only one voice to share, the pitch tells the buddies apart.
    if (opts.second) u.pitch = other ? 1.2 : 1.6;
    u.lang = voice?.lang ?? "en-US";
    u.rate = voiceRate;
    const voiceId = voice?.voiceURI ?? "default";
    let settled = false;
    let began = 0;
    let reportsWords = false;
    const finish = (then: () => void) => {
      if (settled || !live) return;
      settled = true;
      clearTimeout(timer);
      clearTimeout(ticker);
      then();
    };
    /** No sound: try a voice stored on the device once, then carry on silently. */
    const fail = () =>
      finish(() => {
        synth!.cancel();
        if (!triedLocal && voice && !voice.localService && voices.some((v) => v.localService)) {
          triedLocal = true;
          aloud(k);
        } else {
          broken = true;
          silent(k);
        }
      });
    u.onstart = () => {
      if (settled || !live) return;
      clearTimeout(timer);
      began = performance.now();
      tick(s, (pace.get(voiceId) ?? MS_PER_CHAR) / voiceRate);
      // A voice that never reports the end must not freeze the lesson.
      timer = setTimeout(() => finish(() => (synth!.cancel(), next(k + 1))), (s.spoken.length * 200) / voiceRate + 6000);
    };
    u.onboundary = (e) => {
      if (settled || !live || (e.name && e.name !== "word")) return;
      if (!reportsWords) clearTimeout(ticker);
      reportsWords = true;
      let hit = s.marks[0];
      for (const m of s.marks) if (m.at <= e.charIndex) hit = m;
      if (hit) on.token(hit.token);
    };
    u.onend = () => {
      const took = ((performance.now() - began) * voiceRate) / s.spoken.length;
      // Very short sentences say little about the pace, and a throttled tab says nothing.
      if (began && s.spoken.length > 20 && took > 25 && took < 160) pace.set(voiceId, pace.has(voiceId) ? (pace.get(voiceId)! + took) / 2 : took);
      finish(() => next(k + 1));
    };
    u.onerror = (e) => {
      if (e.error === "interrupted" || e.error === "canceled") return;
      fail();
    };
    const go = () => {
      if (!live) return;
      synth!.resume();
      synth!.speak(u);
      // Online voices can take a moment; with no voices at all there's nothing to wait for.
      timer = setTimeout(fail, synth!.getVoices().length ? 5000 : 1200);
    };
    if (cancelled || synth!.speaking || synth!.pending) timer = setTimeout(go, 80);
    else go();
    cancelled = false;
  };

  next(Math.min(from, Math.max(0, sentences.length - 1)));
  return me.stop;
}

if (typeof window !== "undefined") window.addEventListener("pagehide", () => job?.stop());

// ---------- hook ----------

export interface Narrator {
  /** What's being said now, or null. */
  text: string | null;
  /** The sentence being said, as a token range of `text`. */
  range: { from: number; to: number } | null;
  /** The word being said (a token index of `text`), when the voice reports words. */
  token: number | null;
  /** True when this device gave no sound and the words are only highlighted. */
  silent: boolean;
  say: (text: string, onDone?: () => void, opts?: SayOptions) => void;
  stop: () => void;
}

/** A voice for one component. It stops when the component goes away or another one starts talking. */
export function useNarrator(onInterrupted?: () => void): Narrator {
  const owner = useRef({});
  const stopRef = useRef<(() => void) | null>(null);
  const place = useRef({ text: "", sentence: 0 });
  const interrupted = useRef(onInterrupted);
  interrupted.current = onInterrupted;
  const [now, setNow] = useState<Pick<Narrator, "text" | "range" | "token">>({ text: null, range: null, token: null });
  const [silent, setSilent] = useState(false);

  const clear = useCallback(() => setNow({ text: null, range: null, token: null }), []);

  const stop = useCallback(() => {
    stopRef.current?.();
    stopRef.current = null;
    clear();
  }, [clear]);

  const say = useCallback<Narrator["say"]>(
    (text, onDone, opts) => {
      const from = opts?.resume && place.current.text === text ? place.current.sentence : 0;
      place.current = { text, sentence: from };
      setSilent(false);
      stopRef.current = start(owner.current, text, from, {
        sentence: (k, s) => {
          place.current.sentence = k;
          setNow({ text, range: { from: s.from, to: s.to }, token: null });
        },
        token: (token) => setNow((n) => (n.token === token ? n : { ...n, token })),
        done: () => {
          place.current = { text: "", sentence: 0 };
          clear();
          onDone?.();
        },
        interrupted: () => {
          clear();
          interrupted.current?.();
        },
        silent: () => setSilent(true),
      }, opts);
    },
    [clear],
  );

  useEffect(() => () => stopRef.current?.(), []);

  return { ...now, silent, say, stop };
}

// ---------- answer sounds ----------

let audio: AudioContext | null = null;

/** Two soft notes: up for a right answer, down for a wrong one. */
export function chime(ok: boolean) {
  try {
    audio ??= new AudioContext();
    void audio.resume();
    const t = audio.currentTime;
    (ok ? [587.3, 880] : [330, 262]).forEach((freq, i) => {
      const osc = audio!.createOscillator();
      const gain = audio!.createGain();
      const at = t + i * 0.12;
      osc.type = "triangle";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.12, at + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.28);
      osc.connect(gain).connect(audio!.destination);
      osc.start(at);
      osc.stop(at + 0.3);
    });
  } catch {
    // No audio output: the answer colours still say it.
  }
}
