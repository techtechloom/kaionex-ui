import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  size?: "sm" | "md" | "lg";
  label?: string;
}

const sizeClass = {
  sm: "size-3.5 border-2",
  md: "size-5 border-2",
  lg: "size-8 border-[3px]",
};

/** Compact spinner for buttons and inline busy states (from EMS ButtonSpinner). */
export function Spinner({
  size = "md",
  label = "Loading",
  className,
  ...rest
}: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cn(
        "inline-block shrink-0 animate-spin rounded-full border-current border-r-transparent opacity-90",
        sizeClass[size],
        className,
      )}
      {...rest}
    />
  );
}

export interface PageLoaderProps extends HTMLAttributes<HTMLDivElement> {
  label?: string;
}

/** Full-width page loading placeholder (EMS PageLoading pattern, visible). */
export function PageLoader({
  label = "Loading…",
  className,
  ...rest
}: PageLoaderProps) {
  return (
    <div
      className={cn(
        "flex min-h-[12rem] flex-col items-center justify-center gap-3 text-kx-text-muted",
        className,
      )}
      role="status"
      aria-live="polite"
      {...rest}
    >
      <Spinner size="lg" className="text-[var(--color-brand-primary)]" />
      <p className="text-sm">{label}</p>
    </div>
  );
}
