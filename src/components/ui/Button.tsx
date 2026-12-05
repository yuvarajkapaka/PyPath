import { forwardRef, type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { Link } from "react-router";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Variant = "primary" | "accent" | "secondary" | "ghost" | "success" | "danger" | "dsa";
type Size = "sm" | "md" | "lg";

const base =
  "relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-xl font-medium " +
  "transition-[background-color,border-color,box-shadow,color] duration-200 disabled:opacity-50 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const variants: Record<Variant, string> = {
  primary:
    "text-white bg-gradient-to-b from-primary-2 to-primary shadow-[0_8px_24px_-8px_color-mix(in_oklab,var(--primary)_80%,transparent),inset_0_1px_0_rgb(255_255_255/0.18)] hover:shadow-[0_10px_32px_-8px_color-mix(in_oklab,var(--primary-2)_90%,transparent),inset_0_1px_0_rgb(255_255_255/0.22)]",
  accent:
    "text-[#1a1400] bg-gradient-to-b from-[#ffe16b] to-accent shadow-[0_8px_24px_-10px_rgb(255_212_59/0.7),inset_0_1px_0_rgb(255_255_255/0.5)] hover:shadow-[0_10px_32px_-8px_rgb(255_212_59/0.75),inset_0_1px_0_rgb(255_255_255/0.5)]",
  secondary: "glass text-ink hover:border-line-2 hover:bg-surface-2",
  ghost: "text-ink-2 hover:text-ink hover:bg-surface-2",
  success: "text-[#06281a] bg-success hover:brightness-110",
  danger: "text-white bg-danger hover:brightness-110",
  dsa: "text-white bg-gradient-to-b from-[color-mix(in_oklab,var(--dsa)_80%,white)] to-dsa shadow-[0_8px_24px_-8px_color-mix(in_oklab,var(--dsa)_75%,transparent),inset_0_1px_0_rgb(255_255_255/0.2)] hover:shadow-[0_10px_32px_-8px_color-mix(in_oklab,var(--dsa)_90%,transparent),inset_0_1px_0_rgb(255_255_255/0.24)]",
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
      whileHover={disabled ? undefined : { y: -1, scale: 1.015 }}
      whileTap={disabled ? undefined : { scale: 0.96 }}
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
      whileHover={{ y: -1, scale: 1.015 }}
      whileTap={{ scale: 0.96 }}
      transition={spring}
      className={cn(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      {children}
    </MotionLink>
  );
}
