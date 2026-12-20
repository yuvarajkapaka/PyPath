/**
 * Turns lesson text (with `code` and **bold**) into something a voice can read, while remembering
 * which word on the screen each spoken part belongs to. "`pnr[0]` is `'P'`" is read as
 * "pnr at 0 is P". Pure text in, text out: checked by `npm run check:talks`.
 */

export interface Token {
  /** What the screen shows, without the markup. Plain words keep the space after them. */
  text: string;
  kind: "plain" | "bold" | "code";
}

export interface Sentence {
  /** Tokens [from, to) belong to this sentence. */
  from: number;
  to: number;
  /** What the voice says. */
  spoken: string;
  /** Where each token starts in `spoken`. */
  marks: { at: number; token: number }[];
}

/** Split text into the words the screen shows. A piece of inline code is one token. */
export function tokenize(text: string): Token[] {
  const out: Token[] = [];
  for (const part of text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g)) {
    if (!part) continue;
    if (part.length > 1 && part.startsWith("`") && part.endsWith("`")) out.push({ text: part.slice(1, -1), kind: "code" });
    else {
      const bold = part.startsWith("**") && part.endsWith("**") && part.length > 4;
      // Bold text can hold code of its own: "**at most `k`**".
      if (bold && part.includes("`")) out.push(...tokenize(part.slice(2, -2)).map((t): Token => (t.kind === "plain" ? { ...t, kind: "bold" } : t)));
      else for (const w of (bold ? part.slice(2, -2) : part).match(/\s*\S+\s*|\s+/g) ?? []) out.push({ text: w, kind: bold ? "bold" : "plain" });
    }
  }
  return out;
}

const SUPER: Record<string, string> = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", ⁿ: "n" };

function powers(s: string) {
  return s.replace(/(\w)√/g, "$1 root ").replace(/√/g, "root ").replace(/α/g, "alpha").replace(/ε/g, "epsilon").replace(/\|(\w+)\|/g, "size of $1").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ]+/g, (m) => {
    const n = [...m].map((c) => SUPER[c]).join("");
    return n === "2" ? " squared" : n === "3" ? " cubed" : ` to the power ${n}`;
  });
}

/** Code shown on its own, where the symbol itself is the topic: "`//` drops the decimals". */
const ALONE: Record<string, string> = {
  "=": "the equals sign",
  "==": "double equals",
  "!=": "not equal",
  "+": "plus",
  "-": "minus",
  "*": "star",
  "/": "slash",
  "//": "double slash",
  "%": "the percent sign",
  "**": "double star",
  "<": "less than",
  ">": "greater than",
  "<=": "less than or equal",
  ">=": "greater than or equal",
  "≤": "less than or equal",
  "≥": "greater than or equal",
  "+=": "plus equals",
  "&": "the and sign",
  "|": "the pipe sign",
  "^": "the caret",
  "~": "the tilde",
  "<<": "shift left",
  ">>": "shift right",
  ":": "a colon",
  ",": "a comma",
  "#": "a hash",
  "?": "a question mark",
  "@": "the at sign",
  "−": "minus",
  "(": "an opening bracket",
  ")": "a closing bracket",
  "()": "round brackets",
  "[]": "an empty list",
  "{}": "curly brackets",
  "{": "an opening curly bracket",
  "}": "a closing curly bracket",
  "[": "an opening square bracket",
  "]": "a closing square bracket",
  '""': "an empty string",
  "\\n": "a new line",
};

const OPS: [string, string][] = [
  ["=...", " equals something "],
  ["<<", " shifted left by "],
  [">>", " shifted right by "],
  [" ^ ", " X or "],
  ["^", " to the power "],
  ["~", " not "],
  ["·", " times "],
  ["...", " "],
  ["…", " "],
  ["**=", " to the power equals "],
  ["//=", " floor divide equals "],
  ["->", " returns "],
  ["→", " gives "],
  ["==", " equals "],
  ["!=", " is not equal to "],
  ["<=", " is at most "],
  [">=", " is at least "],
  ["≤", " is at most "],
  ["≥", " is at least "],
  ["⇄", ", "],
  ["≠", " is not equal to "],
  ["≈", " is about "],
  ["+=", " plus equals "],
  ["-=", " minus equals "],
  ["*=", " times equals "],
  ["**", " to the power "],
  ["//", " floor divided by "],
  ["=", " equals "],
  ["<", " is less than "],
  [">", " is greater than "],
  ["+", " plus "],
  ["-", " minus "],
  ["−", " minus "],
  ["*", " times "],
  ["×", " times "],
  ["/", " divided by "],
  ["%", " mod "],
  ["&", " and "],
  ["|", " or "],
  ["@", " at "],
  [":", ", "],
  [",", ", "],
  [";", ", "],
  [".", " dot "],
];

