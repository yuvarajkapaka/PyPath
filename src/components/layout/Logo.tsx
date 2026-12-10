import { Link } from "react-router";
import { motion } from "motion/react";
import { spring } from "@/lib/motion";

export function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="lg-b" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4cc2b4" />
          <stop offset="1" stopColor="#1a7f75" />
        </linearGradient>
        <linearGradient id="lg-y" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7d47a" />
          <stop offset="1" stopColor="#f2c14e" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#lg-b)" opacity="0.16" />
      <path
        d="M14 40 C14 26, 26 22, 32 32 S 50 38, 50 24"
        fill="none"
        stroke="url(#lg-b)"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle cx="14" cy="40" r="6" fill="url(#lg-y)" />
      <circle cx="50" cy="24" r="6" fill="url(#lg-y)" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-2 rounded-xl" aria-label="PyPath home">
      <motion.span whileHover={{ rotate: -8, scale: 1.06 }} transition={spring} className="inline-flex">
        <LogoMark />
      </motion.span>
      {/* The wordmark steps aside on very narrow phones, so the top bar fits beside the account button. */}
      <span className="font-display text-lg font-semibold tracking-tight max-[400px]:hidden">
        Py<span className="text-accent-ink">Path</span>
      </span>
    </Link>
  );
}
