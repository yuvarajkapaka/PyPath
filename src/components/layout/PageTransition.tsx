import type { ReactNode } from "react";
import { motion } from "motion/react";
import { easeIn, easeOut } from "@/lib/motion";

/**
 * Wraps each route. Navigation happens constantly, so this stays quick: the old page
 * just fades (90ms) and the new one settles in 6px. The whole swap is under 300ms.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.2, ease: easeOut } }}
      exit={{ opacity: 0, transition: { duration: 0.09, ease: easeIn } }}
    >
      {children}
    </motion.div>
  );
}
