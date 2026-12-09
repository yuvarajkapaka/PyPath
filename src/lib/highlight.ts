/** Tiny Python highlighter for static code blocks (Monaco is only used for editable code). */

/**
 * The same words Monaco's Python grammar colours as keywords (it counts builtins like print, len and
 * range as keywords too), so code looks the same before and after the full editor loads.
 */
const KEYWORDS = new Set(
  (
    "False None True _ and as assert async await break case class continue def del elif else except exec finally for from global if import in is lambda match nonlocal not or pass print raise return try type while with yield " +
    "int float long complex hex abs all any apply basestring bin bool buffer bytearray callable chr classmethod cmp coerce compile delattr dict dir divmod enumerate eval execfile file filter format frozenset getattr globals hasattr hash help id input intern isinstance issubclass iter len locals list map max memoryview min next object oct open ord pow property reversed range raw_input reduce reload repr round self set setattr slice sorted staticmethod str sum super tuple unichr unicode vars xrange zip " +
    "__dict__ __methods__ __members__ __class__ __bases__ __name__ __mro__ __subclasses__ __init__ __import__"
  ).split(" "),
);

export type Token = { text: string; cls?: string };

const RE =
  /(#[^\n]*)|([rbfRBF]{0,2}"""[\s\S]*?"""|[rbfRBF]{0,2}'''[\s\S]*?'''|[rbfRBF]{0,2}"(?:\\.|[^"\\\n])*"|[rbfRBF]{0,2}'(?:\\.|[^'\\\n])*')|(\b\d[\d_]*(?:\.\d+)?\b)|(@[A-Za-z_]\w*)|([A-Za-z_]\w*)|([,:;()[\]{}])/g;

export function highlightPython(code: string): Token[] {
  const out: Token[] = [];
  let last = 0;
  for (const m of code.matchAll(RE)) {
    const i = m.index ?? 0;
    if (i > last) out.push({ text: code.slice(last, i) });
    const [text, comment, str, num, deco, word, punct] = m;
    if (str && /^[rbRB]?[fF]/.test(str)) pushFString(out, str);
    else if (punct) out.push({ text, cls: "tok-punct" });
    else {
      let cls: string | undefined;
      if (comment) cls = "tok-comment";
      else if (str) cls = "tok-string";
      else if (num) cls = "tok-number";
      else if (deco) cls = "tok-deco";
      else if (word && KEYWORDS.has(word)) cls = "tok-keyword";
      out.push({ text, cls });
    }
    last = i + text.length;
  }
  if (last < code.length) out.push({ text: code.slice(last) });
  return out;
}

/** An f-string: the text is a string, the {expressions} inside are plain code (as in the editor). */
function pushFString(out: Token[], str: string) {
  let at = 0;
  for (const m of str.matchAll(/\{\{|\}\}|\{[^{}]*\}/g)) {
    if (m[0] === "{{" || m[0] === "}}") continue;
    const i = m.index ?? 0;
    if (i > at) out.push({ text: str.slice(at, i), cls: "tok-string" });
    out.push({ text: m[0] });
    at = i + m[0].length;
  }
  if (at < str.length) out.push({ text: str.slice(at), cls: "tok-string" });
}
