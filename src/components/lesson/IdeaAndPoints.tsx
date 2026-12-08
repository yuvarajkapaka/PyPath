import { SceneVisual } from "@/components/visual/SceneVisual";
import { motion } from "motion/react";
import type { Lesson } from "@/content/types";
import { Paragraphs, Rich } from "./RichText";
import { CodeBlock } from "./CodeBlock";
import { Icon } from "@/components/ui/Icon";
import { fadeUp, staggerContainer } from "@/lib/motion";

/** Part 1: the idea, then a real-world example. */
export function IdeaBlock({ lesson }: { lesson: Lesson }) {
  return (
    <div className="space-y-5">
      <Paragraphs items={lesson.idea.text} className="space-y-3 text-[17px] leading-relaxed text-ink-2" />
      <div className="relative overflow-hidden rounded-2xl border border-accent/25 bg-accent/[0.06] p-5">
        <div className="pointer-events-none absolute -top-10 -right-10 size-32 rounded-full bg-accent/10 blur-2xl" />
        <p className="mb-1 flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-accent-ink uppercase">
          <Icon name="bulb" size={14} /> In real life
        </p>
        <h3 className="mb-2 text-lg font-semibold">{lesson.idea.example.title}</h3>
        <Paragraphs items={lesson.idea.example.text} className="space-y-2 leading-relaxed text-ink-2" />
      </div>
      {lesson.visual && (
        <div>
          <p className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-primary-2 uppercase">
            <Icon name="eye" size={14} /> Picture it
          </p>
          <SceneVisual visual={lesson.visual} />
        </div>
      )}
    </div>
  );
}

/** Part 3: key points and one common mistake. */
export function KeyPointsBlock({ lesson }: { lesson: Lesson }) {
  const { mistake } = lesson;
  return (
    <div className="space-y-6">
      <motion.ul
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer(0.06)}
        className="space-y-2.5"
      >
        {lesson.keyPoints.map((p, i) => (
          <motion.li key={i} variants={fadeUp} className="flex gap-3 leading-relaxed text-ink-2">
            <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-success/15 text-success">
              <Icon name="check" size={12} strokeWidth={3} />
            </span>
            <span>
              <Rich text={p} />
            </span>
          </motion.li>
        ))}
      </motion.ul>

      <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
        <p className="mb-1 flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-danger uppercase">
          <Icon name="bug" size={14} /> Common mistake
        </p>
        <h3 className="mb-3 text-base font-semibold">{mistake.title}</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <CodeBlock code={mistake.wrong} tone="bad" label="✗ Not like this" />
          <CodeBlock code={mistake.right} tone="good" label="✓ Like this" />
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink-2">
          <Rich text={mistake.why} />
        </p>
      </div>
    </div>
  );
}
