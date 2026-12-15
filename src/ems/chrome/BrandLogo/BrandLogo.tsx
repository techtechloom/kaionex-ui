import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "../../../utils/cn";

export interface BrandLogoProps {
  title?: string;
  subtitle?: string;
  compact?: boolean;
  href?: string;
  onNavigate?: () => void;
  className?: string;
  dark?: boolean;
  linkProps?: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children">;
}

export function BrandLogo({
  title = "EMS",
  subtitle = "Employee Management System",
  compact = false,
  href,
  onNavigate,
  className = "",
  dark = true,
  linkProps,
}: BrandLogoProps) {
  const titleClass = dark
    ? "text-[var(--color-brand-primary)]"
    : "text-[var(--color-brand-primary)]";

  const inner = (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className={cn(
          "flex shrink-0 items-center justify-center rounded-kx-lg border border-[var(--color-brand-primary)]/40 bg-kx-accent-muted font-bold text-[var(--color-brand-primary)]",
          compact ? "size-9 text-xs" : "size-10 text-sm",
        )}
      >
        E
      </div>
      <div className="min-w-0 text-left">
        <div
          className={cn(
            "font-semibold tracking-tight",
            compact ? "text-sm" : "text-base",
          )}
        >
          <span className={titleClass}>{title}</span>
        </div>
        {subtitle ? (
          <p
            className={cn(
              "truncate font-medium uppercase tracking-widest text-kx-text-subtle",
              compact ? "text-[9px]" : "text-[10px]",
            )}
          >
            {subtitle}
          </p>
        ) : null}
      </div>
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        className="block rounded-kx-lg outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-primary)]"
        onClick={(e) => {
          if (onNavigate) {
            e.preventDefault();
            onNavigate();
          }
        }}
        {...linkProps}
      >
        {inner}
      </a>
    );
  }

  if (onNavigate) {
    return (
      <button
        type="button"
        onClick={onNavigate}
        className="block rounded-kx-lg text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-primary)]"
      >
        {inner}
      </button>
    );
  }

  return inner;
}

export function BrandLogoMark({
  letter = "E",
  compact,
}: {
  letter?: ReactNode;
  compact?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-kx-lg border border-[var(--color-brand-primary)]/40 bg-kx-accent-muted font-bold text-[var(--color-brand-primary)]",
        compact ? "size-9 text-xs" : "size-10 text-sm",
      )}
    >
      {letter}
    </span>
  );
}