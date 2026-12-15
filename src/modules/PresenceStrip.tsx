import { useId, useState, type HTMLAttributes } from "react";
import { Avatar } from "../components/Avatar";
import { cn } from "../utils/cn";

export interface PresenceUser {
  id: string;
  name: string;
  email?: string;
  avatarUrl?: string;
  online?: boolean;
}

export interface PresenceStripProps extends HTMLAttributes<HTMLDivElement> {
  users?: PresenceUser[];
  loading?: boolean;
  title?: string;
  emptyMessage?: string;
}

/**
 * Data-driven “Who is online” strip adapted from EMS WhoIsOnlineStrip.
 * Pass users from your presence API — no EMS backend coupling.
 */
export function PresenceStrip({
  users = [],
  loading = false,
  title = "Who is online",
  emptyMessage = "No one is online right now.",
  className,
  ...rest
}: PresenceStripProps) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const online = users.filter((u) => u.online !== false);

  return (
    <div className={cn("inline-block", className)} {...rest}>
      <button
        type="button"
        className="inline-flex items-center gap-2 rounded-full border border-kx-border bg-kx-surface-raised px-3 py-1.5 text-sm font-medium text-[var(--color-brand-primary)] shadow-kx-sm"
        aria-label={title}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <span className="size-2 rounded-full bg-kx-success" aria-hidden />
        <span>{loading ? "Online" : `${online.length} Online`}</span>
      </button>

      {open ? (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6">
          <button
            type="button"
            className="absolute inset-0 bg-[var(--color-charcoal)]/70"
            aria-label="Close"
            onClick={() => setOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative z-10 flex max-h-[min(32rem,calc(100dvh-2rem))] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-kx-border bg-kx-surface-raised shadow-kx-lg"
          >
            <header className="flex items-start justify-between gap-3 px-5 py-4">
              <div>
                <h2 id={titleId} className="text-lg font-semibold text-kx-text">
                  {title}
                </h2>
                <p className="mt-0.5 text-sm text-kx-text-muted">
                  {loading
                    ? "Checking…"
                    : `${online.length} ${online.length === 1 ? "person" : "people"} online now`}
                </p>
              </div>
              <button
                type="button"
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-kx-md text-kx-text-muted hover:bg-kx-surface"
                aria-label="Close"
                onClick={() => setOpen(false)}
              >
                ×
              </button>
            </header>
            {online.length === 0 ? (
              <p className="px-5 pb-5 text-sm text-kx-text-muted">{emptyMessage}</p>
            ) : (
              <ul className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 pb-4">
                {online.map((user) => (
                  <li
                    key={user.id}
                    className="flex items-center gap-3 rounded-kx-md px-2 py-2 hover:bg-kx-surface"
                  >
                    <Avatar name={user.name} src={user.avatarUrl} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-kx-text">
                        {user.name}
                      </p>
                      {user.email ? (
                        <p className="truncate text-xs text-kx-text-muted">
                          {user.email}
                        </p>
                      ) : null}
                    </div>
                    <span className="ml-auto size-2 rounded-full bg-kx-success" />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
