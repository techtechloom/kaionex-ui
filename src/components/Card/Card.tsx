import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";

export interface CardProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
}

export function Card({
  title,
  description,
  actions,
  footer,
  children,
  className,
  ...rest
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-kx-xl border border-kx-border bg-kx-surface-raised shadow-kx-sm",
        className,
      )}
      {...rest}
    >
      {(title || description || actions) && (
        <div className="flex items-start justify-between gap-3 border-b border-kx-border px-5 py-4">
          <div className="min-w-0 space-y-1">
            {title ? (
              <h3 className="text-sm font-semibold text-kx-text">{title}</h3>
            ) : null}
            {description ? (
              <p className="text-xs text-kx-text-muted">{description}</p>
            ) : null}
          </div>
          {actions}
        </div>
      )}
      {children ? <div className="px-5 py-4">{children}</div> : null}
      {footer ? (
        <div className="border-t border-kx-border px-5 py-3">{footer}</div>
      ) : null}
    </div>
  );
}
