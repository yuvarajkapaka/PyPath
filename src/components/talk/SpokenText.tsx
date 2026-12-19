import { useMemo } from "react";
import { tokenize } from "@/lib/speech/speakable";
import { cn } from "@/lib/cn";

/**
 * Lesson text that lights up as it's read: the sentence being said stays bright while the rest steps
 * back, and the current word gets a highlighter stroke. With no `range` it looks like plain <Rich> text.
 */
export function SpokenText({ text, range, token }: { text: string; range: { from: number; to: number } | null; token: number | null }) {
  const tokens = useMemo(() => tokenize(text), [text]);
  return (
    <>
      {tokens.map((t, i) => {
        const away = !!range && (i < range.from || i >= range.to);
        const on = token === i;
        const dim = cn("transition-opacity duration-200", away && "opacity-55");
        if (t.kind === "code") {
          return (
            <code key={i} className={cn("inline-code", dim, on && "spoken-code")}>
              {t.text}
            </code>
          );
        }
        // The stroke covers the word only, not the spaces or punctuation around it.
        const [, lead, word, trail] = /^([\s("“]*)(.*?)([\s.,:;!?)"”]*)$/s.exec(t.text)!;
        return (
          <span key={i} className={cn(dim, t.kind === "bold" && "font-semibold text-ink")}>
            {lead}
            <span className={on ? "spoken-word" : undefined}>{word}</span>
            {trail}
          </span>
        );
      })}
    </>
  );
}
