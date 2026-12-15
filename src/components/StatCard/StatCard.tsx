import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";

export type StatCardTone =
  | "brand"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "neutral";

export interface StatCardProps extends HTMLAttributes<HTMLDivElement> {
  label: ReactNode;
  value: ReactNode;
  tone?: StatCardTone;
  icon?: ReactNode;
}

const toneClass: Record<StatCardTone, string> = {
  brand: "bg-kx-accent-muted text-[var(--color-brand-primary)]",
  success: "bg-kx-success-muted text-kx-success",
  warning: "bg-kx-warning-muted text-kx-warning",
  error: "bg-kx-error-muted text-kx-error",
  info: "bg-kx-info-muted text-kx-info",
  neutral: "bg-kx-inactive-muted text-kx-inactive",
};

/** Dashboard metric card adapted from EMS `StatCard` in ui.jsx. */
export function StatCard({
  label,
  value,
  tone = "brand",
  icon,
  className,
  ...rest
}: StatCardProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 items-center gap-4 rounded-kx-xl border border-kx-border bg-kx-surface-raised p-5 shadow-kx-sm",
        className,
      )}
      {...rest}
    >
      {icon ? (
        <div
          className={cn(
            "flex size-12 shrink-0 items-center justify-center rounded-kx-lg",
            toneClass[tone],
          )}
        >
          {icon}
        </div>
      ) : null}
      <div className="min-w-0 flex-1">
        <div className="text-sm font-medium text-kx-text-muted">{label}</div>
        <div className="font-kx-display text-3xl font-bold tracking-tight text-kx-text">
          {value}
        </div>
      </div>
    </div>
  );
}
