import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";

export interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
  sidebar?: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
  sidebarCollapsed?: boolean;
}

export function AppShell({
  sidebar,
  header,
  footer,
  children,
  sidebarCollapsed = false,
  className,
  ...rest
}: AppShellProps) {
  return (
    <div
      className={cn(
        "flex min-h-screen bg-kx-canvas text-kx-text font-kx-sans",
        className,
      )}
      {...rest}
    >
      {sidebar ? (
        <aside
          className={cn(
            "sticky top-0 flex h-screen shrink-0 flex-col border-r border-kx-border bg-[var(--color-charcoal)] text-white transition-[width]",
            sidebarCollapsed ? "w-16" : "w-64",
          )}
        >
          {sidebar}
        </aside>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col">
        {header ? (
          <div className="sticky top-0 z-20 border-b border-kx-border bg-kx-surface-raised/95 backdrop-blur">
            {header}
          </div>
        ) : null}
        <main className="flex-1 p-4 md:p-6">{children}</main>
        {footer ? (
          <div className="border-t border-kx-border bg-kx-surface-raised">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}
