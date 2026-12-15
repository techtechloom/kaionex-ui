import type { ChatPerson } from "./types";
import { displayPersonName } from "./chatConstants";

export interface MemberChipsProps {
  members: ChatPerson[];
  onRemove?: (id: string) => void;
}

export function MemberChips({ members, onRemove }: MemberChipsProps) {
  if (!members?.length) return null;
  return (
    <div className="flex flex-wrap gap-1.5" aria-label="Selected people">
      {members.map((user) => {
        const id = String(user.id);
        const full = displayPersonName(user);
        const label = full.split(" ")[0] || full;
        return (
          <span
            key={id}
            className="inline-flex max-w-full items-center gap-1 rounded-full bg-kx-accent-muted py-1 pl-2.5 pr-1 text-xs font-semibold text-[var(--color-brand-primary)]"
          >
            <span className="truncate">{label}</span>
            {onRemove ? (
              <button
                type="button"
                onClick={() => onRemove(id)}
                className="flex size-6 shrink-0 items-center justify-center rounded-full text-sm hover:bg-[var(--color-brand-primary)] hover:text-white"
                aria-label={`Remove ${full}`}
              >
                ×
              </button>
            ) : null}
          </span>
        );
      })}
    </div>
  );
}