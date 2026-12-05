import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

const CREDITS = [
  {
    name: "Striver's A2Z DSA Sheet",
    by: "Raj Vikramaditya (Striver) and takeuforward.org",
    href: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/",
    what: "The DSA track follows the sheet's steps, topics and problem order. Problem statements, hints and solutions in PyPath are written from scratch in our own words.",
  },
  {
    name: "geckguy/striver-a2z-sheet",
    by: "MIT License",
    href: "https://github.com/geckguy/striver-a2z-sheet",
    what: "An open tracker built from takeuforward's sheet data. PyPath uses its LeetCode, GeeksforGeeks and takeuforward links, difficulty and Basic/Core/Pro tier for each problem.",
  },
  {
    name: "Pyodide",
    by: "Mozilla Public License 2.0",
    href: "https://pyodide.org",
    what: "Real CPython compiled to WebAssembly: it runs your code right in the browser.",
  },
  {
    name: "Monaco Editor",
    by: "MIT License",
    href: "https://microsoft.github.io/monaco-editor/",
    what: "The code editor behind VS Code, used for every editor in PyPath.",
  },
  {
    name: "Motion, React, Zustand, Tailwind CSS, Vite",
    by: "MIT License",
    href: "https://motion.dev",
    what: "Animation, interface, saved progress, styling and build tools.",
  },
];

export default function About() {
  return (
    <Container className="max-w-3xl pt-10">
      <PageHeader
        eyebrow="About PyPath"
        title="Learn Python, then DSA, in your browser"
        subtitle="PyPath is a free, friendly path from your first print() to solving data-structure and algorithm problems. Your progress stays in your own browser."
      />
      <section aria-labelledby="credits" className="space-y-3">
        <h2 id="credits" className="font-display text-xl font-semibold">
          Credits
        </h2>
        {CREDITS.map((c) => (
          <article key={c.name} className="glass rounded-[var(--radius-card)] p-5">
            <h3 className="font-display text-base font-semibold">
              <a href={c.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary-2">
                {c.name} <Icon name="external" size={14} className="text-muted" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </h3>
            <p className="mt-0.5 text-xs text-muted">{c.by}</p>
            <p className="mt-2 text-sm text-ink-2">{c.what}</p>
          </article>
        ))}
        <p className="pt-2 text-sm text-muted">
          PyPath is an independent project. It is not affiliated with or endorsed by takeuforward, LeetCode or GeeksforGeeks.
        </p>
      </section>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink to="/learn">Python track</ButtonLink>
        <ButtonLink to="/dsa" variant="dsa">
          DSA track
        </ButtonLink>
      </div>
    </Container>
  );
}
