import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";

export interface EmptyStateProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  className,
  ...rest
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-kx-xl border border-dashed border-kx-border bg-kx-surface px-6 py-12 text-center",
        className,
      )}
      {...rest}
    >
      {icon ? (
        <div className="mb-4 text-3xl text-kx-text-subtle" aria-hidden>
          {icon}
        </div>
      ) : null}
      <h3 className="text-base font-semibold text-kx-text">{title}</h3>
      {description ? (
        <p className="mt-1 max-w-sm text-sm text-kx-text-muted">{description}</p>
      ) : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}
