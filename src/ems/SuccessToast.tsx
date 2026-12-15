import type { ReactNode } from "react";
import { cn } from "../utils/cn";

export interface SuccessToastProps {
  message: ReactNode;
  visible?: boolean;
  onDismiss?: () => void;
  className?: string;
}

/** Inline presentational success toast (non-popover). */
export function SuccessToast({
  message,
  visible = true,
  onDismiss,
  className,
}: SuccessToastProps) {
  if (!visible) return null;

  return (
    <div
      role="status"
      className={cn(
        "flex items-start gap-3 rounded-kx-lg border border-kx-success/30 bg-kx-success/10 px-4 py-3 text-sm text-kx-text shadow-kx-md",
        className,
      )}
    >
      <span
        className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-kx-success text-xs font-bold text-white"
        aria-hidden
      >
        ✓
      </span>
      <div className="min-w-0 flex-1">{message}</div>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          className="shrink-0 text-xs font-medium text-kx-text-muted hover:text-kx-text"
          aria-label="Dismiss"
        >
          Dismiss
        </button>
      ) : null}
    </div>
  );
}