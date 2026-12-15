import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export type StatusTone =
  | "success"
  | "warning"
  | "error"
  | "info"
  | "progress"
  | "inactive";

export interface StatusChipProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: StatusTone;
  label: string;
  dot?: boolean;
}

const toneClass: Record<StatusTone, string> = {
  success: "bg-kx-success-muted text-kx-success",
  warning: "bg-kx-warning-muted text-kx-warning",
  error: "bg-kx-error-muted text-kx-error",
  info: "bg-kx-info-muted text-kx-info",
  progress: "bg-kx-progress-muted text-kx-progress",
  inactive: "bg-kx-inactive-muted text-kx-inactive",
};

const dotClass: Record<StatusTone, string> = {
  success: "bg-kx-success",
  warning: "bg-kx-warning",
  error: "bg-kx-error",
  info: "bg-kx-info",
  progress: "bg-kx-progress",
  inactive: "bg-kx-inactive",
};

export function StatusChip({
  tone = "info",
  label,
  dot = true,
  className,
  ...rest
}: StatusChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        toneClass[tone],
        className,
      )}
      {...rest}
    >
      {dot ? (
        <span
          className={cn("size-1.5 rounded-full", dotClass[tone])}
          aria-hidden
        />
      ) : null}
      {label}
    </span>
  );
}