const WORDS: Record<string, string> = { str: "string", elif: "el if", kwargs: "keyword args", nums: "nums", strs: "strings", idx: "index", nr: "n r", nc: "n c", lo: "low", hi: "high", inf: "infinity", chr: "char" };

function word(w: string): string {
  const dunder = /^__(\w+?)__$/.exec(w);
  if (dunder) return `dunder ${dunder[1].replace(/_/g, " ")}`;
  return WORDS[w] ?? (w.replace(/_+/g, " ").trim() || "underscore");
}

/** Index of the bracket that closes the one at `i`, or -1. */
function closing(s: string, i: number): number {
  const pair: Record<string, string> = { "(": ")", "[": "]", "{": "}" };
  const open = s[i];
  let depth = 0;
  for (let k = i; k < s.length; k++) {
    if (s[k] === open) depth++;
    else if (s[k] === pair[open] && --depth === 0) return k;
  }
  return -1;
}

function slice(body: string): string {
  const [a, b, step] = body.split(":").map((x) => x.trim());
  if (!a && !b && step === "-1") return " reversed ";
  const range = a && b ? `from ${code(a)} to ${code(b)}` : a ? `from ${code(a)} to the end` : b ? `up to ${code(b)}` : "from start to end";
  return ` ${range}${step ? `, in steps of ${code(step)}` : ""} `;
}

function code(src: string): string {
  let out = "";
  let i = 0;
  /** True when the last thing was a value, so "-" means minus-between and "[" means an index. */
  let value = false;
  while (i < src.length) {
    const rest = src.slice(i);
    const str = /^[rf]?("([^"\\]|\\.)*"|'([^'\\]|\\.)*')/.exec(rest);
    if (str) {
      const body = ALONE[str[1].slice(1, -1)] ?? str[1].slice(1, -1);
      out += body.trim() ? ` ${body.replace(/\\n/g, " new line ").replace(/\\/g, " backslash ").replace(/[{}_]/g, " ")} ` : body ? " a space " : " an empty string ";
      value = true;
      i += str[0].length;
      continue;
    }
    const num = /^\d[\d,_]*\d(?:\.\d+)?|^\d+(?:\.\d+)?/.exec(rest);
    if (num && !(num[0].includes(",") && !/^\d{1,3}(,\d{3})+/.test(num[0]))) {
      out += num[0];
      value = true;
      i += num[0].length;
      continue;
    }
    if (num) {
      const n = /^\d+/.exec(rest)![0];
      out += n;
      value = true;
      i += n.length;
      continue;
    }
    const name = /^[\p{L}_][\p{L}\p{N}_]*/u.exec(rest);
    if (name) {
      out += ` ${word(name[0])} `;
      value = !/^(and|or|not|in|is|if|else|elif|return|for|while|yield|lambda|def|class|print|await)$/.test(name[0]);
      i += name[0].length;
      continue;
    }
    const ch = src[i];
    if (ch === "[" || ch === "(" || ch === "{") {
      const end = closing(src, i);
      const body = end < 0 ? src.slice(i + 1) : src.slice(i + 1, end);
      if (ch === "[" && value) out += /:/.test(body) ? slice(body) : ` at ${code(body)} `;
      else if (!body.trim()) out += ch === "[" ? " empty list " : ch === "{" ? " empty curly brackets " : "";
      else out += `, ${code(body)}, `;
      value = true;
      i = end < 0 ? src.length : end + 1;
      continue;
    }
    const star = /^\*{1,2}(?=[\p{L}_[{])/u.exec(rest);
    if (star && !value) {
      out += star[0].length === 2 ? " double star " : " star ";
      i += star[0].length;
      continue;
    }
    const op = OPS.find(([o]) => rest.startsWith(o));
    if (op) {
      out += op[1];
      value = false;
      i += op[0].length;
      continue;
    }
    out += ch === "\\" ? " backslash " : /\s/.test(ch) ? " " : /[\])}"'`]/.test(ch) ? "" : ch;
    i++;
  }
  return tidy(out);
}

