import type { ReactNode } from "react";
import { Card } from "../../components/Card";
import { cn } from "../../utils/cn";

export interface IndustryCategory {
  id: string;
  label: string;
}

export interface IndustryUpdateItem {
  id: string;
  title: string;
  source?: string;
  dateLabel?: string;
  categoryId: string;
}

export interface IndustryUpdatesWidgetProps {
  categories: IndustryCategory[];
  items: IndustryUpdateItem[];
  activeCategoryId?: string;
  onCategoryChange?: (categoryId: string) => void;
  observanceLabels?: string[];
  className?: string;
}

export function IndustryUpdatesWidget({
  categories,
  items,
  activeCategoryId = "all",
  onCategoryChange,
  observanceLabels = [],
  className,
}: IndustryUpdatesWidgetProps) {
  return (
    <Card
      className={cn("flex h-full flex-col", className)}
      title={
        <span className="text-sm font-semibold uppercase tracking-wide">
          Industry updates
        </span>
      }
      description="AI, marketing, web, design, business & news"
    >
        <div className="mb-3 flex flex-wrap gap-1.5">
          <CategoryPill
            active={activeCategoryId === "all"}
            onClick={() => onCategoryChange?.("all")}
          >
            All
          </CategoryPill>
          {categories.map((c) => (
            <CategoryPill
              key={c.id}
              active={activeCategoryId === c.id}
              onClick={() => onCategoryChange?.(c.id)}
            >
              {c.label}
            </CategoryPill>
          ))}
        </div>
        {observanceLabels.length > 0 ? (
          <p className="mb-3 text-[11px] text-kx-text-muted">
            Today: {observanceLabels.join(" · ")}
          </p>
        ) : null}
        <ul className="space-y-2 pb-4">
          {items.map((item) => (
            <li
              key={item.id}
              className="rounded-kx-md border border-kx-border bg-kx-surface px-3 py-2"
            >
              <p className="text-sm font-medium text-kx-text">{item.title}</p>
              <p className="text-[11px] text-kx-text-muted">
                {[item.source, item.dateLabel].filter(Boolean).join(" · ")}
              </p>
            </li>
          ))}
        </ul>
    </Card>
  );
}

function CategoryPill({
  children,
  active,
  onClick,
}: {
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full px-2.5 py-1 text-[11px] font-medium transition",
        active
          ? "bg-kx-accent-muted text-[var(--color-brand-primary)]"
          : "bg-kx-surface text-kx-text-muted hover:text-kx-text",
      )}
    >
      {children}
    </button>
  );
}