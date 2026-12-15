import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

export interface TurnstileGuardProps {
  /** When true, render children; otherwise show placeholder slot. */
  ready?: boolean;
  children?: ReactNode;
  className?: string;
  placeholderLabel?: string;
}

/** Presentational Turnstile slot — no Cloudflare dependency. */
export function TurnstileGuard({
  ready = false,
  children,
  className,
  placeholderLabel = "Security check loads here",
}: TurnstileGuardProps) {
  if (ready && children) {
    return <div className={cn("min-h-14", className)}>{children}</div>;
  }

  return (
    <div
      className={cn(
        "flex min-h-14 items-center justify-center rounded-kx-md border border-dashed border-kx-border bg-kx-surface px-4 py-3 text-xs text-kx-text-muted",
        className,
      )}
      role="status"
      aria-label={placeholderLabel}
    >
      {placeholderLabel}
    </div>
  );
}