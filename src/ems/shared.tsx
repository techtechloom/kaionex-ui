import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";
import { Button } from "../components/Button";
import { TextInput } from "../components/FormInputs";

export function SectionLabel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "text-[11px] font-semibold uppercase tracking-wide text-kx-text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

export interface BarChartItem {
  label: string;
  value: number;
  /** 0–100; computed from max when omitted */
  percent?: number;
}

export interface SimpleBarChartProps extends HTMLAttributes<HTMLDivElement> {
  items: BarChartItem[];
  maxValue?: number;
  barClassName?: string;
  valueFormatter?: (value: number) => string;
  caption?: ReactNode;
}

/** CSS-only bar chart placeholder (no chart libraries). */
export function SimpleBarChart({
  items,
  maxValue,
  barClassName,
  valueFormatter = (v) => String(v),
  caption,
  className,
  ...rest
}: SimpleBarChartProps) {
  const max =
    maxValue ?? Math.max(1, ...items.map((i) => Math.max(0, i.value)));
  return (
    <div className={cn("space-y-3", className)} {...rest}>
      {caption ? (
        <p className="text-xs font-medium text-kx-text-muted">{caption}</p>
      ) : null}
      <ul className="space-y-2" role="list">
        {items.map((item) => {
          const pct =
            item.percent ??
            Math.min(100, Math.round((item.value / max) * 100));
          return (
            <li key={item.label}>
              <div className="mb-1 flex items-center justify-between gap-2 text-xs">
                <span className="truncate font-medium text-kx-text">
                  {item.label}
                </span>
                <span className="shrink-0 tabular-nums text-kx-text-muted">
                  {valueFormatter(item.value)}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-kx-inactive-muted">
                <div
                  className={cn(
                    "h-full rounded-full bg-[var(--color-brand-primary)] transition-[width]",
                    barClassName,
                  )}
                  style={{ width: `${pct}%` }}
                  role="presentation"
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export interface EmsPageBannerSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  "aria-label"?: string;
}

export interface EmsPageBannerDateRangeProps {
  from: string;
  to: string;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
}

export interface EmsPageBannerProps
  extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  title: ReactNode;
  meta?: ReactNode;
  search?: EmsPageBannerSearchProps;
  dateRange?: EmsPageBannerDateRangeProps;
  primaryAction?: { label: string; onClick: () => void; hide?: boolean };
  secondaryAction?: { label: string; onClick: () => void };
}

/** Compact EMS page header (meetings / records / reports). */
export function EmsPageBanner({
  title,
  meta,
  search,
  dateRange,
  primaryAction,
  secondaryAction,
  className,
  ...rest
}: EmsPageBannerProps) {
  return (
    <section
      className={cn(
        "rounded-kx-xl border border-kx-border bg-kx-surface-raised px-4 py-3 shadow-kx-sm",
        className,
      )}
      {...rest}
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div
            className="flex size-10 shrink-0 items-center justify-center rounded-kx-lg bg-kx-accent-muted text-lg"
            aria-hidden
          >
            📋
          </div>
          <div className="min-w-0">
            <p className="text-base font-semibold text-kx-text">{title}</p>
            {meta ? (
              <p className="text-xs text-kx-text-muted">{meta}</p>
            ) : null}
          </div>
        </div>

        {search ? (
          <div className="flex min-w-[12rem] flex-1 flex-wrap items-center gap-2">
            <TextInput
              type="search"
              value={search.value}
              onChange={(e) => search.onChange(e.target.value)}
              placeholder={search.placeholder ?? "Search…"}
              aria-label={search["aria-label"] ?? "Search"}
              className="min-w-[12rem] flex-1"
            />
          </div>
        ) : null}

        {dateRange ? (
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-1.5 rounded-kx-md border border-kx-border bg-kx-surface px-2 py-1 text-xs text-kx-text-muted">
              <span>From</span>
              <input
                type="date"
                value={dateRange.from}
                onChange={(e) => dateRange.onFromChange(e.target.value)}
                className="bg-transparent text-sm text-kx-text outline-none"
                aria-label="From date"
              />
            </label>
            <label className="flex items-center gap-1.5 rounded-kx-md border border-kx-border bg-kx-surface px-2 py-1 text-xs text-kx-text-muted">
              <span>To</span>
              <input
                type="date"
                value={dateRange.to}
                onChange={(e) => dateRange.onToChange(e.target.value)}
                className="bg-transparent text-sm text-kx-text outline-none"
                aria-label="To date"
              />
            </label>
          </div>
        ) : null}

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {secondaryAction ? (
            <Button variant="secondary" size="sm" onClick={secondaryAction.onClick}>
              {secondaryAction.label}
            </Button>
          ) : null}
          {primaryAction && !primaryAction.hide ? (
            <Button variant="primary" size="sm" onClick={primaryAction.onClick}>
              {primaryAction.label}
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function formatShortDate(iso?: string | null): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatUnlockDate(iso?: string | null): string {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

export interface LabeledOption {
  key: string;
  label: string;
}