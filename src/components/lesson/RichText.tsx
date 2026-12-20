import { Fragment, type ReactNode } from "react";

/** Renders `code` and **bold** inside lesson text. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("`") && p.endsWith("`") && p.length > 1) {
          return (
            <code key={i} className="inline-code">
              {p.slice(1, -1)}
            </code>
          );
        }
        if (p.startsWith("**") && p.endsWith("**")) {
          return (
            <strong key={i} className="font-semibold text-ink">
              {/* Bold text can hold code of its own: "**at most `k`**". */}
              {p.includes("`") ? <Rich text={p.slice(2, -2)} /> : p.slice(2, -2)}
            </strong>
          );
        }
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}

export function Paragraphs({ items, className }: { items: string[]; className?: string }): ReactNode {
  return (
    <div className={className ?? "space-y-3"}>
      {items.map((t, i) => (
        <p key={i}>
          <Rich text={t} />
        </p>
      ))}
    </div>
  );
}
