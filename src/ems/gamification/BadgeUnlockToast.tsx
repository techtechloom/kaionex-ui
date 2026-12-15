import { Button } from "../../components/Button";
import { BadgeIcon } from "./BadgeIcon";
import type { BadgeUnlockPayload } from "./types";

export interface BadgeUnlockToastProps {
  toast: BadgeUnlockPayload | null;
  onDismiss?: () => void;
}

/** Presentational badge unlock toast (no sockets — parent drives `toast`). */
export function BadgeUnlockToast({ toast, onDismiss }: BadgeUnlockToastProps) {
  if (!toast) return null;

  return (
    <div
      className="pointer-events-auto fixed bottom-6 right-4 z-[80] w-[min(22rem,calc(100vw-2rem))]"
      role="status"
      aria-live="polite"
    >
      <div className="relative overflow-hidden rounded-kx-xl border border-kx-success/40 bg-kx-surface-raised p-4 shadow-kx-lg">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-kx-success via-[var(--color-brand-primary)] to-kx-warning" />
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="absolute right-2 top-2"
          aria-label="Dismiss"
          onClick={onDismiss}
        >
          ×
        </Button>
        <div className="flex items-start gap-3 pr-6">
          <div className="inline-flex size-12 shrink-0 items-center justify-center rounded-kx-lg bg-kx-accent-muted text-2xl shadow-kx-sm">
            <BadgeIcon name={toast.icon} className="text-2xl" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-kx-success">
              Badge unlocked
            </p>
            <p className="mt-0.5 font-kx-display text-lg font-bold text-kx-text">
              {toast.title}
            </p>
            <p className="mt-1 text-sm text-kx-text-muted">
              +{toast.points ?? 0} points
              {toast.description ? ` · ${toast.description}` : ""}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}