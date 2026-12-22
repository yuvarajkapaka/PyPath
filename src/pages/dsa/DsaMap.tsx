import { Link } from "react-router";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { TrackSwitch } from "@/components/dsa/TrackSwitch";
import { MetroMap } from "@/components/dsa/MetroMap";
import { DsaSearch } from "@/components/dsa/DsaSearch";
import { DsaDashboard } from "@/components/dsa/DsaDashboard";
import { DSA_STEPS } from "@/data/dsa";
import { currentStep, dsaGate, nextItem, stepProgress, totals, type DsaGate } from "@/lib/dsa";
import { useDsa } from "@/store/dsaStore";
import { useProgress } from "@/store/progressStore";

export default function DsaMap() {
  const items = useDsa((s) => s.items);
  const quickTest = useDsa((s) => s.quickTest?.passed ?? false);
  const completed = useProgress((s) => s.completed);
  const gate = dsaGate(completed, quickTest);
  const progress = Object.fromEntries(DSA_STEPS.map((s) => [s.n, stepProgress(s, items)]));
  const cur = currentStep(items);
  const next = nextItem(items);
  const t = totals(items);

  return (
    <Container className="pt-10">
      <div className="mb-6">
        <TrackSwitch value="dsa" dsaLocked={!gate.unlocked} />
      </div>
      <PageHeader
        eyebrow="DSA track · Striver's A2Z sheet"
        tone="dsa"
        title="The DSA metro"
        subtitle="20 stations, from star patterns to dynamic programming. Every idea in Python, one stop at a time."
      >
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {gate.unlocked && next && (
            <ButtonLink to={`/dsa/p/${next.id}`} size="lg" variant="dsa">
              {t.solved === 0 ? "Start" : "Continue"}: {next.title} <Icon name="arrowRight" />
            </ButtonLink>
          )}
          {gate.unlocked && (
            <ButtonLink to="/dsa/drill" size="lg" variant="secondary">
              <Icon name="bulb" /> Which technique?
            </ButtonLink>
          )}
          <span className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-sm text-ink-2">
            <Icon name="check" size={15} className="text-success" strokeWidth={3} />
            {t.solved} of {t.total} done
          </span>
          <Link to="/about" className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
            About the sheet and credits
          </Link>
        </div>
      </PageHeader>

      {!gate.unlocked && <LockedCard gate={gate} />}

      {gate.unlocked && Object.keys(items).length > 0 && <DsaDashboard items={items} />}

      <DsaSearch className="mb-10 max-w-xl" />

      <MetroMap steps={DSA_STEPS} progress={progress} currentN={cur.n} />
    </Container>
  );
}

function LockedCard({ gate }: { gate: DsaGate }) {
  const bars = [
    { label: "Python Level 1: Basics", ...gate.level1 },
    ...(gate.bridge.total ? [{ label: "Python for DSA", ...gate.bridge }] : []),
  ];
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      aria-labelledby="dsa-lock-title"
      className="glass mb-10 rounded-[var(--radius-card)] border-dsa/30 p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start gap-4">
        <span className="hidden size-11 shrink-0 place-items-center rounded-xl bg-dsa/15 text-dsa-2 sm:grid">
          <Icon name="lock" size={20} />
        </span>
        <div className="min-w-[min(100%,16rem)] flex-1">
          <h2 id="dsa-lock-title" className="font-display text-lg font-semibold">
            DSA opens after the Python basics
          </h2>
          <p className="mt-1 text-sm text-ink-2">
            Finish Python Level 1{gate.bridge.total ? " and the Python for DSA level" : ""} to unlock the problems. You can explore the whole map
            now. Already know Python? Pass a 10-question quick test to skip ahead.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {bars.map((b) => (
              <div key={b.label}>
                <div className="flex justify-between text-xs text-muted">
                  <span>{b.label}</span>
                  <span className="tabular-nums">
                    {b.done}/{b.total}
                  </span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-surface-2">
                  <motion.div
                    className="h-full origin-left rounded-full bg-dsa"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: b.total ? b.done / b.total : 0 }}
                    transition={{ type: "spring", stiffness: 120, damping: 22 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-2 sm:flex-col">
          <ButtonLink to="/learn" variant="secondary">
            Continue Python <Icon name="arrowRight" />
          </ButtonLink>
          <ButtonLink to="/dsa/unlock" variant="dsa">
            Take the quick test
          </ButtonLink>
        </div>
      </div>
    </motion.section>
  );
}
