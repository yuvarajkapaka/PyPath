import type { ReactNode } from "react";

/** Page title block. Static: the route transition already brings the page in. */
export function PageHeader({
  eyebrow,
  tone,
  title,
  subtitle,
  children,
}: {
  eyebrow?: string;
  /** Colour of the eyebrow: the Python track's yellow (default) or the DSA track's violet. */
  tone?: "python" | "dsa";
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="mb-8 sm:mb-10">
      {eyebrow && (
        <p className={`mb-3 text-xs font-semibold tracking-[0.18em] uppercase ${tone === "dsa" ? "text-dsa-2" : "text-accent-ink"}`}>
          {eyebrow}
        </p>
      )}
      <h1 className="text-3xl font-semibold text-balance sm:text-4xl lg:text-5xl">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base text-pretty text-muted sm:text-lg">
          {subtitle}
        </p>
      )}
      {children && <div>{children}</div>}
    </header>
  );
}
