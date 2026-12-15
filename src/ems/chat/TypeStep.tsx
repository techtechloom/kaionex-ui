import { cn } from "../../utils/cn";
import type { ChatKind, ChatTypeOption } from "./types";
import { DEFAULT_CHAT_TYPES } from "./chatConstants";

export interface TypeStepProps {
  kind?: ChatKind | string;
  onSelectKind?: (id: string) => void;
  options?: ChatTypeOption[];
}

export function TypeStep({
  kind,
  onSelectKind,
  options = DEFAULT_CHAT_TYPES,
}: TypeStepProps) {
  return (
    <div className="space-y-3">
      <p className="text-sm text-kx-text-muted">What do you want to create?</p>
      <div className="space-y-2" role="radiogroup" aria-label="Chat type">
        {options.map((t) => {
          const selected = kind === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onSelectKind?.(t.id)}
              className={cn(
                "w-full rounded-kx-xl border px-4 py-3.5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kx-ring",
                selected
                  ? "border-[var(--color-brand-primary)]/50 bg-kx-accent-muted ring-1 ring-[var(--color-brand-primary)]/30"
                  : "border-kx-border bg-kx-surface-raised hover:border-[var(--color-brand-primary)]/40",
              )}
            >
              <span className="block text-sm font-semibold text-kx-text">{t.title}</span>
              <span className="mt-0.5 block text-xs text-kx-text-muted">{t.subtitle}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}