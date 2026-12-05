import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { Button, ButtonLink } from "@/components/ui/Button";
import { isChunkError } from "@/components/ui/ErrorBoundary";

/** Shown in place of a page that crashed while rendering, so the nav and the rest of the app keep working. */
export function PageError({ error, onRetry }: { error: Error; onRetry: () => void }) {
  const offline = isChunkError(error);
  return (
    <Container className="grid min-h-[60vh] place-items-center text-center">
      <div role="alert">
        <motion.pre
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass mx-auto mb-6 inline-block rounded-2xl px-6 py-4 text-left text-sm"
        >
          <code>
            <span className="text-danger">{offline ? "ConnectionError" : "RuntimeError"}</span>:{" "}
            <span className="text-accent-ink">'this page'</span>
          </code>
        </motion.pre>
        <h1 className="text-3xl font-semibold">{offline ? "This page didn't load." : "Something went wrong on this page."}</h1>
        <p className="mx-auto mt-2 max-w-md text-muted">
          {offline
            ? "Part of PyPath couldn't download. Check your internet connection and try again."
            : "It's our bug, not yours. Your progress is saved. Try again, or reload the page."}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button onClick={() => (offline ? window.location.reload() : onRetry())}>Try again</Button>
          <ButtonLink to="/learn" variant="secondary">
            Back to the path
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}
