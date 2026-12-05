import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Spinner } from "@/components/ui/Spinner";
import { ExternalLinks, ItemHeader, PrevNext } from "@/components/dsa/problem/ItemHeader";
import { ProblemView } from "@/components/dsa/problem/ProblemView";
import { ConceptView } from "@/components/dsa/concept/ConceptView";
import { getDsaItem } from "@/data/dsa";
import { loadContent } from "@/data/dsa/content";
import { isConcept, type DsaContent } from "@/data/dsa/content-types";
import type { DsaItem } from "@/data/dsa/types";
import { dsaGate } from "@/lib/dsaGate";
import { useDsa } from "@/store/dsaStore";
import { useProgress } from "@/store/progressStore";
import NotFound from "@/pages/NotFound";

export default function DsaItemPage() {
  const { id } = useParams();
  const item = getDsaItem(id);
  const visit = useDsa((s) => s.visit);
  const quickTest = useDsa((s) => s.quickTest?.passed ?? false);
  const completed = useProgress((s) => s.completed);
  const gate = dsaGate(completed, quickTest);
  useEffect(() => {
    if (item && !item.optional && !item.redirect) visit(item.id);
  }, [item, visit]);
  if (!item) return <NotFound />;

  if (item.status === "ready" && !item.optional && !item.redirect) {
    if (!gate.unlocked) return <Placeholder item={item} locked />;
    return <ReadyItem key={item.id} item={item} />;
  }
  return <Placeholder item={item} />;
}

/** Loads the item's content file (a separate chunk), then shows the problem or concept page. */
function ReadyItem({ item }: { item: DsaItem }) {
  const [content, setContent] = useState<DsaContent | null | "error">(null);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let live = true;
    loadContent(item.id).then(
      (c) => live && setContent(c ?? "error"),
      () => live && setContent("error"),
    );
    return () => {
      live = false;
    };
  }, [item.id, attempt]);

  if (content === null) {
    return (
      <Container className="grid min-h-[50vh] place-items-center">
        <Spinner size={24} className="text-dsa-2" />
      </Container>
    );
  }
  if (content === "error") {
    return (
      <Container className="grid min-h-[50vh] place-items-center text-center">
        <div>
          <p className="font-display text-lg font-semibold">This page couldn't load</p>
          <p className="mt-1 text-sm text-muted">Check your connection, then try again.</p>
          <button
            type="button"
            onClick={() => (setContent(null), setAttempt((a) => a + 1))}
            className="mt-4 rounded-xl border border-line-2 px-4 py-2 text-sm font-semibold hover:bg-surface-2"
          >
            Try again
          </button>
        </div>
      </Container>
    );
  }
  return isConcept(content) ? <ConceptView item={item} content={content} /> : <ProblemView item={item} content={content} />;
}

function Placeholder({ item, locked }: { item: DsaItem; locked?: boolean }) {
  return (
    <Container className="max-w-3xl pt-8">
      <ItemHeader item={item} />
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.06 }}
        className="glass mt-8 rounded-[var(--radius-card)] p-6 sm:p-8"
      >
        {locked ? (
          <>
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-surface-2 text-muted">
                <Icon name="lock" size={19} />
              </span>
              <p className="font-display text-lg font-semibold">The DSA track is locked</p>
            </div>
            <p className="mt-3 text-ink-2">
              Finish Python Level 1 and the Python for DSA level to open every problem, or skip ahead with a 10-question quick test if you already
              know Python.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <ButtonLink to="/dsa/unlock" variant="dsa">
                Take the quick test <Icon name="arrowRight" />
              </ButtonLink>
              <ButtonLink to="/learn" variant="secondary">
                Go to the Python track
              </ButtonLink>
            </div>
          </>
        ) : item.optional ? (
          <>
            <p className="font-display text-lg font-semibold">{item.optional.note}</p>
            <p className="mt-2 text-ink-2">
              This item is for C++ or Java learners. It stays on the map so the order matches the A2Z sheet, but it doesn't count towards your
              progress. The Python version is here:
            </p>
            <ButtonLink to={item.optional.seeAlso.to} variant="dsa" className="mt-5">
              {item.optional.seeAlso.label} <Icon name="arrowRight" />
            </ButtonLink>
          </>
        ) : item.redirect ? (
          <>
            <p className="font-display text-lg font-semibold">You learn this in PyPath's Python track</p>
            <p className="mt-2 text-ink-2">Every DSA problem here is solved in Python. If you are new to Python, the Python track takes you from zero.</p>
            <ButtonLink to={item.redirect.to} variant="dsa" className="mt-5">
              {item.redirect.label} <Icon name="arrowRight" />
            </ButtonLink>
          </>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-dsa/15 text-dsa-2">
                <Icon name="sparkles" size={19} />
              </span>
              <p className="font-display text-lg font-semibold">Coming soon</p>
            </div>
            <p className="mt-3 text-ink-2">
              {item.kind === "concept"
                ? "This lesson's real-world example, animated visual, key points, pattern template and quiz are being written."
                : "This problem's story, starter code, hidden tests, hints and Brute → Better → Optimal approaches are being written."}{" "}
              It already sits in the right place on the roadmap.
            </p>
          </>
        )}
        <ExternalLinks item={item} className="mt-6 border-t border-line pt-5" />
      </motion.section>
      <PrevNext item={item} />
    </Container>
  );
}
