/** Tiny Python highlighter for static code blocks (Monaco is only used for editable code). */

const KEYWORDS = new Set(
  "False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(
    " ",
  ),
);
const BUILTINS = new Set(
  "print input len range int float str bool list dict set tuple sum min max sorted enumerate zip map filter open type isinstance round abs any all super self next iter reversed".split(
    " ",
  ),
);

export type Token = { text: string; cls?: string };

const RE =
  /(#[^\n]*)|([rbfRBF]{0,2}"""[\s\S]*?"""|[rbfRBF]{0,2}'''[\s\S]*?'''|[rbfRBF]{0,2}"(?:\\.|[^"\\\n])*"|[rbfRBF]{0,2}'(?:\\.|[^'\\\n])*')|(\b\d[\d_]*(?:\.\d+)?\b)|(@[A-Za-z_]\w*)|([A-Za-z_]\w*)/g;

export function highlightPython(code: string): Token[] {
  const out: Token[] = [];
  let last = 0;
  let prevWord = "";
  for (const m of code.matchAll(RE)) {
    const i = m.index ?? 0;
    if (i > last) out.push({ text: code.slice(last, i) });
    const [text, comment, str, num, deco, word] = m;
    let cls: string | undefined;
    if (comment) cls = "tok-comment";
    else if (str) cls = "tok-string";
    else if (num) cls = "tok-number";
    else if (deco) cls = "tok-deco";
    else if (word) {
      if (prevWord === "def" || prevWord === "class") cls = "tok-def";
      else if (KEYWORDS.has(word)) cls = "tok-keyword";
      else if (BUILTINS.has(word)) cls = "tok-builtin";
      prevWord = word;
    }
    out.push({ text, cls });
    last = i + text.length;
  }
  if (last < code.length) out.push({ text: code.slice(last) });
  return out;
}
