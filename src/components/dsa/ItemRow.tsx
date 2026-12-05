import { Link } from "react-router";
import { motion } from "motion/react";
import type { DsaItem } from "@/data/dsa/types";
import { statusOf, useDsa } from "@/store/dsaStore";
import { Icon } from "@/components/ui/Icon";
import { DifficultyPill, StarButton, StatusIcon, TierTag } from "./bits";
import { cn } from "@/lib/cn";

function Meta({ item, className }: { item: DsaItem; className?: string }) {
  return (
    <span className={cn("flex flex-wrap items-center gap-2", className)}>
      {item.kind === "concept" && (
        <span className="inline-flex h-6 items-center rounded-full border border-dsa/40 px-2.5 text-[11.5px] font-semibold text-dsa-2">Concept</span>
      )}
      {item.status === "coming-soon" && !item.optional && !item.redirect && (
        <span className="inline-flex h-6 items-center rounded-full border border-line px-2 text-[11px] text-muted">Soon</span>
      )}
      <TierTag tier={item.tier} />
      <DifficultyPill difficulty={item.difficulty} />
    </span>
  );
}

/** One row on a step page: status, title, tags, revision star. */
export function ItemRow({ item }: { item: DsaItem }) {
  const p = useDsa((s) => s.items[item.id]);
  const toggleStar = useDsa((s) => s.toggleStar);
  const status = statusOf(p);

  // C++/Java-only items: kept in place for the sheet's order, but greyed out with a pointer to the Python equivalent.
  if (item.optional) {
    return (
      <motion.li layout="position" className="flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-xl px-3 py-2.5">
        <span className="size-[22px] shrink-0 rounded-full border-2 border-dashed border-line-2" aria-hidden="true" />
        <span className="min-w-0 flex-1 text-[15px] text-muted line-through decoration-line-2">{item.title}</span>
        <span className="inline-flex h-6 items-center rounded-full border border-line px-2.5 text-[11.5px] text-muted">{item.optional.note}</span>
        <Link
          to={item.optional.seeAlso.to}
          className="inline-flex items-center gap-1 text-sm font-medium text-dsa-2 underline-offset-4 hover:underline"
        >
          {item.optional.seeAlso.label} <Icon name="arrowRight" size={14} />
        </Link>
      </motion.li>
    );
  }

  if (item.redirect) {
    return (
      <motion.li layout="position" className="flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-xl px-3 py-2.5 hover:bg-surface-2">
        <span className="grid size-[22px] shrink-0 place-items-center rounded-full bg-primary/20 text-primary-2" aria-hidden="true">
          <Icon name="code" size={12} strokeWidth={2.6} />
        </span>
        <Link to={item.redirect.to} className="min-w-0 flex-1 text-[15px] font-medium text-ink hover:text-dsa-2">
          {item.title}
        </Link>
        <span className="inline-flex h-6 items-center rounded-full border border-primary-2/40 px-2.5 text-[11.5px] font-semibold text-primary-2">
          PyPath's Python track
        </span>
        <Link to={item.redirect.to} className="inline-flex items-center gap-1 text-sm font-medium text-dsa-2 underline-offset-4 hover:underline">
          {item.redirect.label} <Icon name="arrowRight" size={14} />
        </Link>
      </motion.li>
    );
  }

  return (
    <motion.li layout="position" className="group flex items-center gap-3 rounded-xl px-3 py-2 transition-colors hover:bg-surface-2">
      <StatusIcon status={status} />
      <Link to={`/dsa/p/${item.id}`} className="min-w-0 flex-1 py-1">
        <span className="block text-[15px] font-medium text-ink group-hover:text-dsa-2">{item.title}</span>
        <Meta item={item} className="mt-1.5 sm:hidden" />
      </Link>
      <Meta item={item} className="hidden shrink-0 justify-end sm:flex" />
      <StarButton on={!!p?.starred} onToggle={() => toggleStar(item.id)} title={item.title} />
    </motion.li>
  );
}
