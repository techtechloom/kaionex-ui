import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

export interface LibraryTab {
  id: string;
  label: string;
}

export interface EmployeeLibraryTabsProps {
  tabs: LibraryTab[];
  activeTabId: string;
  onTabChange: (tabId: string) => void;
  children?: ReactNode;
  className?: string;
}

export function EmployeeLibraryTabs({
  tabs,
  activeTabId,
  onTabChange,
  children,
  className,
}: EmployeeLibraryTabsProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <nav
        className="flex flex-wrap gap-2"
        aria-label="Records, company wiki, and branding"
      >
        {tabs.map((tab) => {
          const active = tab.id === activeTabId;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              aria-current={active ? "page" : undefined}
              className={cn(
                "rounded-kx-md px-3 py-1.5 text-sm font-medium transition-colors",
                active
                  ? "bg-[var(--color-brand-primary)] text-white"
                  : "text-kx-text-muted hover:bg-kx-surface hover:text-kx-text",
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>
      {children}
    </div>
  );
}