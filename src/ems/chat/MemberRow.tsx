import { Avatar } from "../../components/Avatar";
import { cn } from "../../utils/cn";
import type { ChatPerson } from "./types";
import { displayPersonName, personSubtitle } from "./chatConstants";

export interface MemberRowProps {
  user: ChatPerson;
  selected?: boolean;
  onToggle?: (id: string) => void;
}

export function MemberRow({ user, selected = false, onToggle }: MemberRowProps) {
  const id = String(user.id);
  return (
    <button
      type="button"
      onClick={() => onToggle?.(id)}
      aria-pressed={selected}
      className={cn(
        "flex min-h-11 w-full items-center gap-3 rounded-kx-lg px-2.5 py-2 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kx-ring",
        selected
          ? "bg-kx-accent-muted ring-1 ring-[var(--color-brand-primary)]/30"
          : "hover:bg-kx-surface",
      )}
    >
      <span
        className={cn(
          "flex size-5 shrink-0 items-center justify-center rounded border text-[11px] font-bold",
          selected
            ? "border-[var(--color-brand-primary)] bg-[var(--color-brand-primary)] text-white"
            : "border-kx-border bg-kx-surface-raised text-transparent",
        )}
        aria-hidden
      >
        ✓
      </span>
      <Avatar
        name={displayPersonName(user)}
        src={user.avatarUrl}
        emoji={user.emoji}
        size="sm"
      />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-kx-text">
          {displayPersonName(user)}
        </span>
        <span className="block truncate text-[11px] text-kx-text-muted">
          {personSubtitle(user)}
        </span>
      </span>
    </button>
  );
}