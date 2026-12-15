import type { ReactNode } from "react";
import { Button } from "../../components/Button";
import { IconPlus, IconSearch } from "../icons";
import { ToolbarSelect, type ToolbarSelectOption } from "./ToolbarSelect";
import { cn } from "../../utils/cn";

export interface DocumentsBannerChip {
  label: string;
  value: ReactNode;
}

export interface DocumentsBannerProps {
  title?: string;
  query?: string;
  onQueryChange?: (value: string) => void;
  searchPlaceholder?: string;
  searchAriaLabel?: string;
  sort?: string;
  onSortChange?: (value: string) => void;
  sortOptions?: ToolbarSelectOption[];
  hideSort?: boolean;
  chips?: DocumentsBannerChip[];
  chipsAriaLabel?: string;
  onUpload?: () => void;
  uploadLabel?: string;
  hideUpload?: boolean;
  brandSlot?: ReactNode;
  className?: string;
}

/**
 * Documents header — layout aligned with EMS DocumentsBanner (search, sort, CTA).
 */
export function DocumentsBanner({
  title = "Company Wiki",
  query = "",
  onQueryChange,
  searchPlaceholder = "Search documents…",
  searchAriaLabel = "Search documents",
  sort = "newest",
  onSortChange,
  sortOptions = [],
  hideSort = false,
  chips = [],
  chipsAriaLabel = "Summary",
  onUpload,
  uploadLabel = "Upload document",
  hideUpload = false,
  brandSlot,
  className,
}: DocumentsBannerProps) {
  const normalizedSortOptions = sortOptions.map((o) => ({
    ...o,
    label: String(o.label).replace(/^Sort:\s*/i, ""),
  }));

  return (
    <section
      className={cn(
        "rounded-kx-xl border border-kx-border bg-kx-surface-raised p-4 shadow-kx-sm",
        className,
      )}
      aria-label={title}
    >
      <div className="flex flex-wrap items-center gap-3 gap-y-4">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          {brandSlot ? (
            <div className="shrink-0" aria-hidden>
              {brandSlot}
            </div>
          ) : (
            <div
              className="flex size-12 shrink-0 items-center justify-center rounded-kx-lg bg-kx-accent-muted text-lg"
              aria-hidden
            >
              📚
            </div>
          )}
          <p className="text-base font-semibold text-kx-text">{title}</p>
        </div>

        {chips.length > 0 ? (
          <div className="flex flex-wrap gap-2" aria-label={chipsAriaLabel}>
            {chips.map((chip) => (
              <span
                key={chip.label}
                className="rounded-full border border-kx-border bg-kx-surface px-3 py-1 text-xs text-kx-text-muted"
              >
                {chip.label} <strong className="text-kx-text">{chip.value}</strong>
              </span>
            ))}
          </div>
        ) : null}

        <div className="flex min-w-[12rem] flex-1 flex-wrap items-center gap-2 sm:flex-none" role="search">
          <label className="relative flex min-w-[10rem] flex-1 items-center sm:max-w-xs">
            <IconSearch className="pointer-events-none absolute left-3 size-4 text-kx-text-subtle" />
            <input
              type="search"
              value={query}
              onChange={(e) => onQueryChange?.(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchAriaLabel}
              className="h-10 w-full rounded-kx-md border border-kx-border bg-kx-surface-raised py-2 pl-9 pr-3 text-sm text-kx-text shadow-kx-sm placeholder:text-kx-text-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kx-ring"
            />
          </label>

          {!hideSort && normalizedSortOptions.length ? (
            <ToolbarSelect
              label="Sort"
              value={sort}
              options={normalizedSortOptions}
              onChange={onSortChange}
              ariaLabel="Sort documents"
            />
          ) : null}
        </div>

        {!hideUpload && onUpload ? (
          <Button type="button" onClick={onUpload} leftIcon={<IconPlus />}>
            {uploadLabel}
          </Button>
        ) : null}
      </div>
    </section>
  );
}