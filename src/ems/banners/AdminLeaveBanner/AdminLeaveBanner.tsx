import type { ReactNode } from "react";
import { cn } from "../../../utils/cn";
import {
  BannerChipRow,
  BannerStatChip,
  MinimalBannerShell,
} from "../BannerShell";

export interface AdminLeaveBannerProps {
  displayName?: string;
  pendingCount?: number;
  onLeaveToday?: number;
  loading?: boolean;
  reviewActive?: boolean;
  tabsNav?: ReactNode;
  onGoToApprovals?: () => void;
  className?: string;
}

export function AdminLeaveBanner({
  displayName = "Admin",
  pendingCount = 0,
  onLeaveToday = 0,
  loading = false,
  reviewActive = false,
  tabsNav,
  onGoToApprovals,
  className,
}: AdminLeaveBannerProps) {
  const reviewIdle = !loading && pendingCount === 0 && !reviewActive;

  return (
    <MinimalBannerShell
      className={className}
      ariaLabel="Leave administration"
      greeting={`Hello, ${displayName}!`}
      summary={
        <BannerChipRow ariaLabel="Leave overview">
          <BannerStatChip
            value={loading ? "…" : pendingCount}
            label="pending"
          />
          <BannerStatChip
            value={loading ? "…" : onLeaveToday}
            label="on leave today"
          />
        </BannerChipRow>
      }
      tabsNav={tabsNav}
      actions={
        <button
          type="button"
          className={cn(
            "inline-flex items-center gap-2 rounded-kx-lg border px-3 py-2 text-xs font-semibold transition",
            reviewActive
              ? "border-[var(--color-brand-primary)] bg-kx-accent-muted text-[var(--color-brand-primary)]"
              : reviewIdle
                ? "border-kx-border text-kx-text-muted"
                : "border-[var(--color-brand-primary)]/40 bg-kx-accent-muted text-[var(--color-brand-primary)]",
          )}
          onClick={() => onGoToApprovals?.()}
          disabled={loading}
          aria-current={reviewActive ? "page" : undefined}
        >
          <span>Review pending</span>
          {!loading ? (
            <span
              className={cn(
                "inline-flex min-w-[1.25rem] justify-center rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                reviewIdle
                  ? "bg-kx-surface text-kx-text-subtle"
                  : "bg-[var(--color-brand-primary)] text-white",
              )}
              aria-hidden
            >
              {pendingCount}
            </span>
          ) : null}
        </button>
      }
    />
  );
}