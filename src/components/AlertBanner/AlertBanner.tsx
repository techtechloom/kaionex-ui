import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";

export type AlertTone = "success" | "warning" | "error" | "info";

export interface AlertBannerProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  tone?: AlertTone;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  onDismiss?: () => void;
}

const toneClass: Record<AlertTone, string> = {
  success: "border-kx-success/30 bg-kx-success-muted",
  warning: "border-kx-warning/30 bg-kx-warning-muted",
  error: "border-kx-error/30 bg-kx-error-muted",
  info: "border-kx-info/30 bg-kx-info-muted",
};

export function AlertBanner({
  tone = "info",
  title,
  description,
  action,
  onDismiss,
  className,
  ...rest
}: AlertBannerProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex items-start justify-between gap-4 rounded-kx-lg border px-4 py-3",
        toneClass[tone],
        className,
      )}
      {...rest}
    >
      <div className="min-w-0">
        <p className="text-sm font-semibold text-kx-text">{title}</p>
        {description ? (
          <p className="mt-0.5 text-xs text-kx-text-muted">{description}</p>
        ) : null}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {action}
        {onDismiss ? (
          <button
            type="button"
            onClick={onDismiss}
            className="text-kx-text-muted hover:text-kx-text"
            aria-label="Dismiss alert"
          >
            ×
          </button>
        ) : null}
      </div>
    </div>
  );
}
