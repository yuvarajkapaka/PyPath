import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { Container } from "@/components/layout/Container";
import { Spinner } from "@/components/ui/Spinner";
import { ConceptView } from "@/components/dsa/concept/ConceptView";
import { getDsaStep } from "@/data/dsa";
import { loadPrimer } from "@/data/dsa/primers";
import type { ConceptContent } from "@/data/dsa/content-types";
import type { DsaItem } from "@/data/dsa/types";
import NotFound from "@/pages/NotFound";

/** /dsa/step/:slug/primer: the lesson that opens a step, with a guide to all of its problems. Always readable. */
export default function DsaPrimerPage() {
  const { slug } = useParams();
  const step = getDsaStep(slug);
  const [content, setContent] = useState<ConceptContent | null | "missing">(null);
  useEffect(() => {
    if (!step) return;
    let live = true;
    loadPrimer(step.n).then(
      (c) => live && setContent(c ?? "missing"),
      () => live && setContent("missing"),
    );
    return () => {
      live = false;
    };
  }, [step]);

  if (!step || content === "missing") return <NotFound />;
  if (content === null) {
    return (
      <Container className="grid min-h-[50vh] place-items-center">
        <Spinner size={24} className="text-dsa-2" />
      </Container>
    );
  }
  const item: DsaItem = {
    id: content.id,
    title: primerTitle(step.title),
    kind: "concept",
    difficulty: null,
    tier: null,
    links: {},
    status: "ready",
    step: step.n,
    stepSlug: step.slug,
    topic: "Primer",
    index: -1,
  };
  return <ConceptView key={content.id} item={item} content={content} primer />;
}

const primerTitle = (stepTitle: string) => `${stepTitle}: the ideas`;