function tidy(s: string) {
  return s
    .replace(/\s+/g, " ")
    .replace(/(\s*,)+/g, ",")
    .replace(/,(?=[^\s\d])/g, ", ")
    .replace(/^[\s,]+|[\s,]+$/g, "");
}

const BIG_O = /\bO\(((?:[^()]|\([^()]*\))*)\)/g;

/** How a piece of inline code is read aloud. */
export function speakCode(src: string): string {
  const s = src.trim();
  if (ALONE[s] ?? ALONE[s.replace(/\s/g, "")]) return ALONE[s] ?? ALONE[s.replace(/\s/g, "")];
  if (/^O\(.*\)$/.test(s)) return bigO(s);
  if (/^[()[\]{}]{3,}$/.test(s)) return "this one";
  // "every number `<= k`" is "every number at most k"; "`x <= k`" keeps its "is".
  const said = powers(code(powers(s)));
  return (/^(<=?|>=?|≤|≥)/.test(s) ? said.replace(/^is /, "") : said) || s;
}

function bigO(s: string) {
  return s.replace(BIG_O, (_, body: string) => `O of ${powers(body.replace(/×|\*/g, " times ").replace(/\+/g, " plus ").replace(/\^/g, " to the power ").replace(/[()]/g, " "))
    .replace(/\s+/g, " ")
    .trim()}`);
}

/** Symbols written as words of their own in running text: "42 + 8 = 50". */
const LOOSE: Record<string, string> = {
  "+": "plus",
  "-": "minus",
  "−": "minus",
  "–": ",",
  "—": ",",
  "=": "equals",
  "×": "times",
  "*": "times",
  "/": "divided by",
  "÷": "divided by",
  "→": ",",
  "⇄": ",",
  "≠": "is not equal to",
  "≈": "is about",
  "≡": "is the same as",
  "[]": "an empty list",
  "≤": "is at most",
  "≥": "is at least",
  "<": "is less than",
  ">": "is greater than",
  "<=": "is at most",
  ">=": "is at least",
  "==": "equals",
  Rs: "rupees",
  "|": "or",
  $: "a dollar sign",
  "^": "X or",
  XOR: "X or",
  "·": "times",
  "…": ",",
  "…,": ",",
  "...,": "and so on,",
};

