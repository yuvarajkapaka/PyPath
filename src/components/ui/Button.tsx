import { forwardRef, type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { Link } from "react-router";
import { press, spring } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Variant = "primary" | "accent" | "secondary" | "ghost" | "success" | "danger" | "dsa";
type Size = "sm" | "md" | "lg";

const base =
  "relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-xl font-medium " +
  "transition-[background-color,border-color,box-shadow,color] duration-200 disabled:opacity-50 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

// Bottom edge that flattens while pressed, so the button reads as a physical key.
const edge =
  "shadow-[inset_0_-2px_0_rgb(0_0_0/0.22),inset_0_1px_0_rgb(255_255_255/0.12)] " +
  "active:shadow-[inset_0_-1px_0_rgb(0_0_0/0.22),inset_0_1px_0_rgb(255_255_255/0.08)]";
const variants: Record<Variant, string> = {
  primary: `text-white bg-primary hover:bg-[color-mix(in_oklab,var(--primary)_88%,white)] ${edge}`,
  accent: `text-[#241a00] bg-accent hover:bg-[color-mix(in_oklab,var(--accent)_88%,white)] ${edge}`,
  secondary: "glass text-ink hover:border-line-2 hover:bg-surface-2",
  ghost: "text-ink-2 hover:text-ink hover:bg-surface-2",
  success: `text-[#10240a] bg-success hover:brightness-110 ${edge}`,
  danger: `text-white bg-danger hover:brightness-110 ${edge}`,
  dsa: `text-[#17112e] bg-dsa hover:bg-[color-mix(in_oklab,var(--dsa)_88%,white)] ${edge}`,
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  children?: ReactNode;
  className?: string;
}

export type ButtonProps = CommonProps & Omit<HTMLMotionProps<"button">, "children">;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", className, children, disabled, ...rest },
  ref,
) {
  return (
    <motion.button
      ref={ref}
      type="button"
      disabled={disabled}
      whileTap={disabled ? undefined : press}
      transition={spring}
      className={cn(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      {children}
    </motion.button>
  );
});

const MotionLink = motion.create(Link);

export function ButtonLink({
  to,
  state,
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: CommonProps & { to: string; state?: unknown } & Omit<HTMLMotionProps<"a">, "children" | "href">) {
  return (
    <MotionLink
      to={to}
      state={state}
      whileTap={press}
      transition={spring}
      className={cn(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      {children}
    </MotionLink>
  );
}
