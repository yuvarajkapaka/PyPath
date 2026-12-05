import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="grid min-h-[60vh] place-items-center text-center">
      <div>
        <motion.pre
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass mx-auto mb-6 inline-block rounded-2xl px-6 py-4 text-left text-sm"
        >
          <code>
            <span className="text-danger">KeyError</span>: <span className="text-accent-ink">'this page'</span>
          </code>
        </motion.pre>
        <h1 className="text-3xl font-semibold">We couldn't find that page.</h1>
        <p className="mt-2 text-muted">Like asking a dictionary for a key it doesn't have.</p>
        <ButtonLink to="/learn" className="mt-6">
          Back to the path
        </ButtonLink>
      </div>
    </Container>
  );
}
