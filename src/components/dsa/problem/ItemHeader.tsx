import type { ReactNode } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { Icon } from "@/components/ui/Icon";
import { DifficultyPill, StarButton, StatusIcon, STATUS_LABEL, TierTag } from "@/components/dsa/bits";
import { DSA_ITEMS, DSA_STEPS } from "@/data/dsa";
import type { DsaItem } from "@/data/dsa/types";
import { isReviewDue, statusOf, useDsa } from "@/store/dsaStore";

const LINK_LABEL = { leetcode: "LeetCode", gfg: "GeeksforGeeks", tuf: "takeuforward" } as const;

/** Breadcrumb, title, star, status and pills for a DSA item. `actions` sits on the right (e.g. Interview mode). */
export function ItemHeader({ item, actions, compact }: { item: DsaItem; actions?: ReactNode; compact?: boolean }) {
  const p = useDsa((s) => s.items[item.id]);
  const toggleStar = useDsa((s) => s.toggleStar);
  const step = DSA_STEPS[item.step - 1];
  const real = !item.optional && !item.redirect;
  const status = statusOf(p);
  return (
    <motion.header initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28 }}>
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
        <Link to="/dsa" className="hover:text-ink">
          DSA metro
        </Link>
        <Icon name="chevronRight" size={13} />
        <Link to={`/dsa/step/${step.slug}`} className="hover:text-ink">
          Step {step.n}: {step.title}
        </Link>
        <Icon name="chevronRight" size={13} className="hidden sm:block" />
        <span className="hidden truncate sm:inline">{item.topic}</span>
      </nav>
      <div className={compact ? "mt-3 flex flex-wrap items-start gap-x-4 gap-y-3" : "mt-5 flex flex-wrap items-start gap-x-4 gap-y-3"}>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-xs font-semibold tracking-wider text-dsa-2 uppercase">
            {item.kind === "concept" ? "Concept" : "Problem"}
          </p>
          <div className="mt-1 flex items-start gap-3">
            <h1 className={compact ? "min-w-0 font-display text-2xl font-semibold tracking-tight sm:text-3xl" : "min-w-0 font-display text-3xl font-semibold tracking-tight sm:text-4xl"}>
              {item.title}
            </h1>
            {real && <StarButton on={!!p?.starred} onToggle={() => toggleStar(item.id)} title={item.title} className="mt-0.5" />}
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
            {real && (
              <span className="inline-flex items-center gap-1.5 text-sm text-ink-2">
                <StatusIcon status={status} size={17} />
                {STATUS_LABEL[status]}
              </span>
            )}
            <DifficultyPill difficulty={item.difficulty} />
            <TierTag tier={item.tier} />
            {real && isReviewDue(p) && (
              <span className="inline-flex h-6 items-center gap-1 rounded-full border border-dsa/40 bg-dsa/10 px-2.5 text-[11.5px] font-semibold text-dsa-2">
                <Icon name="clock" size={12} /> Review due: solve it again from memory
              </span>
            )}
          </div>
        </div>
        {actions && <div className="flex basis-full flex-wrap items-center gap-2 sm:basis-auto">{actions}</div>}
      </div>
    </motion.header>
  );
}

export function ExternalLinks({ item, className, intro = true }: { item: DsaItem; className?: string; intro?: boolean }) {
  const entries = (Object.keys(LINK_LABEL) as (keyof typeof LINK_LABEL)[]).filter((k) => item.links[k]);
  if (!entries.length) return null;
  return (
    <div className={className}>
      {intro && <p className="text-sm text-muted">Practise the same problem elsewhere (opens in a new tab):</p>}
      <div className="mt-3 flex flex-wrap gap-2">
        {entries.map((k) => (
          <a
            key={k}
            href={item.links[k]}
            target="_blank"
            rel="noopener noreferrer"
            className="glass inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-sm font-medium text-ink hover:border-line-2"
          >
            {LINK_LABEL[k]} <Icon name="external" size={14} className="text-muted" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ))}
      </div>
    </div>
  );
}

/** The next or previous item, skipping optional C++/Java items. */
export function neighbour(item: DsaItem, dir: 1 | -1): DsaItem | undefined {
  for (let i = item.index + dir; i >= 0 && i < DSA_ITEMS.length; i += dir) {
    if (!DSA_ITEMS[i].optional) return DSA_ITEMS[i];
  }
  return undefined;
}

export function PrevNext({ item }: { item: DsaItem }) {
  const prev = neighbour(item, -1);
  const next = neighbour(item, 1);
  return (
    <nav aria-label="Next and previous" className="mt-10 flex flex-wrap justify-between gap-3 text-sm">
      {prev ? (
        <Link to={`/dsa/p/${prev.id}`} className="inline-flex max-w-[48%] items-center gap-1.5 text-muted hover:text-ink">
          <Icon name="arrowLeft" size={14} className="shrink-0" /> <span className="truncate">{prev.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link to={`/dsa/p/${next.id}`} className="inline-flex max-w-[48%] items-center gap-1.5 text-muted hover:text-ink">
          <span className="truncate">{next.title}</span> <Icon name="arrowRight" size={14} className="shrink-0" />
        </Link>
      )}
    </nav>
  );
}
