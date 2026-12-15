import { Button } from "../../components/Button";
import { PeriodDatePicker } from "../employee/PeriodDatePicker";
import type { PeriodPreset } from "../employee/PeriodDatePicker";
import { cn } from "../../utils/cn";

export interface ActivityBannerProps {
  query?: string;
  onQueryChange?: (value: string) => void;
  countLabel?: string;
  searchPlaceholder?: string;
  period?: PeriodPreset;
  customYmd?: string;
  onPeriodChange?: (payload: { period: PeriodPreset; customYmd?: string }) => void;
  onRefresh?: () => void;
  className?: string;
}

export function ActivityBanner({
  query = "",
  onQueryChange,
  countLabel = "",
  searchPlaceholder = "Search employee…",
  period = "today",
  customYmd = "",
  onPeriodChange,
  onRefresh,
  className,
}: ActivityBannerProps) {
  return (
    <section
      className={cn(
        "rounded-kx-xl border border-kx-border bg-kx-surface-raised px-4 py-4 shadow-kx-sm",
        className,
      )}
      aria-label="Activity"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <span
            className="flex size-12 items-center justify-center rounded-kx-lg bg-kx-accent-muted text-xl"
            aria-hidden
          >
            ◎
          </span>
          <div>
            <p className="text-lg font-semibold text-kx-text">Activity</p>
            {countLabel ? (
              <p className="text-xs text-kx-text-muted">{countLabel}</p>
            ) : null}
          </div>
        </div>

        <div className="flex flex-1 flex-wrap items-center gap-2 lg:justify-end" role="search">
          <label className="relative min-w-[12rem] flex-1 lg:max-w-xs">
            <span className="sr-only">Search activity</span>
            <input
              type="search"
              value={query}
              onChange={(e) => onQueryChange?.(e.target.value)}
              placeholder={searchPlaceholder}
              className="h-10 w-full rounded-kx-md border border-kx-border bg-kx-canvas pl-9 pr-3 text-sm"
            />
            <span
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-kx-text-muted"
              aria-hidden
            >
              ⌕
            </span>
          </label>
          {onPeriodChange ? (
            <PeriodDatePicker
              variant="banner"
              period={period}
              customYmd={customYmd}
              onChange={onPeriodChange}
            />
          ) : null}
          {onRefresh ? (
            <Button variant="secondary" size="sm" onClick={onRefresh}>
              Refresh
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}