import { Button } from "../../../components/Button";
import { cn } from "../../../utils/cn";
import { IconRefresh } from "../../banners/EmsIcons";

export interface SystemUpdateInfo {
  message?: string;
}

export interface SystemUpdateBannerProps {
  update?: SystemUpdateInfo | null;
  refreshing?: boolean;
  onRefresh?: () => void;
  className?: string;
}

export function SystemUpdateBanner({
  update = null,
  refreshing = false,
  onRefresh,
  className,
}: SystemUpdateBannerProps) {
  if (!update) return null;

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-4 z-[220] flex justify-center px-3 sm:bottom-6",
        className,
      )}
    >
      <div className="pointer-events-auto flex max-w-lg flex-col items-stretch gap-2 rounded-2xl border border-[var(--color-brand-primary)]/40 bg-[var(--color-charcoal)]/95 p-3 shadow-2xl backdrop-blur sm:flex-row sm:items-center sm:gap-3 sm:px-4 sm:py-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-[var(--color-brand-primary)]">
            System update available
          </p>
          <p className="mt-0.5 text-xs text-kx-text-muted">
            {update.message ||
              "New features are ready. Refresh to load the latest update."}
          </p>
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={onRefresh}
          disabled={refreshing}
          loading={refreshing}
          className="shrink-0 rounded-full"
          leftIcon={
            <IconRefresh
              className={cn("size-4", refreshing && "animate-spin")}
            />
          }
        >
          {refreshing ? "Refreshing…" : "Refresh"}
        </Button>
      </div>
    </div>
  );
}