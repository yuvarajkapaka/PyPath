import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Rich } from "@/components/lesson/RichText";
import { CodeBlock } from "@/components/lesson/CodeBlock";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { useDsa } from "@/store/dsaStore";

const KINDS = ["A nudge", "The approach", "Pseudocode"] as const;

/** Three hints that unlock one at a time: nudge → approach → pseudocode. */
export function HintsTab({ id, hints }: { id: string; hints: [string, string, string] }) {
  const shown = useDsa((s) => s.items[id]?.hintsShown ?? 0);
  const showHint = useDsa((s) => s.showHint);
  const reduce = useReducedMotion();
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted">Stuck? Open one hint at a time. Each one gives away a little more.</p>
      <ol className="space-y-3">
        <AnimatePresence initial={false}>
          {hints.slice(0, shown).map((h, i) => (
            <motion.li
              key={i}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              className="rounded-xl border border-line bg-surface p-4"
            >
              <p className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-dsa-2 uppercase">
                <span className="grid size-5 place-items-center rounded-full bg-dsa/15 font-mono text-[11px]">{i + 1}</span>
                {KINDS[i]}
              </p>
              {i === 2 ? <CodeBlock code={h} /> : <p className="text-[15px] text-ink-2"><Rich text={h} /></p>}
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>
      {shown < 3 ? (
        <Button variant="secondary" size="sm" onClick={() => showHint(id)}>
          <Icon name="bulb" size={15} /> Show hint {shown + 1}: {KINDS[shown].toLowerCase()}
        </Button>
      ) : (
        <p className="text-sm text-muted">That's every hint. The Approaches tab opens once you solve it or after 3 tries.</p>
      )}
    </div>
  );
}
