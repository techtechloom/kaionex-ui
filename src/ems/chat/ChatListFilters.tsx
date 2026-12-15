import { cn } from "../../utils/cn";
import type { ChatFilterId } from "./types";

const FILTERS: { id: ChatFilterId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "direct", label: "Direct" },
  { id: "channels", label: "Channels" },
];

export interface ChatListFiltersProps {
  value: ChatFilterId;
  onChange?: (id: ChatFilterId) => void;
  filters?: typeof FILTERS;
}

export function ChatListFilters({
  value,
  onChange,
  filters = FILTERS,
}: ChatListFiltersProps) {
  return (
    <div
      className="flex gap-1 overflow-x-auto rounded-kx-lg bg-kx-surface p-1"
      role="tablist"
      aria-label="Chat filters"
    >
      {filters.map((f) => {
        const active = value === f.id;
        return (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange?.(f.id)}
            className={cn(
              "min-h-9 shrink-0 rounded-kx-md px-3 py-1.5 text-xs font-semibold transition",
              active
                ? "bg-kx-surface-raised text-[var(--color-brand-primary)] shadow-kx-sm"
                : "text-kx-text-muted hover:text-kx-text",
            )}
          >
            {f.label}
          </button>
        );
      })}
    </div>
  );
}