/** How a plain word is read aloud (surrounding space kept). */
function speakWord(raw: string): string {
  const [, lead, w, trail] = /^(\s*)(.*?)(\s*)$/s.exec(raw)!;
  if (LOOSE[w]) return lead + LOOSE[w] + trail;
  // Brackets as the thing itself, "(()())": the highlight shows which one is meant.
  const pairs = /^["']?([()[\]{}]{2,})["']?([.,;:]?)$/.exec(w);
  if (pairs) return lead + "this one" + pairs[2] + trail;
  const quoted = /^["'“‘]([^\p{L}\p{N}\s]{1,2})["'”’]$/u.exec(w);
  if (quoted && ALONE[quoted[1]]) return lead + ALONE[quoted[1]] + trail;
  const sign = /^([+−≤≥×])([.,;:!?])$/.exec(w);
  if (sign) return lead + LOOSE[sign[1]] + sign[2] + trail;
  // A small tuple such as "(0,−1)".
  const tuple = /^\(([−-]?\d+),([−-]?\d+)\)(.*)$/.exec(w);
  if (tuple) return `${lead}${tuple[1].replace(/[−-]/, "minus ")} ${tuple[2].replace(/[−-]/, "minus ")}${tuple[3] || ","}${trail}`;
  const s = powers(w)
    .replace(/(\w)([–→]|\.\.)(?=\w)/g, "$1 to ")
    .replace(/\.{2,}/g, "")
    .replace(/\bXOR\b/g, "X or")
    .replace(/(\d)×/g, "$1 times")
    .replace(/^([([]?)[−-](?=[\d∞])/, "$1minus ")
    .replace(/^([([]?)−(?=\p{L})/u, "$1minus ")
    .replace(/(\p{L})\((?=[^)])(?!(?<!\blen\()s\))/gu, "$1 ")
    .replace(/_/g, " ")
    .replace(/[∞]/g, "infinity")
    .replace(/(\w)−(?=\w)/g, "$1 minus ")
    .replace(/^×(?=\d)/, "times ")
    .replace(/^÷(?=\d)/, "divided by ")
    .replace(/(\S)\^(?=\S)/g, "$1 to the power ")
    .replace(/,?…,?/g, ",")
    .replace(/\*/g, "")
    .replace(/([!?])["”]?\.$/, "$1")
    .replace(/["“”[\]{}]/g, "");
  // Brackets become a short pause: "text (str)" is read "text, str".
  return (s.startsWith("(") ? ", " : lead) + s.replace(/\((?=.)/g, "").replace(/\)(?=$)/, ",").replace(/\)(?=[.,;:!?])/g, "").replace(/[()]/g, "") + trail;
}

/** "The `=`" is "the equals sign", not "the the equals sign". */
function afterArticle(before: string, said: string) {
  return /\b(the|an?|its|each|every|one|this|that)\s*$/i.test(before) ? said.replace(/^(the|an?) (?=\w)/, "") : said;
}

/** Sentences to speak one at a time: short utterances never get cut off, and pausing can resume at the sentence. */
export function toSentences(text: string): Sentence[] {
  const tokens = tokenize(text);
  const out: Sentence[] = [];
  let cur: Sentence = { from: 0, to: 0, spoken: "", marks: [] };
  /** Inside a big-O written over several words, "O(n log n)". */
  let inO = false;
  const close = (to: number) => {
    cur.to = to;
    cur.spoken = cur.spoken.trimEnd().replace(/,$/, "").replace(/,?\s*([.!?])\.?$/, "$1");
    if (/[\p{L}\p{N}]/u.test(cur.spoken)) out.push(cur);
    else if (out.length) out[out.length - 1].to = to;
    cur = { from: to, to, spoken: "", marks: [] };
  };
  tokens.forEach((t, i) => {
    let said: string;
    if (t.kind === "code") said = afterArticle(cur.spoken, speakCode(t.text));
    else {
      let w = bigO(t.text);
      if (inO && w.includes(")")) {
        w = w.replace(")", "");
        inO = false;
      }
      if (/\bO\(/.test(w)) {
        w = w.replace(/\bO\(/, "O of ");
        inO = true;
      }
      said = speakWord(w);
      // "All primes ≤ n" is "all primes at most n" and "is ≤ n" needs one "is"; "i ≤ n" keeps its own.
      if (/^\s*[≤≥]\s*$/.test(t.text) && /(\p{L}{3,}s|\bis|\bbe)\s*$/u.test(cur.spoken)) said = said.replace("is at", "at");
    }
    // A pause comes straight after the word before it.
    if (/^\s*,/.test(said)) {
      cur.spoken = cur.spoken.trimEnd();
      said = said.replace(/^[\s,]+/, /[,:;]$/.test(cur.spoken) || !cur.spoken ? "" : ", ");
      if (cur.spoken && !/^[\s,]/.test(said)) said = ` ${said}`;
    }
    const gap = cur.spoken && t.kind === "code" && /[\p{L}\p{N}]$/u.test(cur.spoken) ? " " : "";
    cur.marks.push({ at: cur.spoken.length + gap.length, token: i });
    cur.spoken += gap + (cur.spoken ? said : said.trimStart());
    const ends = t.kind !== "code" && !/^\s*["'“‘]?\?["'”’]?\s*$/.test(t.text) && /[.!?]["'”’)]*\s*$/.test(t.text) && (i === tokens.length - 1 || /\s$/.test(t.text) || /^\s/.test(tokens[i + 1].text));
    if (ends) close(i + 1);
  });
  if (cur.marks.length) close(tokens.length);
  return out;
}

/** Rough speaking time at normal speed, for "about 2 min" labels and progress bars. */
export function estimateMs(text: string): number {
  return toSentences(text).reduce((ms, s) => ms + s.spoken.length * 66 + 350, 0);
}
