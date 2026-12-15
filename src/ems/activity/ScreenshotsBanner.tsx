import { Button } from "../../components/Button";
import { cn } from "../../utils/cn";

export interface ScreenshotsBannerProps {
  query?: string;
  onQueryChange?: (value: string) => void;
  countLabel?: string;
  onRefresh?: () => void;
  className?: string;
}

export function ScreenshotsBanner({
  query = "",
  onQueryChange,
  countLabel,
  onRefresh,
  className,
}: ScreenshotsBannerProps) {
  return (
    <section
      className={cn(
        "rounded-kx-xl border border-kx-border bg-kx-surface-raised px-4 py-4",
        className,
      )}
      aria-label="Screenshots"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-kx-text">Screenshots</h2>
          {countLabel ? (
            <p className="text-xs text-kx-text-muted">{countLabel}</p>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange?.(e.target.value)}
            placeholder="Search…"
            className="h-9 min-w-[10rem] rounded-kx-md border border-kx-border px-3 text-sm"
            aria-label="Search screenshots"
          />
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