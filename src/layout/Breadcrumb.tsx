import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";

export interface BreadcrumbItem {
  id: string;
  label: ReactNode;
  href?: string;
}

export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[];
  separator?: ReactNode;
}

export function Breadcrumb({
  items,
  separator = "/",
  className,
  ...rest
}: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("text-sm", className)} {...rest}>
      <ol className="flex flex-wrap items-center gap-2 text-kx-text-muted">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.id} className="inline-flex items-center gap-2">
              {index > 0 ? (
                <span className="text-kx-text-subtle" aria-hidden>
                  {separator}
                </span>
              ) : null}
              {item.href && !isLast ? (
                <a
                  href={item.href}
                  className="hover:text-kx-text transition-colors"
                >
                  {item.label}
                </a>
              ) : (
                <span
                  className={isLast ? "font-medium text-kx-text" : undefined}
                  aria-current={isLast ? "page" : undefined}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
