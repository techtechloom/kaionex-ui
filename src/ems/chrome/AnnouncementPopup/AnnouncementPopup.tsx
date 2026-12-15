import { Button } from "../../../components/Button";
import { StatusChip } from "../../../components/StatusChip";
import { cn } from "../../../utils/cn";
import { IconMegaphone, IconSparkles } from "../../banners/EmsIcons";

export interface AnnouncementPopupItem {
  id: string;
  title?: string;
  message?: string;
  priority?: string;
  senderName?: string;
  createdAt?: string;
}

export interface AnnouncementPopupProps {
  toastOpen?: boolean;
  toastTitle?: string;
  dialogOpen?: boolean;
  current?: AnnouncementPopupItem | null;
  queueRemaining?: AnnouncementPopupItem[];
  saving?: boolean;
  justAccepted?: boolean;
  onOpenFromToast?: () => void;
  onDismissToast?: () => void;
  onClose?: () => void;
  onAccept?: (id: string) => void;
  formatTimeAgo?: (dateStr?: string) => string;
  className?: string;
}

function defaultTimeAgo(dateStr?: string) {
  if (!dateStr) return "Just now";
  const diff = Date.now() - new Date(dateStr).getTime();
  if (!Number.isFinite(diff) || diff < 0) return "Just now";
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export function AnnouncementPopup({
  toastOpen = false,
  toastTitle = "New announcement",
  dialogOpen = false,
  current = null,
  queueRemaining = [],
  saving = false,
  justAccepted = false,
  onOpenFromToast,
  onDismissToast,
  onClose,
  onAccept,
  formatTimeAgo = defaultTimeAgo,
  className,
}: AnnouncementPopupProps) {
  const urgent =
    String(current?.priority || "").toLowerCase() === "urgent";
  const queueCount = (current ? 1 : 0) + queueRemaining.length;

  return (
  <>
      {toastOpen && current && !dialogOpen ? (
        <div
          className={cn(
            "fixed bottom-4 right-4 z-[210] flex max-w-sm overflow-hidden rounded-kx-xl border border-kx-border bg-kx-surface-raised shadow-kx-lg",
            className,
          )}
          role="status"
        >
          <button
            type="button"
            className="flex flex-1 items-start gap-3 p-3 text-left"
            onClick={onOpenFromToast}
          >
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-kx-accent-muted text-[var(--color-brand-primary)]">
              <IconMegaphone className="size-4" />
            </span>
            <span>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-kx-text-subtle">
                {toastTitle}
              </span>
              <span className="mt-0.5 block text-sm font-semibold text-kx-text">
                {current.title || "Company update"}
              </span>
            </span>
          </button>
          <button
            type="button"
            className="px-3 text-kx-text-muted hover:text-kx-text"
            aria-label="Dismiss announcement message"
            onClick={onDismissToast}
          >
            ×
          </button>
        </div>
      ) : null}

      {dialogOpen && current ? (
        <div className="fixed inset-0 z-[215]" role="presentation">
          <button
            type="button"
            className="absolute inset-0 bg-kx-overlay"
            aria-label="Close announcement"
            onClick={onClose}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="announce-popup-title"
            className={cn(
              "absolute left-1/2 top-1/2 w-[min(100%-2rem,28rem)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-kx-border bg-kx-surface-raised p-5 shadow-kx-lg",
              urgent && "border-kx-error/40",
            )}
          >
            <span
              className={cn(
                "mb-4 block h-1 rounded-full",
                urgent
                  ? "bg-kx-error"
                  : "bg-[var(--color-brand-primary)]",
              )}
              aria-hidden
            />
            <div className="flex gap-3">
              <span
                className={cn(
                  "inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-kx-accent-muted text-[var(--color-brand-primary)]",
                  urgent && "bg-kx-error-muted text-kx-error",
                )}
              >
                <IconMegaphone className="size-5" />
              </span>
              <div>
                <p className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-kx-text-subtle">
                  <IconSparkles className="size-3" />
                  Company announcement
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {urgent ? (
                    <StatusChip tone="error" label="Urgent" dot={false} />
                  ) : (
                    <StatusChip tone="info" label="Normal" dot={false} />
                  )}
                  {queueCount > 1 ? (
                    <StatusChip
                      tone="progress"
                      label={`${queueCount} unread`}
                      dot={false}
                    />
                  ) : (
                    <StatusChip tone="success" label="New" dot={false} />
                  )}
                </div>
              </div>
            </div>

            <h2
              id="announce-popup-title"
              className="mt-4 text-lg font-bold text-kx-text"
            >
              {current.title || "New announcement"}
            </h2>
            <p className="mt-2 text-sm text-kx-text-muted">{current.message}</p>
            <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-kx-text-subtle">
              <span>{current.senderName || "Admin"}</span>
              <span aria-hidden>·</span>
              <span>{formatTimeAgo(current.createdAt)}</span>
            </p>

            {queueRemaining.length > 0 ? (
              <ul
                className="mt-4 space-y-2 border-t border-kx-border pt-3 text-xs text-kx-text-muted"
                aria-label="More unread announcements"
              >
                {queueRemaining.slice(0, 4).map((row) => (
                  <li key={row.id} className="flex items-center gap-2">
                    <span
                      className={cn(
                        "size-1.5 rounded-full bg-[var(--color-brand-primary)]",
                        String(row.priority || "").toLowerCase() === "urgent" &&
                          "bg-kx-error",
                      )}
                    />
                    <span>{row.title || "Announcement"}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="mt-6 flex justify-end gap-2">
              <Button variant="outline" size="sm" disabled={saving} onClick={onClose}>
                Later
              </Button>
              <Button
                variant="primary"
                size="sm"
                disabled={saving || justAccepted}
                loading={saving}
                onClick={() => onAccept?.(current.id)}
              >
                {justAccepted
                  ? "Accepted"
                  : saving
                    ? "Accepting…"
                    : queueRemaining.length
                      ? "Accept · next"
                      : "Accept"}
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}